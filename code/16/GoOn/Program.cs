static (int Done, int Failed, int Left) Work(Queue<Action> jobs, CancellationToken cancel)
{
    int done = 0, failed = 0;
    while (jobs.Count > 0 && !cancel.IsCancellationRequested)
    {
        try { jobs.Dequeue()(); done++; }
        catch (Exception) { failed++; }
    }
    return (done, failed, jobs.Count);
}

Console.WriteLine(Work(new([() => { }, () => throw new IOException(), () => { }]), default));
