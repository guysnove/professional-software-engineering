using System.Security.Cryptography;
using System.Text;

Console.WriteLine("Only a fingerprint:");
Console.WriteLine($"  ana: {Print("sunshine")}");
Console.WriteLine($"  ben: {Print("sunshine")}      the same. Whoever knows one, knows both");

Console.WriteLine("With salt, a random piece of text for each user:");
Console.WriteLine($"  ana: {Print("x7Kq" + "sunshine")}");
Console.WriteLine($"  ben: {Print("Rt02" + "sunshine")}");

static string Print(string text) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(text)))[..16];
