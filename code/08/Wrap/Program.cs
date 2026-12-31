INotifier both = new All(new Email(), new Sms());
INotifier logged = new Logged(both);
logged.OrderPlaced("Ana");

interface INotifier { void OrderPlaced(string customer); }

class Email : INotifier { public void OrderPlaced(string customer) => Console.WriteLine($"mail to {customer}"); }
class Sms : INotifier { public void OrderPlaced(string customer) => Console.WriteLine($"text message to {customer}"); }

// Has another notifier inside, no matter which one, and adds a line to the log.
class Logged(INotifier inner) : INotifier
{
    public void OrderPlaced(string customer)
    {
        Console.WriteLine($"log: telling {customer}");
        inner.OrderPlaced(customer);
    }
}

// Looks like one notifier, and has several inside.
class All(params INotifier[] notifiers) : INotifier
{
    public void OrderPlaced(string customer)
    {
        foreach (INotifier n in notifiers) n.OrderPlaced(customer);
    }
}
