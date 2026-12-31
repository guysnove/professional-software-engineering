---
chapter: 1
---

# Practice for chapter 1

The first four exercises are small repairs for BrightCart. Write your code in the box and select “Check my answer”. The page runs your program with several tests and shows you what works and what does not yet. The other exercises need a pen, a text file or your own computer.
{ .lead }

Your work is saved in this browser.

## Four repairs { #repairs }

{{exercise one-rule}}

{{exercise bad-orders}}

{{exercise money-right}}

{{exercise any-country}}

## Break BrightCart on purpose { #break-it }

Open the program here, and select the tab `orders.csv`. You can change the orders and run the program again.

{{code 01/BrightCart/Program.cs 34-41}}

Keep the first line of the file and replace the orders with **one** of these lines at a time. **Write down your guess first**, and then run it.

```text
2001,Test Comma,t@example.com,Regular,"PEN:12,99:1",2026-11-05
2002,Test NoTier,t@example.com,,"PEN:12.99:1",2026-11-05
2003,Test NoItems,t@example.com,Regular,"",2026-11-05
2004,Test Negative,t@example.com,Regular,"LAMP:45.00:-3",2026-11-05
```

For each line, answer three questions. What was printed? Was there an invoice? Was anybody told that something is wrong? At the end, put the four cases in order, from the most to the least dangerous.

<details class="answer" markdown="1">
<summary>Show the results and one possible order</summary>

These are the results of real runs, with no language set on the computer:

| Case | What happened | Invoice? | Anybody told? |
|---|---|---|---|
| Price `12,99` | Read as 1299. Discount 129.9, shipping free, total **1169.1** | Yes | No |
| No customer type | Handled like a regular customer, total 17.98 | Yes | No |
| No items | `Processed 0 orders, revenue 0` | No | No |
| Quantity `-3` | Total **-130.01** | Yes | No |

One possible order, from the most dangerous:

1. **The comma.** The invoice looks normal, but it is far too high.
2. **The negative quantity.** The shop would owe the customer money, and nobody approved it.
3. **No items.** The order is lost. That is bad, but no wrong amount is charged.
4. **No customer type.** The regular price is probably what the shop wants. It should still be reported.

Another order can be right too, if you give reasons.
</details>

## A full review { #full-review }

Lesson 7 named six findings. There are more. Read all 64 lines of BrightCart, and list **at least ten**. For each one, write the evidence, what it causes, and its kind: defect, question or design debt.

<details class="answer" markdown="1">
<summary>Show more findings</summary>

Besides the six from the lesson:

| Finding | Evidence | Kind |
|---|---|---|
| Amounts are not rounded to cents | `TOTAL: 36.022000000000006` | Defect |
| Negative quantities are accepted | The run above, total -130.01 | Defect |
| An unknown customer type is accepted silently | The run above | Defect |
| The program ends as if all went well, even when orders failed | There is no code that reports a failure to the caller | Defect |
| A second run replaces the old invoices without asking | `File.WriteAllText`, line 53 | Question |
| The date is read, but never used | `after`, lines 22 and 23 | Question |
| The CSV reader looks for the first and the last quotation mark, and it splits at every comma before them | Lines 18 to 22; a name such as `Silva, Ana` moves the other columns | Design debt |
| Numbers such as 0.1, 4.99 and 100 have no names | Lines 43 to 50 | Design debt |
| Three fields are shared by the whole program | Lines 7 to 9 | Design debt |
| The name of the file is fixed | Line 13 | Design debt |
| The “e-mail” cannot be replaced by a real or a fake one | Line 54 | Design debt |

You can discuss some of the kinds. What counts is the evidence.
</details>

## Read TaskFlow yourself { #read-taskflow }

You need the .NET 10 SDK, Git and an editor. Lesson 6 shows how to get the code.

1. Run `dotnet test TaskFlow.slnx`. How many tests pass?
2. List every address that shows or changes **projects**. Look for `[Route(` and `[Http` in `Controllers/ProjectsController.cs`.
3. Follow the request `POST /tasks/{id}/done` from the controller to the database. How is it different from the request in lesson 6?

<details class="answer" markdown="1">
<summary>Show the answers</summary>

**1.** 41 tests pass.

**2.** The class has `[Route("projects")]`, and its methods add the rest:

| Address | GET | POST |
|---|---|---|
| `/projects` | The list | |
| `/projects/{id}` | One project | |
| `/projects/new` | The empty form | Save a new project |
| `/projects/{id}/edit` | The form | Save the changes |
| `/projects/{id}/delete` | “Are you sure?” | Delete it |

**3.** `Done` calls `MarkDoneAsync` in the repository:

{{code taskflow-v1/TaskFlow/Services/EfTaskRepository.cs 99-107}}

It does not load the task first. `ExecuteUpdateAsync` sends one `UPDATE` command to the database. It starts with `MyTasks()`, so for somebody else’s task it changes 0 rows, and the controller answers 404. The trade-off: it saves one trip to the database, but EF Core does not load the task, so code that expects a loaded task does not run.
</details>

## Reminders for TaskFlow { #reminders }

Somebody asks you: “Add e-mail reminders to TaskFlow for tasks that are due tomorrow.” Do not write code. Write on one page:

1. five questions that you would ask first
2. two functional requirements, two non-functional requirements, one constraint and one assumption
3. five to eight small tasks, with the riskiest one marked
4. one decision that is easy to undo, and one that is hard to undo

Keep the page. You will use it again in Chapter 6.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

**Questions.** Do people miss deadlines today, and how often? How will we know that the reminders help? Does everyone want them? “Tomorrow” in whose time zone, and at what time of day do we send? Can TaskFlow send e-mails at all, and what does it cost?

**Functional.** Once a day, each user gets one e-mail with the open tasks that are due the next day. Users can switch the reminders off.

**Non-functional.** 99 of 100 e-mails are sent within 30 minutes of the planned time. If one e-mail fails, the others are still sent, and the failure is recorded.

**Constraint.** We must use the company’s e-mail service and stay below its daily limit.

**Assumption.** The stored e-mail addresses are correct. Check a sample first.

**Tasks.**

1. Send one test e-mail through the service from a small script. **This is the riskiest task, so it comes first.**
2. Store the time zone and the choice of each user.
3. Find the open tasks that are due tomorrow.
4. Write the text of the e-mail.
5. Run the job once a day.
6. Record failures, and try again.
7. Compare the number of late tasks before and after.

**Easy to undo:** the wording of the e-mail. **Harder to undo:** a long contract with an e-mail service.
</details>

## A decision record { #decision }

The next version of TaskFlow may run on several servers at once. Should it keep SQLite, or move to PostgreSQL? Write half a page: context, two options, a small table with weights, the decision, and what follows from it. Is this a one-way or a two-way door?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

**Context.** TaskFlow uses SQLite: one file, nothing to install. We plan several copies of the app that work at the same time. SQLite allows only one writer at a time, and its file is hard to share safely between servers.

**Options.** Keep SQLite: simple, free, already working. Or move to PostgreSQL: a database server that is made for many clients at once. But somebody has to run it, protect it and back it up.

| What matters (weight) | SQLite | PostgreSQL |
|---|---|---|
| Several copies of the app (3) | 2 | 5 |
| Simple to run (2) | 5 | 3 |
| Little work to switch now (1) | 5 | 3 |
| **Total** | **21** | **24** |

These scores are opinions. Yours may be different.

**Decision.** Move to PostgreSQL before we run several copies.

**What follows.** We can grow. We must run and back up a server. The database migrations must be made again, and we must test details such as dates and upper and lower case.

**The door.** Today it is closer to a two-way door: there is little data, and all access goes through EF Core. After years of data it will be much harder to walk back. That is a reason to decide early.
</details>
