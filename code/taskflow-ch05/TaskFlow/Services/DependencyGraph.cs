namespace TaskFlow.Services;

// Book 2, chapter 4: may this task wait for that one? No database here, so it is easy to test.
public static class DependencyGraph
{
    // "taskId waits for blockerId" is a new arrow, blockerId -> taskId.
    // It closes a circle if you can already walk from taskId to blockerId.
    // Returns the circle, such as 3, 1, 2, 3, or null if the new arrow is fine.
    public static List<int>? CycleIfAdded(IEnumerable<(int Task, int BlockedBy)> existing, int taskId, int blockerId)
    {
        if (taskId == blockerId) return [taskId, taskId];

        var next = new Dictionary<int, List<int>>();
        foreach (var (task, blockedBy) in existing)
        {
            if (!next.TryGetValue(blockedBy, out var list)) next[blockedBy] = list = new List<int>();
            list.Add(task);
        }

        var cameFrom = new Dictionary<int, int> { [taskId] = taskId };      // also: what we have seen
        var queue = new Queue<int>([taskId]);
        while (queue.Count > 0)
        {
            int node = queue.Dequeue();
            if (node == blockerId)
            {
                var path = new List<int> { node };
                while (node != taskId) { node = cameFrom[node]; path.Add(node); }
                path.Reverse();                                             // from taskId to blockerId
                return [blockerId, .. path];
            }
            foreach (int n in next.GetValueOrDefault(node, []))
            {
                if (cameFrom.TryAdd(n, node)) queue.Enqueue(n);
            }
        }
        return null;
    }
}
