static string WhatNow(Exception e, int attempt) => e switch
{
    FormatException => "skip",
    IOException or TimeoutException => attempt < 3 ? "again" : "give up",
    _ => "crash",
};

Console.WriteLine(WhatNow(new IOException(), 1));
