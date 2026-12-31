var queue = new PriorityQueue<string, (int Priority, DateOnly Due)>();
queue.Enqueue("Write report",    (2, new DateOnly(2026, 11, 20)));
queue.Enqueue("Fix login bug",   (1, new DateOnly(2026, 11, 19)));
queue.Enqueue("Plan team lunch", (3, new DateOnly(2026, 11, 30)));
queue.Enqueue("Renew license",   (1, new DateOnly(2026, 11, 18)));

while (queue.TryDequeue(out string? task, out var p))
    Console.WriteLine($"priority {p.Priority}, due {p.Due:yyyy-MM-dd}: {task}");
