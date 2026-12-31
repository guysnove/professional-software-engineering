static List<int> TopThree(int[] scores)
{
    var smallest = new PriorityQueue<int, int>();
    foreach (int score in scores)
    {
        smallest.Enqueue(score, score);
        if (smallest.Count > 3) smallest.Dequeue();
    }
    var top = new List<int>();
    while (smallest.Count > 0) top.Add(smallest.Dequeue());
    top.Reverse();
    return top;
}

Console.WriteLine(string.Join(" ", TopThree([50, 90, 20, 70, 80])));
