static string WhatNow(int? status, bool mayBeRepeated)
{
    if (status is >= 200 and < 300) return "done";
    if (status is 400 or 401 or 403 or 404 or 422) return "stop";
    return mayBeRepeated ? "again" : "ask";
}

Console.WriteLine(WhatNow(null, false));
