---
chapter: 10
lesson: 3
needs:
  - "10.1 name, problem, solution, price"
  - "8.1 coupling"
---

# Observer: tell whoever wants to know

A radio station does not know who is listening. It sends. Some people cook while they listen, some drive, and one person records everything. If a new listener turns on the radio, nobody at the station has to do anything. If all turn it off, the station does not notice that either.

## The problem

A task is completed. Then something else should happen too: write a log, count it, tell somebody. Next month there will be a fourth thing. If all this stands in the method `Complete`, the method grows with each wish, and it has many reasons to change.

::: rule Observer
**Observer:** an object announces that something has happened. Others have registered before and are told. The announcer does not know who they are or what they do.
:::

In C#, this is built into the language. It is called an *event*:

{{code 10/Observer/Program.cs 1-25}}

{{output observer}}

`+=` registers, and `-=` takes the registration back. The `?.` in line 18 is there because perhaps nobody listens.

{{sim radio}}

## The forgotten goodbye

What happens if somebody is finished but forgets the `-=`? He is still called each time. Also, the announcer still holds on to him, so the computer cannot free his memory. In a program that runs for weeks, this adds up. It is called a *memory leak*.

## Events or an interface?

| | Event | List of observers, handed in |
|---|---|---|
| Good for | Parts of one program that come and go, such as windows | Web applications, in which a container puts the parts together |
| Who registers? | Each one by itself, with `+=` | One line in `Program.cs` |
| Forgotten goodbye | Possible | Hardly, the container cleans up |

TaskFlow uses the second one. You will see it in lesson 9.

::: example The direct call is fine too
There is exactly *one* reaction: when a task is done, a log line is written. Then write the line in `Complete`. You see it at once when you read the method.

The observer pays off with the second or third reaction, or when the place that announces must not know about the others.
:::

::: why
Observers have a price: you read `CompletedAsync(id)` and do not see what happens next. You must search for who is listening. Also, they run one after the other, in the same moment. If one is slow, the user waits. If one throws an exception, the ones after it are not called, unless you catch it.
:::

::: mistakes
- **Relying on the order** in which the observers are called.
- **An observer that changes the announcer**, which announces again, and so on.
- **Forgetting `-=`** for objects that live shorter than the announcer.
:::

## Quick check

{{ask ch10-3}}

## Explain it yourself

{{tell ch10-3}}
