// ----- The outside: chooses the adapter and asks the use case -----
var shelf = new MemoryLoans();
var lend = new LendBook(shelf);
var today = new DateOnly(2027, 3, 1);

Show("Clean Code", "Ana", today);
Show("clean code", "Ben", today);
Show("Refactoring", "Ana", today.AddDays(5));
Show("Design Patterns", "Ana", today.AddDays(30));

void Show(string book, string member, DateOnly day) => Console.WriteLine($"{day:MMM d}: {member} wants “{book}”: {lend.Run(book, member, day)}");

// ----- Domain: what a loan is -----
class Loan(string book, string member, DateOnly lentOn)
{
    public string Book { get; } = book;
    public string Member { get; } = member;
    public DateOnly DueOn { get; } = lentOn.AddDays(21);
    public DateOnly? ReturnedOn { get; private set; }

    public bool IsOverdue(DateOnly today) => ReturnedOn is null && today > DueOn;

    public void Return(DateOnly today)
    {
        if (ReturnedOn is not null) throw new InvalidOperationException($"“{Book}” is back already.");
        ReturnedOn = today;
    }
}

// ----- Application: what the library does, and what it needs for it -----
interface ILoans                                          // a port
{
    IReadOnlyList<Loan> Open();
    void Add(Loan loan);
}

class LendBook(ILoans loans)                              // a use case
{
    public string Run(string book, string member, DateOnly today)
    {
        var open = loans.Open();
        if (open.Any(l => l.Book.Equals(book, StringComparison.OrdinalIgnoreCase))) return "no, somebody has it";
        if (open.Any(l => l.Member == member && l.IsOverdue(today))) return "no, first bring back the overdue one";
        var loan = new Loan(book, member, today);
        loans.Add(loan);
        return $"yes, until {loan.DueOn:MMMM d}";
    }
}

// ----- Infrastructure: one way to store loans -----
class MemoryLoans : ILoans                                // an adapter
{
    private readonly List<Loan> _loans = [];
    public IReadOnlyList<Loan> Open() => [.. _loans.Where(l => l.ReturnedOn is null)];
    public void Add(Loan loan) => _loans.Add(loan);
}
