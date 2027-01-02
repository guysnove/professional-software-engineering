// Lets several invented users work with TaskFlow at the same time, and says how long they wait (book 2, chapter 26).
//   dotnet run -c Release tools/load.cs http://127.0.0.1:5000 ana@example.com PAGE USERS SECONDS
// Each one asks again as soon as the answer has come, without a pause. So five of them are as busy as many real people.
using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Text.RegularExpressions;

if (args.Length != 5) { Console.WriteLine("Say: load.cs ADDRESS E-MAIL PAGE USERS SECONDS"); return 1; }
string page = args[2], password = "correct-horse-77";
int users = Number(args[3]), seconds = Number(args[4]);
using var client = new HttpClient(new HttpClientHandler { AllowAutoRedirect = false, MaxConnectionsPerServer = 100 }) { BaseAddress = new Uri(args[0]) };
if (!await SignedInAsync("signin") && !await SignedInAsync("register")) { Console.WriteLine("Neither signing in nor registering works"); return 1; }

await RunAsync(3);                                                        // warm up, and do not count it
var (times, errors, bytes, took) = await RunAsync(seconds);
times.Sort();
Console.WriteLine($"{page}, {users} at once: {times.Count / took,6:0.0} a second   p50 {Percentile(50),5:0} ms   p95 {Percentile(95),5:0} ms   p99 {Percentile(99),5:0} ms   {bytes / 1024.0 / Math.Max(1, times.Count),6:0} KB each   {errors} errors");
return errors == 0 ? 0 : 1;

// p95: 95 of 100 were at least this fast.
double Percentile(int p) => times[(int)Math.Ceiling(times.Count * p / 100.0) - 1];

async Task<(List<double> Times, int Errors, long Bytes, double Seconds)> RunAsync(int forSeconds)
{
    var all = new List<double>();
    int bad = 0;
    long sum = 0;
    var clock = Stopwatch.StartNew();
    await Task.WhenAll(Enumerable.Range(0, users).Select(async _ =>
    {
        while (clock.Elapsed.TotalSeconds < forSeconds)
        {
            var watch = Stopwatch.StartNew();
            using var answer = await client.GetAsync(page);
            byte[] body = await answer.Content.ReadAsByteArrayAsync();      // the whole answer, as a browser does
            lock (all) { all.Add(watch.Elapsed.TotalMilliseconds); sum += body.Length; if (answer.StatusCode != HttpStatusCode.OK) bad++; }
        }
    }));
    return (all, bad, sum, clock.Elapsed.TotalSeconds);
}

async Task<bool> SignedInAsync(string form)
{
    string html = await client.GetStringAsync($"/account/{form}");
    string token = Regex.Match(html, "__RequestVerificationToken\"[^>]*value=\"([^\"]+)\"").Groups[1].Value;
    using var answer = await client.PostAsync($"/account/{form}", new FormUrlEncodedContent(new Dictionary<string, string>
    {
        ["__RequestVerificationToken"] = token, ["Email"] = args[1], ["DisplayName"] = "Ana", ["Password"] = password, ["ConfirmPassword"] = password,
    }));
    return answer.StatusCode == HttpStatusCode.Redirect;
}

static int Number(string text) => int.Parse(text, CultureInfo.InvariantCulture);
