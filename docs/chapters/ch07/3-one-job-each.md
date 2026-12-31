---
chapter: 7
lesson: 3
needs:
  - "7.2 good names"
---

# One job for each method

A recipe says: “Make the dough (page 12). Make the filling (page 30). Fill and bake.” You understand the whole cake in three lines. If you want to know more about the dough, you turn to page 12. Now imagine that all steps, for dough, filling and icing, were written in one paragraph of 73 lines.

## The sentence test

::: rule One job
A method should do **one thing**. Describe it in one sentence. If you need the word “and”, look at whether it is really two methods.
:::

The messy method selects tasks, **and** sorts them, **and** finds the overdue ones, **and** builds the text, **and** counts the rest.

In the clean version, the first method tells the story, and small methods know the details:

{{code 07/After/Program.cs 30-43}}

You can stop reading after line 35 and still know what the summary looks like. If you want to know how a section is written, you go one step down.

## Deal with the special cases first

Look at the shape of this method:

```csharp
if (task != null)
{
    if (!task.Done)
    {
        if (task.Due != null)
        {
            Remind(task);
        }
    }
}
```

The important line is hidden in the middle. Now turn the questions around:

```csharp
if (task is null || task.Done) return;
if (task.Due is null) return;

Remind(task);
```

::: rule Guard clause
A **guard clause** is a check at the start of a method that deals with a special case and leaves at once.
:::

After the guards, you can forget the special cases.

{{sim guards}}

## Can you count it?

There is a number for “how tangled is this method?”. It is called **cyclomatic complexity**: 1, plus one for each decision, such as `if`, `foreach`, `&&`, `||`, `?:`. It says roughly how many different ways lead through the method.

.NET can calculate it for you (rule CA1502). The messy method has **36**. In the clean version, the largest one has **6**.

::: example Count it by hand
A method has three `if`, one `foreach` and two `&&`. That is 1 + 3 + 1 + 2 = **7**.

Many teams look twice at more than 10, and at more than 20 they usually cut. These limits are rules of thumb, not laws.
:::

::: why
Why do short methods help so much? People can keep only a few things in mind at the same time. In the messy method, you must remember what `l2`, `od`, `ds` and `b` are, while you follow three levels of `if`. A good name lets you **forget** the details behind it. When you read `task.IsOverdue`, you do not have to think about dates.
:::

::: mistakes
- **Counting lines.** Ten lines with three jobs are worse than twenty with one.
- **Cutting at random places.** `Part1()` and `Part2()` help nobody. Cut where you can find a good name.
- **An `else` after a `return`.** You do not need it, and it moves the normal case to the right.
:::

## Quick check

{{ask ch7-3}}

## Explain it yourself

{{tell ch7-3}}
