---
chapter: 13
lesson: 2
needs:
  - "13.1 visible and hidden helpers"
  - "12.3 the detail follows the rule"
---

# Ask for them

A surgeon does not leave during the operation to look for a knife. She stretches out her hand and says “scalpel”, and somebody gives it to her. She does not care in which drawer it was. In a training, somebody gives her one made of plastic, and she practices exactly the same movements.

## Handing in

{{code 13/Weekend/Program.cs 22-30}}

::: rule Dependency injection
**Dependency injection** means: an object gets its helpers from outside and does not create or look for them itself. Mostly, they come through the constructor.
:::

That is all. The word is longer than the idea. You have done it since Chapter 8, and no library was needed.

Now the rule can be tested on each day, with a stopped clock and a mail service that only takes notes:

{{code 13/Weekend/Program.cs 1-8}}

{{output weekend}}

## Three ways to hand something in

| Way | When |
|---|---|
| Constructor: `Reminder(IMail mail)` | The class needs it for its work. **Nearly always** |
| Parameter of a method: `Send(user, message)` | It is different in each call |
| The class gets the whole box and searches in it: `box.Get(...)` | Only at the edges, where the program starts |

The third one is called a *service locator*. It looks like the first, but the helpers are hidden again: the constructor says “I need a box”, and nobody knows what for.

{{sim handin}}

## Does each helper need an interface?

No. An interface is worth it if:

- a test needs a fake: mail, time, network
- there are several versions: the channels from Chapter 10
- it is a port between layers

`CompleteTask` from Chapter 12 has no interface. The controllers ask for the class itself. This is dependency injection too.

::: example The clock of .NET
`TimeProvider` is a ready-made helper for the time. It is not an interface but a class from which you can inherit, and it does the same job. In the app: `TimeProvider.System`. In tests: one that stands still, or jumps.
:::

::: why
Who creates all the helpers now? In a test: you, in two lines. In a small program: the first lines of the program. In a web application with dozens of classes, this would be a long list of `new`, in the right order, for each request. The next lesson shows a machine for this.
:::

::: mistakes
- **Two constructors:** one with helpers for the tests, and an empty one that creates “the usual ones”. Then the hidden helpers are back.
- **Something like `Clock.Now`, a global variable that tests overwrite.** Two tests at the same time, and they disturb each other.
:::

## Quick check

{{ask ch13-2}}

## Explain it yourself

{{tell ch13-2}}
