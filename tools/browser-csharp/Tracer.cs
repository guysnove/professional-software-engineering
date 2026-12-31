using System.Collections;
using System.Globalization;
using System.Reflection;
using System.Text;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

/// Adds a hidden "you are here" call before every statement, so the book can show a program running line by line.
static class Tracer
{
    public const string Helper = "static class __T { static readonly System.Action<int, (string, object?)[]> s = (System.Action<int, (string, object?)[]>)System.AppDomain.CurrentDomain.GetData(\"book.step\")!; public static void S(int line, params (string, object?)[] v) => s(line, v); }";

    public static SyntaxTree Rewrite(CSharpCompilation c, SyntaxTree tree)
    {
        var model = c.GetSemanticModel(tree); var root = tree.GetCompilationUnitRoot();
        var steps = new Dictionary<StatementSyntax, StatementSyntax>(); var loops = new Dictionary<StatementSyntax, StatementSyntax>();
        foreach (var s in root.DescendantNodes().OfType<StatementSyntax>())
        {
            if (s is BlockSyntax or LocalFunctionStatementSyntax or EmptyStatementSyntax or LabeledStatementSyntax) continue;
            if (s.Parent is LabeledStatementSyntax or FixedStatementSyntax or UsingStatementSyntax or LockStatementSyntax) continue;
            if (s.Parent is ElseClauseSyntax && s is IfStatementSyntax) continue;
            var line = s.GetLocation().GetLineSpan().StartLinePosition.Line + 1;
            var vars = Vars(model, s);
            steps[s] = Call(line, vars);
            var body = s switch { ForStatementSyntax f => f.Statement, WhileStatementSyntax w => w.Statement, ForEachStatementSyntax e => e.Statement, _ => null };
            if (body is BlockSyntax b)
            {
                var at = b.Statements.FirstOrDefault(); var v = at is null ? vars : Vars(model, at);
                if (s is ForEachStatementSyntax fe) v = v.Where(n => n != fe.Identifier.Text).ToList();
                loops[b] = Call(line, v);
            }
        }
        var last = root.Members.OfType<GlobalStatementSyntax>().LastOrDefault(g => g.Statement is not LocalFunctionStatementSyntax);
        StatementSyntax? end = null;
        if (last is not null && last.Statement is not (ReturnStatementSyntax or ThrowStatementSyntax))
        {
            var v = Vars(model, last.Statement);
            if (last.Statement is LocalDeclarationStatementSyntax d) v.AddRange(d.Declaration.Variables.Where(x => x.Initializer != null).Select(x => x.Identifier.Text).Where(x => !v.Contains(x)));
            end = Call(0, v);
        }
        return tree.WithRootAndOptions(new Rewriter(steps, loops, last, end).Visit(root), tree.Options);
    }

    static List<string> Vars(SemanticModel m, StatementSyntax s)
    {
        try
        {
            var f = m.AnalyzeDataFlow(s); if (f is null || !f.Succeeded) return [];
            var visible = m.LookupSymbols(s.SpanStart).ToHashSet(SymbolEqualityComparer.Default);
            return f.DefinitelyAssignedOnEntry.Where(v => v is ILocalSymbol { IsConst: false, Type.IsRefLikeType: false } or IParameterSymbol { IsThis: false, RefKind: RefKind.None, Type.IsRefLikeType: false })
                .Where(v => visible.Contains(v) && !v.IsImplicitlyDeclared && v.Name is not ("args" or "")).OrderBy(v => v.Locations[0].SourceSpan.Start).Select(v => v.Name).Distinct().ToList();
        }
        catch { return []; }
    }
    static StatementSyntax Call(int line, List<string> v) => SyntaxFactory.ParseStatement($"__T.S({line}{string.Concat(v.Select(n => $", (\"{n}\", @{n})"))});");

    sealed class Rewriter(Dictionary<StatementSyntax, StatementSyntax> steps, Dictionary<StatementSyntax, StatementSyntax> loops, GlobalStatementSyntax? last, StatementSyntax? end) : CSharpSyntaxRewriter
    {
        IEnumerable<StatementSyntax> Expand(SyntaxList<StatementSyntax> list)
        {
            foreach (var s in list) { if (steps.TryGetValue(s, out var c)) yield return c; yield return (StatementSyntax)Visit(s)!; }
        }
        public override SyntaxNode? VisitBlock(BlockSyntax n)
        {
            var l = Expand(n.Statements).ToList(); if (loops.TryGetValue(n, out var c)) l.Add(c);
            return n.WithStatements(SyntaxFactory.List(l));
        }
        public override SyntaxNode? VisitSwitchSection(SwitchSectionSyntax n) => n.WithStatements(SyntaxFactory.List(Expand(n.Statements)));
        StatementSyntax One(StatementSyntax s) => s is BlockSyntax || !steps.TryGetValue(s, out var c) ? (StatementSyntax)Visit(s)! : SyntaxFactory.Block(c, (StatementSyntax)Visit(s)!);
        public override SyntaxNode? VisitIfStatement(IfStatementSyntax n) => n.WithStatement(One(n.Statement)).WithElse(n.Else is null ? null : n.Else.WithStatement(One(n.Else.Statement))).WithCondition((ExpressionSyntax)Visit(n.Condition)!);
        public override SyntaxNode? VisitForStatement(ForStatementSyntax n) => n.Statement is BlockSyntax ? base.VisitForStatement(n) : n.WithStatement(One(n.Statement));
        public override SyntaxNode? VisitWhileStatement(WhileStatementSyntax n) => n.Statement is BlockSyntax ? base.VisitWhileStatement(n) : n.WithStatement(One(n.Statement));
        public override SyntaxNode? VisitForEachStatement(ForEachStatementSyntax n) => n.Statement is BlockSyntax ? base.VisitForEachStatement(n) : n.WithStatement(One(n.Statement));
        public override SyntaxNode? VisitCompilationUnit(CompilationUnitSyntax n)
        {
            var l = new List<MemberDeclarationSyntax>();
            foreach (var m in n.Members)
            {
                if (m is GlobalStatementSyntax g && steps.TryGetValue(g.Statement, out var c)) l.Add(SyntaxFactory.GlobalStatement(c));
                l.Add((MemberDeclarationSyntax)Visit(m)!);
                if (m == last && end is not null) l.Add(SyntaxFactory.GlobalStatement(end));
            }
            return n.WithMembers(SyntaxFactory.List(l));
        }
    }

    public static string Show(object? v, int depth = 0)
    {
        try
        {
            var s = v switch
            {
                null => "null",
                string t => "\"" + t.Replace("\n", "\\n") + "\"",
                char ch => $"'{ch}'",
                bool b => b ? "true" : "false",
                decimal m => m.ToString(CultureInfo.InvariantCulture) + "m",
                DateTime d => d.TimeOfDay == TimeSpan.Zero ? d.ToString("yyyy-MM-dd") : d.ToString("yyyy-MM-dd HH:mm"),
                IFormattable f => f.ToString(null, CultureInfo.InvariantCulture),
                IDictionary d when depth < 2 => "{ " + string.Join(", ", d.Keys.Cast<object>().Take(8).Select(k => Show(k, depth + 1) + ": " + Show(d[k], depth + 1))) + (d.Count > 8 ? ", …" : "") + " }",
                ICollection e when depth < 2 => "[ " + string.Join(", ", e.Cast<object?>().Take(10).Select(x => Show(x, depth + 1))) + (e.Count > 10 ? ", …" : "") + " ]",
                Delegate => "(a method)",
                _ => Thing(v, depth)
            };
            return s.Length > 160 ? s[..157] + "…" : s;
        }
        catch { return "?"; }
    }
    static string Thing(object v, int depth)
    {
        var t = v.GetType(); if (t.Assembly == typeof(object).Assembly || t.Name.Contains('<') && !t.Name.Contains("Anonymous")) return t.Name.Split('`')[0].Contains('<') ? "(a query)" : t.Name.Split('`')[0];
        var name = t.Name.Contains("Anonymous") ? "" : t.Name + " ";
        if (depth > 1) return name.Trim();
        var p = t.GetProperties(BindingFlags.Public | BindingFlags.Instance).Where(x => x.GetIndexParameters().Length == 0 && x.CanRead).Take(6).Select(x => x.Name + " = " + Show(x.GetValue(v), depth + 1));
        return name + "{ " + string.Join(", ", p) + " }";
    }
}
