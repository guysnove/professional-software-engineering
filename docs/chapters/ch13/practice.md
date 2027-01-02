---
chapter: 13
---

# Practice for chapter 13

Make hidden helpers visible, and let a small program find the prisoners.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise greeter-clock}}

{{exercise no-note}}

{{exercise scope-memory}}

{{exercise find-captives}}

## Which lifetime? { #which-lifetime }

Transient, scoped or singleton?

1. A class that knows the exchange rates of today, for all visitors the same
2. The list of the things that this visitor has changed in this request
3. A class that checks whether a text is an e-mail address. It remembers nothing
4. A class that uses the database context

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. Singleton. But if several requests can load new rates at the same time, the store must be made for that.
2. Scoped. It belongs to this one request.
3. All three work, because it has no memory. Singleton or transient are common.
4. Scoped. Whatever holds something scoped must not live longer.
</details>

## What is wrong here? { #what-is-wrong }

```csharp
services.AddSingleton<ReportService>();

class ReportService(TaskFlowDbContext db)
{
    private string _title = "";
    public void SetTitle(string title) => _title = title;
    public string Create() => $"{_title}: {db.Tasks.Count()} tasks";
}
```

<details class="answer" markdown="1">
<summary>Show the answer</summary>

Two things. First, a singleton holds the database context, which is scoped: a captive. The container can find this. Second, it remembers the title of *one* request, and the next one overwrites it. No check finds this. Repair both: make it scoped, and better still, drop `SetTitle` and write `Create(string title)`.
</details>

## Too many helpers { #helpers }

`RegistrationService` gets: accounts, a service for passwords, mail, a PDF library, statistics, a clock, a logger, and a service for newsletters. What would you do?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

Its real job is: create an account safely. For this, it needs the accounts, the service for passwords, the clock and the logger. The welcome mail, the PDF with the terms, the statistics and the newsletter are *reactions* to “somebody has registered”. So it announces this, and four observers do the rest. A new reaction will then not touch the registration any more.
</details>
