---
chapter: 7
---

# Practice for chapter 7

Each program below already works, at least for the first example. Make it clean. Select “Check my answer”, and the page tells you whether it still does what it should.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise guard-clauses}}

{{exercise one-ranking}}

{{exercise no-magic}}

{{exercise pure-greeting}}

## Better names { #names }

Find a better name for each one. What would you have to ask the author?

```csharp
int d;                              // days until the task is due
bool flag;                          // does the user want e-mails?
List<Job> list2;                    // tasks that wait for another task
void Process(Job j)                 // marks a task as done
string GetData()                    // makes the text for the export as CSV
class TaskHelper { }                // three rules about dates
```

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

`daysUntilDue`, `wantsEmails`, `blockedJobs`, `Complete(Job job)`, `BuildCsvExport()`, and `DueDateRules`. For the last one, ask whether the rules could be methods of the class `Job` itself. Then you need no helper at all.
</details>

## Comment or name? { #comments }

What would you do with each comment: delete it, turn it into a name, or keep it?

1. `count = count + 1; // increase count`
2. `// Safari shows the date wrongly without this line. Checked in version 17.`
3. `// is the user allowed to delete it?` above an `if` with four conditions
4. `// old version, 2021:` followed by 30 lines of code
5. `// 404 and not 403, so that nobody learns that the task exists`

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. Delete it. The code says the same.
2. Keep it. It gives a reason that nobody could guess.
3. Turn it into a name: `if (CanDelete(user, task))`.
4. Delete it. Git has the old version.
5. Keep it. Without it, somebody will “correct” the number one day.
</details>

## Too much, or not enough? { #balance }

A colleague shows you this and asks for your opinion:

```csharp
interface IGreeter { string Greet(string name); }
class EnglishGreeter : IGreeter { public string Greet(string name) => $"Hello, {name}!"; }
class GreeterFactory { public IGreeter Create() => new EnglishGreeter(); }
```

It is used in one place, for one page in English. What do you say?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

“Is another language planned? If not, a single method would do the same: `static string Greet(string name) => $"Hello, {name}!";`. When a second language comes, we will see what is really different. Perhaps we will then use the text files that .NET has for translations, and no classes at all.”
</details>
