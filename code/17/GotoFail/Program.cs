Console.WriteLine($"the real bank is accepted:     {Handshake.IsTrusted("hello", signature: "HELLO")}");
Console.WriteLine($"an impostor is refused:        {!Handshake.IsTrusted("hello", signature: "forged")}");

static class Handshake
{
    public static bool IsTrusted(string message, string signature)
    {
        int error = 0;
        if (message.Length == 0) error = 1;
        if (error != 0)
            goto fail;
            goto fail;
        if (message.ToUpperInvariant() != signature) error = 2;      // the real check
    fail:
        return error == 0;
    }
}
