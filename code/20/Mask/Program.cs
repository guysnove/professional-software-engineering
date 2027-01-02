static string Mask(string email)
{
    int at = email.LastIndexOf('@');
    return at < 1 ? "***" : email[0] + "***" + email[at..];
}

Console.WriteLine(Mask("ana@example.com"));
