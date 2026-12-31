static int CountPairs(string[] keys)
{
    int pairs = 0;
    for (int i = 0; i < keys.Length; i++)
    {
        for (int j = i + 1; j < keys.Length; j++)
        {
            if (keys[i] != "" && keys[i] == keys[j]) pairs++;
        }
    }
    return pairs;
}

Console.WriteLine(CountPairs(["ana", "ben", "ana", "chloe", "ben"]));
