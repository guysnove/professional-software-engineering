---
chapter: 18
lesson: 9
needs:
  - "18.3 three questions"
  - "18.5 own data"
---

# TaskFlow: the journey of a task

We wrote eight tests for the most important thing that TaskFlow does: a new task, through both doors, from the request to the row in the database. We thought that they would be green. Four of them were red. It was a good morning.

## First: where do these five tasks come from?

```text
RED   ANewTask_ArrivesInTheDatabase_JustAsItWasSent(door: Form)
      The collection contained 5 items
```

Ana had sent one task, and had five. The other four were *sample tasks*. In the environment “Development”, TaskFlow gives them to the first user who registers, so that it does not look so empty.

And which test registers the first user? The one that happens to run first. Today this one, tomorrow another one. This is exactly the kind of test that is red now and then (18.8), and the cause was not in the test, but in the **environment**.

So our tests now run in an environment called “Testing”. Nothing is given away there, and errors look as they do for the users.

## Second: the empty notes

```text
RED   ANewTask_ArrivesInTheDatabase_JustAsItWasSent(door: Api)
      Expected: null     Actual: ""
```

You know this one from lesson 1. Through the form, “no notes” is `null`, and through the API, it is an empty text.

## Third: a title with one letter

```text
RED   ATitleThatIsTooShort_IsRefused_AndNothingIsStored(door: Api, title: "  a  ")
      {"id":8,"title":"a","priority":"Low" …
```

A title needs at least three characters. We sent a letter with spaces around it: five characters. The check counted five, and was content. Then the repository cut off the spaces, and stored “a”.

The check is right. The cutting is right. Only the **order** is wrong, and this can be seen only if both work together.

## The repair

It belongs where both doors meet: in the class `TaskInput`, before anything is checked.

{{code taskflow-ch18/TaskFlow.Application/Models/TaskInput.cs 9-11}}

{{code taskflow-ch18/TaskFlow.Application/Models/TaskInput.cs 31-33}}

(`field` is the value behind the property. C# creates it by itself.)

::: rule Clean up first, then check
Bring an input into its final form **first**: cut off spaces, turn “empty” into “nothing”. Then check it. And do it in the one place through which all doors lead.
:::

{{sim cleanfirst}}

::: example The balance
Eight tests, four red: one cause in the environment, and two real mistakes in TaskFlow. Both had been there since the first book. No small test could have found them, because each part did exactly what it should.
:::

::: why
Is an empty text in place of `null` really a mistake? Nobody has complained. But it is the kind that grows. Somebody writes a list “tasks with notes”, and it is too long. Somebody else repairs *this list*, and the next one is wrong again. Two values for the same thing cost a little each time, for years.
:::

::: mistakes
- **Adapting the test to the program** as soon as it is red: “Then it is five tasks.” First understand where they come from.
- **Repairing at both doors.** One day, there will be a third one.
:::

## Quick check

{{ask ch18-9}}

## Explain it yourself

{{tell ch18-9}}
