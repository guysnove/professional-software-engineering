---
chapter: 8
---

# Practice for chapter 8

Write your code in the box and select “Check my answer”. The page runs your program with several tests and shows you what works and what does not yet.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise bulk-discount}}

{{exercise honest-archive}}

{{exercise quiet-at-night}}

{{exercise card-fake}}

## Which principle? { #which }

Each sentence comes from a review. Which of the five principles would help?

1. “To test this class, I need a printer.”
2. “`ReadOnlyFile` inherits from `File`, and its `Write` throws an exception.”
3. “For each new kind of report, we add a `case` in four places.”
4. “My class only wants to know whether a user exists. Why must it depend on all 23 methods of `IUserService`?”
5. “Marketing and accounting both want changes in the same class this week, and we get in each other’s way.”

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. **D**, dependency inversion: hand in something that can print, and use a fake in the test.
2. **L**, Liskov substitution: the subclass breaks a promise. Make a smaller promise for reading.
3. **O**, open/closed: a class for each kind of report.
4. **I**, interface segregation: a small interface with the one method.
5. **S**, single responsibility: two groups of people, two reasons to change.
</details>

## Take the class apart { #apart }

This class saves notes. List its reasons to change. Which parts would you hand in? What could you test then that you cannot test now?

```csharp
class NoteService
{
    public void Save(string text)
    {
        if (text.Length > 500) throw new ArgumentException("too long");
        string name = $"{DateTime.Now:yyyyMMdd-HHmmss}.txt";
        File.WriteAllText(@"/notes/" + name, text.Trim());
        new Mailer().Send("boss@example.com", "New note: " + text);
    }
}
```

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

**Reasons to change:** the rule for the length, the names of the files, where notes are stored, who is told and how.

**Hand in:** something that stores a note, something that tells somebody, and the clock (`TimeProvider`).

**New tests:** a note with 501 characters is refused, and *nothing* is stored and *nobody* is told. The name of the file is right on December 31 at midnight. And no test writes to the disk or sends a mail.
</details>

## Too much? { #too-much }

A colleague shows you a program with 200 lines that renames photos on his own computer. He used it once. He is worried because it has only two classes, reads the clock directly and has no interfaces. What do you tell him?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

“It did its job, and you are done. The principles help when code is changed often, when several people work on it, or when a test would be expensive or dangerous. None of this is true here. If the program becomes a tool for the whole office one day, look at it again.”
</details>
