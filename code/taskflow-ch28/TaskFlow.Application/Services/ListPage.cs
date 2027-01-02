namespace TaskFlow.Services;

// Book 2, chapter 26: a part of a long list. Nobody reads 2,000 rows, but each one has to be built and sent.
public sealed record ListPage<T>(IReadOnlyList<T> All, IReadOnlyList<T> Items, int Number, int Last);

public static class ListPage
{
    public const int Size = 50;

    // A page that does not exist becomes the nearest one that does.
    public static ListPage<T> Cut<T>(IReadOnlyList<T> all, int number)
    {
        int last = Math.Max(1, (all.Count + Size - 1) / Size);
        number = Math.Clamp(number, 1, last);
        return new(all, [.. all.Skip((number - 1) * Size).Take(Size)], number, last);
    }
}
