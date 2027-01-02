Console.WriteLine($"{StatusFor(signedIn: true, exists: true, mine: true, valid: true)} {StatusFor(true, true, false, true)} {StatusFor(false, true, true, true)}");

static int StatusFor(bool signedIn, bool exists, bool mine, bool valid)
{
    if (!signedIn) return 401;
    if (!exists || !mine) return 404;
    return valid ? 200 : 400;
}
