---
chapter: 10
lesson: 8
needs:
  - "10.2 several ways behind one interface"
  - "10.3 tell whoever wants to know"
---

# Five small ones

In a toolbox, there are large tools that you use each day, and small ones in the lower drawer. You do not need a course for the small ones. It is enough to know that they exist and what they look like, so that you can say: wait, there is something for this.

## Many, or nobody

::: rule Composite and null object
**Composite:** a group has the same interface as its members, so you can treat many like one. **Null object:** an object that fits the interface and does nothing, so nobody has to check for `null`.
:::

{{code 10/Small/Program.cs 13-22}}

{{output small}}

The method `Run` is the same for one, many and nobody. .NET has a null object too: `NullLogger`. The tests of TaskFlow hand it in, because they do not care about the log.

## A wish as an object

**Command:** make an object out of a wish: `new CompleteTask(5)`. An object can wait in a queue, be written down, be sent to another computer, or be undone. “Undo” in a text program works like this: a list of commands, and each one knows the way back.

## Two ways to leave a gap

**Template method:** a base class fixes the steps, and a class that inherits from it fills in one of them. ASP.NET Core does this with `BackgroundService`: it takes care of starting and stopping, and you write `ExecuteAsync`.

Strategy does nearly the same by wrapping. In your own code, prefer strategy. If a framework offers a template method, use it.

## One for all

**Singleton:** there is only one object of a class, and everybody gets it through `Settings.Instance`. You will see this in old code. It is a hidden global variable, with the trouble from Chapter 8: nobody sees who uses it, and a test cannot replace it.

::: idea One object, without the pattern
You may still want just *one* object. Create one where the program starts, and hand it to whoever needs it. In ASP.NET Core: `AddSingleton`. The class stays quite normal.
:::

{{sim names10}}

::: example Which one is it?
- A folder and a file both have a size. The size of a folder is the sum of its contents. → Composite
- A printer queue holds orders that wait. → Command
- A guest who is not signed in gets an “empty user” without rights, and not `null`. → Null object
:::

::: why
Why are these not explained in more detail? Because you need the name more than the details. If you recognize the problem, you can look up the pattern in ten minutes. Who does not know that it exists will not look it up.
:::

::: mistakes
- **A null object that hides a mistake.** If a missing mail server silently becomes “nobody”, no one gets an e-mail, and no one notices.
- **Commands for each click in a small program.** A method call is a wish too.
:::

## Quick check

{{ask ch10-8}}

## Explain it yourself

{{tell ch10-8}}
