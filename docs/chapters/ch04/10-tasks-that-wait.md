---
chapter: 4
lesson: 10
needs:
  - "4.5 breadth-first search, and the way back"
  - "4.6 circles"
  - "3.9 how TaskFlow changed in Chapter 3"
---

# Tasks that wait for each other

Now we build it. A task in TaskFlow may wait for other tasks. If somebody wants to add an arrow that closes a circle, TaskFlow refuses and shows the circle. The heart of it is a graph search that you already know. The rest is careful, ordinary work.

## The decisions

| Question | Decision |
|---|---|
| What do we store? | Pairs: “task 3 waits for task 2”. Each pair is one arrow |
| Whose tasks? | Both must belong to the user who is signed in |
| What do we refuse? | A task that waits for itself, a pair that is there already, and a circle |
| What does the user see? | A part “Blocked by” on the page of the task, and the names in the circle |

## A small insight saves work

Must we search the whole graph for circles? No. Before the new arrow, there was no circle, because we refused all of them. So a new circle must go through the *new* arrow.

::: idea When does a new arrow close a circle?
“Build waits for Deploy” is a new arrow from Deploy to Build. It closes a circle exactly when you can **already** walk from Build to Deploy.
:::

So one breadth-first search is enough. It starts at Build and looks for Deploy.

{{sim waits}}

{{code taskflow-ch04/TaskFlow/Services/DependencyGraph.cs 9-38}}

Line 11 handles the smallest circle: a task that waits for itself. Lines 13 to 18 turn the pairs into a dictionary of lists. Then comes the search from lesson 5. If it reaches the other task, lines 27 to 30 walk back and give the circle, ready to show.

This class knows no database and no web page. So it can be tested with a few numbers:

{{code taskflow-ch04/TaskFlow.Tests/Unit/DependencyGraphTests.cs 6-24}}

Look at the last test. Deploy can be reached from Build in two ways, and this is *not* a circle. This is the trap from lesson 6.

## The database helps too

The pairs live in a new table with two columns. The rules for it are in the class for the database:

{{code taskflow-ch04/TaskFlow/Data/TaskFlowDbContext.cs 78-87}}

The key is the *pair*. So the database itself refuses to store the same pair twice, even if our code had a mistake. And if a task is deleted, its arrows are deleted with it. No arrow can point at a task that is gone.

## Adding an arrow

{{code taskflow-ch04/TaskFlow/Services/EfDependencyRepository.cs 30-54}}

Read it from top to bottom. Each part answers one question: Are both tasks yours? Is the pair there already? Would it make a circle? Only then is it saved.

::: example What the user sees
Test waits for Build, and Deploy waits for Test. Now the user opens Build and chooses Deploy. The page answers:

> That would create a loop where nothing can start: Deploy → Build → Test → Deploy

Below it stands: “Nothing. This task can start any time.” The arrow was not saved.
:::

## A test that reads like a person

One test sends real requests, reads the page, and looks for this message. There is a small trap. In the HTML of the page, the arrow `→` is written as `&#x2192;`. A browser shows an arrow, but a test that compares the raw text finds nothing.

{{code taskflow-ch04/TaskFlow.Tests/Integration/DependencyTests.cs 63-65}}

`HtmlDecode` turns the page into the text that a person reads. Then the test checks what the user sees. All tests pass, 67 from before and 7 new ones:

```text
Passed!  - Failed:     0, Passed:    74, Skipped:     0, Total:    74
```

## What is missing

::: why
Imagine two browser windows of the same user. In the same moment, one adds “Build waits for Deploy” and the other adds “Deploy waits for Build”. Both checks run before either arrow is saved. Both say “no circle”, and then both arrows are stored.

For one person, this is very unlikely, so we write it down and go on. Chapter 14 shows how a database can prevent it.
:::

The task list also does not yet show which tasks are waiting. That is a good exercise if you want to work on TaskFlow yourself.

::: mistakes
- **Searching in the wrong direction.** Write down what an arrow means before you start.
- **Telling a user that a task belongs to somebody else.** “Not found” is enough. Otherwise you tell a stranger that it exists.
- **Checking only in the browser.** A request can come from anywhere, so the server must check.
:::

## Quick check

{{ask ch4-10}}

## Explain it yourself

{{tell ch4-10}}
