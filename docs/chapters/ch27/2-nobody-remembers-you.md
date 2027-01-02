---
chapter: 27
lesson: 2
needs:
  - "27.1 several copies"
  - "13.6 no memory about anybody"
---

# Nobody remembers you

You call your bank. Three people answer the phone, by turns. With the first one, you discuss everything. Later you call again and get the second one. “Good morning, what is it about?” You begin from the beginning. Unless the first one has written it down in a place where **all** three can read it.

## Who hands out the calls?

In front of several copies, there is a *load balancer*. Each request comes to it, and it hands it on: in turn, or to the one that has the least to do. It asks each copy regularly: “Are you healthy?” (`/health`). If one does not answer, it gets nothing more.

{{fig ch27-balancer | Three visitors, one load balancer, two copies, one common database | In front, one address. Behind it, any number of copies. And the memory is in one common place.}}

## What the copies know

So Ana’s first click goes to copy 1, and her second one to copy 2. If copy 1 has remembered something about her, copy 2 does not know it. Two copies of a counter for visitors:

{{code 27/TwoCopies/Program.cs 1-6}}

{{output twocopies}}

Six visitors came. In the first row, each copy has counted for itself, and **nobody** knows that there were six. In the second one, both use the same counter.

::: rule No memory of its own
A copy keeps nothing that the others must know. What has to be remembered is in a **common place**. This is called *stateless*.
:::

Then any copy can answer any request. You can add one, throw one away, and replace one during the day.

{{sim whichdesk}}

## What ties you down

Look through your program for these five:

| What | Where it should be |
|---|---|
| Data in a file next to the program | In a database server |
| Keys for the sign-in | In a common place (25.7) |
| Numbers that are counted in memory | In a common store, or: each one counts for itself, and you can live with it |
| Work that is waiting in memory | In a durable queue (Chapter 28) |
| Jobs that run each hour | Only one copy may do them |

::: example “Always to the same one”
There is a shortcut: the load balancer remembers that Ana always goes to copy 1. This is called *sticky session*. It saves you the work for the moment. But if copy 1 is replaced, everything that it knew about her is gone. And if many busy people happen to end up at the same copy, it is overloaded, while the others are bored. It hides the problem. It does not solve it.
:::

::: why
Does “stateless” mean that there is no state? No! Ana’s tasks are still there. It only means that they are not in the **head** of a single copy. It is the same as with the container (25.7): what can be thrown away at any time may not own anything important. This idea comes back in many disguises.
:::

::: mistakes
- **A `static` list** in which something is collected “for a moment”.
- **Testing only with one copy**, and starting three.
- **Forgetting the clock:** two copies that send the same reminder.
:::

## Quick check

{{ask ch27-2}}

## Explain it yourself

{{tell ch27-2}}
