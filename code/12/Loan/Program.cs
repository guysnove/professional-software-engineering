var loan = new Loan("Clean Code", new DateOnly(2027, 3, 1));
Console.WriteLine($"{loan.DueOn:yyyy-MM-dd} {loan.IsOverdue(new DateOnly(2027, 3, 23))}");

class Loan
{
    public Loan(string book, DateOnly lentOn)
    {
        if (string.IsNullOrWhiteSpace(book)) throw new ArgumentException("A loan needs a book.");
        Book = book;
        DueOn = lentOn.AddDays(21);
    }

    public string Book { get; }
    public DateOnly DueOn { get; }
    public DateOnly? ReturnedOn { get; private set; }

    public bool IsOverdue(DateOnly today) => ReturnedOn is null && today > DueOn;

    public void Return(DateOnly today)
    {
        if (ReturnedOn is not null) throw new InvalidOperationException("The book is back already.");
        ReturnedOn = today;
    }
}
