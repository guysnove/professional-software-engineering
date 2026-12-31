using System.Globalization;
using System.Reflection;
using System.Runtime.InteropServices.JavaScript;
using System.Text;
using System.Text.Json;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.Text;

return;

/// Text the program prints is kept in order, and typed answers are shown where a person would type them.
/// Stops the program when it asks a question that has no answer yet. The page then asks the reader and starts again.
sealed class NeedAnswer : Exception;

sealed class EchoReader(string text, StringBuilder screen) : TextReader
{
    readonly Queue<string> _lines = new(text.Length == 0 ? [] : text.Split('\n')[..^1]);
    public bool RanOut { get; private set; }
    public override string? ReadLine()
    {
        if (!_lines.TryDequeue(out var line)) { RanOut = true; throw new NeedAnswer(); }
        screen.Append('\u0001').Append(line).Append('\u0002').Append('\n');
        return line;
    }
    public override string ReadToEnd() { var b = new StringBuilder(); while (ReadLine() is { } l) b.AppendLine(l); return b.ToString(); }
}

sealed class LimitedWriter(StringBuilder screen) : StringWriter(screen, CultureInfo.InvariantCulture)
{
    const int Max = 60_000;
    void Check() { if (GetStringBuilder().Length > Max) throw new InvalidOperationException("The program printed too much text, so it was stopped."); }
    public override void Write(char value) { base.Write(value); Check(); }
    public override void Write(string? value) { base.Write(value); Check(); }
    public override string NewLine => "\n";
}

public static partial class Runner
{
    const string Usings = "global using System; global using System.Collections.Generic; global using System.IO; global using System.Linq; global using System.Net.Http; global using System.Threading; global using System.Threading.Tasks;";
    // Browsers have no keyboard console, so the typed answers are put in place directly.
    static readonly FieldInfo In = typeof(Console).GetField("s_in", BindingFlags.Static | BindingFlags.NonPublic)!;
    static readonly List<MetadataReference> Refs = LoadRefs();
    static List<MetadataReference> LoadRefs()
    {
        var a = typeof(Runner).Assembly; var list = new List<MetadataReference>();
        foreach (var n in a.GetManifestResourceNames().Where(n => n.StartsWith("ref/")))
        { using var s = a.GetManifestResourceStream(n)!; var m = new MemoryStream(); s.CopyTo(m); m.Position = 0; list.Add(MetadataReference.CreateFromStream(m)); }
        return list;
    }
    static string Answer(bool ok, string text, List<object[]> problems, bool needsInput = false, List<(int line, int at, string[] vars)>? steps = null, bool cut = false)
    {
        using var m = new MemoryStream(); using (var w = new Utf8JsonWriter(m))
        {
            w.WriteStartObject(); w.WriteBoolean("ok", ok); w.WriteString("text", text); w.WriteBoolean("needsInput", needsInput); w.WriteStartArray("problems");
            foreach (var p in problems) { w.WriteStartObject(); w.WriteNumber("line", (int)p[0]); w.WriteNumber("col", (int)p[1]); w.WriteString("id", (string)p[2]); w.WriteString("message", (string)p[3]); w.WriteBoolean("error", (bool)p[4]); w.WriteString("file", (string)p[5]); w.WriteEndObject(); }
            w.WriteEndArray();
            if (steps != null)
            {
                w.WriteBoolean("cut", cut); w.WriteStartArray("steps");
                foreach (var (line, at, vars) in steps) { w.WriteStartArray(); w.WriteNumberValue(line); w.WriteNumberValue(at); foreach (var v in vars) w.WriteStringValue(v); w.WriteEndArray(); }
                w.WriteEndArray();
            }
            w.WriteEndObject();
        }
        return Encoding.UTF8.GetString(m.ToArray());
    }

    // The stand-ins for ASP.NET Core and EF Core are compiled in advance, because compiling them takes seconds on a slow computer.
    // If the reader changes such a file, it is compiled like every other file.
    sealed record StandIn(string File, string Source, string Assembly, byte[] Dll, MetadataReference Ref, string Usings);
    static readonly StandIn[] Servers = [LoadServer("AspNetCore"), LoadServer("EntityFrameworkCore")];
    static StandIn LoadServer(string n)
    {
        byte[] Get(string x) { using var s = typeof(Runner).Assembly.GetManifestResourceStream("server/" + n + x)!; var m = new MemoryStream(); s.CopyTo(m); return m.ToArray(); }
        var dll = Get(".dll"); var source = Clean(Encoding.UTF8.GetString(Get(".cs"))); return new(n + ".cs", source, n + "ForTheBook", dll, MetadataReference.CreateFromImage(dll), string.Join(' ', source.Split('\n').Where(l => l.StartsWith("global using "))));
    }
    static string Clean(string s) => s.Trim('\uFEFF').Replace("\r", "").Trim();

    // Every run gets a fresh copy, so nothing is left over from the run before.
    sealed class OneRun(List<StandIn> servers) : System.Runtime.Loader.AssemblyLoadContext(true)
    {
        readonly Dictionary<string, Assembly> _loaded = new();
        protected override Assembly? Load(AssemblyName name)
        {
            if (servers.FirstOrDefault(s => s.Assembly == name.Name) is not { } s) return null;
            return _loaded.TryGetValue(s.Assembly, out var a) ? a : _loaded[s.Assembly] = LoadFromStream(new MemoryStream(s.Dll));
        }
    }

    [JSImport("globalThis.programStarts")] static partial void ProgramStarts();

    [JSExport]
    public static async Task<string> Run(string filesJson, string input, string culture, bool trace, int seed)
    {
        var opt = CSharpParseOptions.Default.WithLanguageVersion(LanguageVersion.Latest);
        var trees = new List<SyntaxTree> { CSharpSyntaxTree.ParseText(Usings, opt, "Usings.cs") };
        var ready = new List<StandIn>();
        using (var doc = JsonDocument.Parse(filesJson)) foreach (var f in doc.RootElement.EnumerateObject()) if (Servers.FirstOrDefault(s => s.File == f.Name && s.Source == Clean(f.Value.GetString()!)) is { } known) ready.Add(known); else trees.Add(CSharpSyntaxTree.ParseText(SourceText.From(f.Value.GetString()!, Encoding.UTF8), opt, f.Name));
        trees.Add(CSharpSyntaxTree.ParseText($"static class __Dice {{ public static readonly System.Random R = new({seed}); }}", opt, "Dice.cs"));
        // EF Core's stand-in needs the one for ASP.NET Core, even if the page does not show that file.
        var usings = string.Join(' ', ready.Select(s => s.Usings)); if (ready.Any(s => s == Servers[1]) && !ready.Contains(Servers[0]) && trees.All(x => x.FilePath != "AspNetCore.cs")) ready.Add(Servers[0]);
        if (usings != "") trees.Add(CSharpSyntaxTree.ParseText(usings, opt, "ServerUsings.cs"));
        var c = CSharpCompilation.Create("Program" + Guid.NewGuid().ToString("N"), trees, ready.Count > 0 ? [.. Refs, .. ready.Select(s => s.Ref)] : Refs, new CSharpCompilationOptions(OutputKind.ConsoleApplication, nullableContextOptions: NullableContextOptions.Enable, concurrentBuild: false, optimizationLevel: OptimizationLevel.Release));
        // Random numbers must stay the same when the program starts again after an answer.
        foreach (var tree in trees.Skip(1).Where(t => t.FilePath is not ("Dice.cs" or "ServerUsings.cs")).Where(t => t.ToString().Contains("Random")).ToList())
        {
            var m = c.GetSemanticModel(tree); var root = tree.GetRoot();
            var hits = new List<SyntaxNode>();
            foreach (var n in root.DescendantNodes())
            {
                if (n is Microsoft.CodeAnalysis.CSharp.Syntax.MemberAccessExpressionSyntax && n.ToString() == "Random.Shared") hits.Add(n);
                else if (n is Microsoft.CodeAnalysis.CSharp.Syntax.BaseObjectCreationExpressionSyntax o && (o.ArgumentList?.Arguments.Count ?? 0) == 0 && m.GetTypeInfo(o).Type?.ToString() == "System.Random") hits.Add(n);
            }
            if (hits.Count == 0) continue;
            var changed = tree.WithRootAndOptions(root.ReplaceNodes(hits, (n, _) => SyntaxFactory.ParseExpression("__Dice.R").WithTriviaFrom(n)), opt);
            c = c.ReplaceSyntaxTree(tree, changed); trees[trees.IndexOf(tree)] = changed;
        }
        using var pe = new MemoryStream(); var r = c.Emit(pe); var steps = new List<(int line, int at, string[] vars)>(); var cut = false;
        if (r.Success && trace)
        {
            var t = c.AddSyntaxTrees(CSharpSyntaxTree.ParseText(Tracer.Helper, opt, "Trace.cs"));
            foreach (var tree in trees.Skip(1).Take(1)) t = t.ReplaceSyntaxTree(tree, Tracer.Rewrite(c, tree));
            var pe2 = new MemoryStream(); if (t.Emit(pe2).Success) { pe.SetLength(0); pe2.WriteTo(pe); } else trace = false;
        }
        var problems = r.Diagnostics.Where(d => d.Severity >= DiagnosticSeverity.Warning && d.Id != "CS1701" && d.Id != "CS1702").Select(d => { var p = d.Location.GetLineSpan().StartLinePosition; return new object[] { p.Line + 1, p.Character + 1, d.Id, d.GetMessage(CultureInfo.InvariantCulture), d.Severity == DiagnosticSeverity.Error, d.Location.SourceTree?.FilePath ?? "" }; }).DistinctBy(p => (p[0], p[1], p[2], p[5])).ToList();
        if (!r.Success) return Answer(false, "", problems.Where(p => (bool)p[4]).ToList());

        var screen = new StringBuilder(); var reader = new EchoReader(input, screen); var ok = true;
        var oldOut = Console.Out;
        Action<int, (string, object?)[]> step = (line, v) =>
        {
            if (steps.Count >= 1500) { cut = true; throw new OperationCanceledException(); }
            steps.Add((line, screen.Length, v.SelectMany(x => new[] { x.Item1, Tracer.Show(x.Item2) }).ToArray()));
        };
        AppDomain.CurrentDomain.SetData("book.step", step);
        try
        {
            CultureInfo.CurrentCulture = CultureInfo.DefaultThreadCurrentCulture = culture == "" ? CultureInfo.InvariantCulture : new CultureInfo(culture);
            var writer = new LimitedWriter(screen); Console.SetOut(writer); Console.SetError(writer); In.SetValue(null, reader);
            var program = new OneRun(ready).LoadFromStream(new MemoryStream(pe.ToArray())); AppDomain.CurrentDomain.SetData("book.program", program); var entry = program.EntryPoint!;
            ProgramStarts();
            // An async program has a hidden second entry point that returns a Task; waiting for it properly keeps the page alive.
            var main = entry.DeclaringType!.GetMethods(BindingFlags.Static | BindingFlags.Public | BindingFlags.NonPublic).FirstOrDefault(m => m != entry && m.Name is "<Main>$" or "Main" && typeof(Task).IsAssignableFrom(m.ReturnType)) ?? entry;
            var result = main.Invoke(null, main.GetParameters().Length == 0 ? null : [Array.Empty<string>()]);
            if (result is Task t) await t;
        }
        catch (Exception e) when (cut || reader.RanOut) { _ = e; }
        catch (Exception e)
        {
            ok = false; if (e is TargetInvocationException { InnerException: { } inner }) e = inner;
            if (screen.Length > 0 && screen[^1] != '\n') screen.Append('\n');
            screen.Append('\u0003').Append("Unhandled exception. ").Append(e.GetType().FullName).Append(": ").Append(e.Message); 
            for (var i = e.InnerException; i != null; i = i.InnerException) screen.Append("\n ---> ").Append(i.GetType().FullName).Append(": ").Append(i.Message);
            screen.Append('\u0004');
        }
        finally { Console.SetOut(oldOut); In.SetValue(null, null); }
        return Answer(ok, screen.ToString(), problems, reader.RanOut, trace ? steps : null, cut);
    }
}
