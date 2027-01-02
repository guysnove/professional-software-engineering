using System.Security.Cryptography;
using System.Text;

string start = Id("-", "Add the invoice");
string mine = Id(start, "Read the tax from the settings");
Console.WriteLine($"my commit on the old main:  {mine}");

string newMain = Id(start, "Add a discount");
string moved = Id(newMain, "Read the tax from the settings");
Console.WriteLine($"the same change on the new: {moved}");

// The id is calculated from the content AND from the id of the commit before.
static string Id(string parent, string content) =>
    Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(parent + content)))[..7].ToLowerInvariant();
