// Composite and null object: many, one or nobody. The caller cannot tell the difference.
Run(new Mail());
Run(new All(new Mail(), new Phone()));
Run(new Nobody());

static void Run(INotifier notifier)
{
    Console.Write($"{notifier.GetType().Name,-7}");
    notifier.Tell("Ready!");
    Console.WriteLine();
}

interface INotifier { void Tell(string text); }
class Mail : INotifier { public void Tell(string text) => Console.Write($" [mail: {text}]"); }
class Phone : INotifier { public void Tell(string text) => Console.Write($" [phone: {text}]"); }

class All(params INotifier[] members) : INotifier          // composite
{
    public void Tell(string text) { foreach (var member in members) member.Tell(text); }
}

class Nobody : INotifier { public void Tell(string text) { } }     // null object
