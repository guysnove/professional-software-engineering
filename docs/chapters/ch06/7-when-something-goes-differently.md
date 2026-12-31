---
chapter: 6
lesson: 7
needs:
  - "6.6 acceptance criteria"
---

# When something goes differently

A recipe says: “Add the eggs.” It does not say what to do if one of them is bad. An experienced cook breaks each egg into a cup first. Software is full of bad eggs: a connection breaks, a person clicks twice, a colleague deletes the thing that you are looking at. A good description has a place for this.

## The use case

::: rule Use case
A **use case** describes step by step how a person reaches a goal with the program. The **main path** is the way when all goes well. The **extensions** say what happens when it does not.
:::

Here is one for the problem that started it all: Sam is on vacation.

**Goal:** no urgent task stays with somebody who is away. **Person:** Maya, the team lead.

| Step | Main path |
|---|---|
| 1 | Maya opens the overview of her team. |
| 2 | TaskFlow shows the open tasks, grouped by person. |
| 3 | Maya chooses a task of Sam and another member. |
| 4 | TaskFlow gives the task to this member and notifies them. |
| 5 | Maya repeats steps 3 and 4 until no urgent task is left. |

| At step | Extension |
|---|---|
| 2a | There are no open tasks: TaskFlow says so. |
| 3a | The chosen member has left the team in the meantime: TaskFlow refuses and shows the current members. |
| 3b | Somebody else has just moved the same task: TaskFlow shows who has it now. |
| 4a | The new member wants e-mails: an e-mail is sent as well. |

The number of an extension says where it leaves the main path. 3a and 3b happen at step 3.

{{sim extensions}}

## The interesting part is below

The main path is written in five minutes, and everybody agrees. The extensions take an hour, and there you learn something. Go through each step and ask:

- What if the thing is not there any more?
- What if it happens twice, or at the same time?
- What if the person is not allowed to do it?
- What if the network or another program does not answer?
- What if the person stops in the middle?

::: example An extension that saves a complaint
Step 4 gives the task to Lena. What about Sam? When he comes back, his task is gone, and nobody told him.

So the team added a sentence to the story: Sam sees in the history of the task who has it now, and since when. Without the question “and Sam?”, he would have found out by accident.
:::

## Which form for what?

| Form | Good for |
|---|---|
| A story | Planning and talking |
| Acceptance criteria | Saying exactly when a story is done |
| A use case | Something with several steps and many ways to go wrong |
| A list with ids | Priorities, quality, and links to the tests |

You do not need all of them for each small wish. Take the one that helps the people in the room to understand.

::: why
“This case is so rare, we can skip it.” How rare is it? If it happens to 1 of 1,000 requests and you have 50,000 requests a day, then it happens 50 times each day. You may still decide to handle it simply, with a clear message. But decide it, and do not discover it.
:::

::: mistakes
- **Buttons and colors in the steps.** Write what the person wants, not where she clicks.
- **Only “an error is shown”.** Which one, and what can the person do next?
- **Twenty steps.** Then it is probably more than one goal.
:::

## Quick check

{{ask ch6-7}}

## Explain it yourself

{{tell ch6-7}}
