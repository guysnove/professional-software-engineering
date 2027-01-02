using System.Security.Cryptography;
using System.Text;

string package = "TaskFlow 1.1.0: 31 files, and somewhere in them, the limit is 72.";
string changed = package.Replace("72", "73");

Console.WriteLine($"package:        {Checksum(package)}");
Console.WriteLine($"once more:      {Checksum(package)}");
Console.WriteLine($"one character:  {Checksum(changed)}");

static string Checksum(string text) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(text)))[..24].ToLower();
