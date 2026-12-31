---
chapter: 1
lesson: 4
needs:
  - "1.3 the loop starts with understanding"
---

# From a wish to a clear problem

“We need an app that sends text messages.” “Add a button that exports to Excel.” “Make the database faster.” These sound like tasks, and you could start to type at once. But each one is already a *solution*. Nobody has told you the problem yet.

## Look for the problem behind the wish

| What people ask for | The problem behind it may be |
|---|---|
| An app that sends text messages | Patients forget their appointments, and time is wasted |
| A button that exports to Excel | Somebody types the same numbers again every month |
| A faster database | The task list takes 8 seconds to open |

Once you know the problem, you may find a simpler solution. A slow list may need one database index, not a new database. (The C# book, chapter 22 introduces indexes.)

Ask “why?”, in a friendly way, until you reach something that you can measure.

::: example The clinic
CityCare is an invented clinic, and its numbers are invented too. The manager says: “Patients miss too many appointments. Can you build something that reminds them?”

You ask some questions first:

- How many appointments are missed, out of how many?
- How do patients book today?
- How can the clinic reach them?
- What result would make you happy?

The answers: about 1 in 8 appointments is missed. Patients book by phone. The clinic has their mobile numbers and e-mail addresses. The manager would be happy if only half as many were missed in six months.

Now you have a problem that you can solve, and a way to find out whether you solved it: **from 1 in 8 to 1 in 16, within six months.**
:::

## Divide it into parts

::: rule Decomposition
**Decomposition** means dividing a large problem into smaller parts. Each part has one purpose, and you can build and test it alone.
:::

You have done this with code, when you divided a program into methods. Now you do it with the whole problem.

{{fig 01-parts | A tree. At the top is the goal: miss half as many appointments. Below it are three parts: know the appointments, contact the patients, and measure the effect. Under each part is one task. Reading from the booking program is marked as the riskiest part. | Three parts, and each one becomes smaller tasks.}}

Beginners often forget the third part. If nobody measures the effect, nobody will know whether the project helped.

There is no programming language and no database in this drawing. Those decisions come later.

How small should a part be? A useful rule of thumb: if a task needs more than two or three days, try to divide it again. Small tasks are easier to estimate and to review, and problems show up early.

::: example Which part comes first?
Everything depends on reading the appointments from the booking program, and the team does not control that program. It may offer a web API, or a file each night, or nothing at all.

So this is the **riskiest part**. Try it in the first week. If it is impossible, the whole plan changes, and it is far better to learn that in week 1 than in month 3.
:::

## Four kinds of sentences

People mix up four kinds of sentences, and projects get into trouble because of it.

::: rule Requirement, constraint, assumption
- A **functional requirement** says what the system must *do*.
- A **non-functional requirement** says how *well* it must do it. Write it so that you can measure it.
- A **constraint** is a limit that you must work within.
- An **assumption** is something that people believe, but nobody has checked.
:::

{{sim kinds}}

Assumptions are the dangerous ones. If the phone numbers are wrong, the best code cannot help. So write your assumptions down, and check them early in a cheap way. Looking at 100 records may take an hour.

::: mistakes
- **Starting to build at the first wish.** You may build the wrong thing very well.
- **Writing “it must be fast” or “easy to use”.** Two people will understand that in two ways. Write “the list opens in less than 1 second for 95 of 100 requests”.
- **Hiding an assumption in a requirement.** “Send the reminder to the patient’s mobile phone” quietly assumes that every patient has one.
:::

## Quick check

{{ask ch1-4}}

::: own
Somebody asks you: “Add e-mail reminders to TaskFlow for tasks that are due tomorrow.” Write three questions that you would ask, and one assumption that you would check. You will find more of this in the [practice](practice.md#reminders) at the end of the chapter.
:::

## Explain it yourself

{{tell ch1-4}}
