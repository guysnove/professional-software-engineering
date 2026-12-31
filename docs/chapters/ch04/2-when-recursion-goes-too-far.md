---
chapter: 4
lesson: 2
needs:
  - "4.1 the base case, and waiting calls on the stack"
  - "3.7 a dictionary finds an answer by its key"
---

# When recursion goes too far

We asked a small recursive method to go down 1,000 levels. No problem. Then we asked for 10 million levels. The program did not become slow. It died. There are two ways in which recursion can go wrong, and you should know both.

## Too deep

Each open call needs a little room on the call stack: for its parameters, its variables and the place to return to. The call stack has a fixed size, usually between 1 and 8 megabytes. When it is full, .NET stops the program:

```text
Recursing 10,000,000 levels deep...
Stack overflow.
Repeated 261165 times:
```

So about 261,000 waiting calls of this small method fitted. Methods with more variables need more room, so fewer of them fit.

::: rule Stack overflow
A **stack overflow** happens when there are too many open calls. In .NET, `try` and `catch` cannot stop it. The whole program ends.
:::

In a web app, “the whole program” means the server, for all users. So never let the *user* decide how deep a recursion goes without a limit.

::: example How .NET protects itself
JSON is a text format in which lists can hold lists, which hold lists. A stranger could send 100,000 opening brackets. Reading that with recursion would be dangerous.

.NET’s `System.Text.Json` therefore has a limit. By default, it refuses JSON that is nested more than 64 levels deep. The server sends an error message and keeps running.
:::

If you need many levels, replace the call stack by a `Stack<T>` of your own. It lives in the large part of the memory and can grow.

## Too often

The Fibonacci numbers are 0, 1, 1, 2, 3, 5, 8, … Each one is the sum of the two before it. As a method, this is one line:

{{code 04/Memo/Program.cs 10-14}}

It is beautiful, and very wasteful. To find number 5, it calculates number 3 twice and number 2 three times. For larger numbers, it gets much worse.

{{sim fibcalls}}

The repair is an idea that you will meet again and again: write down each answer, and look it up the next time. This is called **memoization**.

{{code 04/Memo/Program.cs 16-24}}

{{output memo}}

We measured the time as well, in one run. For number 40, the first way took about 430 milliseconds. The second way took less than 0.1.

::: why
Why does the memory help so much? In the first way, each step down *splits* into two calls, and those split again. In the second way, each number is calculated once. After that, asking for it costs one look into the dictionary. This works because the smaller problems are **the same ones** again and again.
:::

## Recursion or a loop?

| Recursion fits | A loop is safer |
|---|---|
| The data branches: folders, menus, trees | The data is one long row |
| The problem is cut in half each time | The depth could be very large |
| The depth stays small | A stranger decides the depth |

::: mistakes
- **“I will catch the exception.”** A stack overflow cannot be caught in .NET.
- **Testing with small numbers only.** `Fib(10)` is quick both ways. The trouble starts later.
- **A memory that is never emptied.** Use it for one calculation, or decide when it is cleared.
:::

## Quick check

{{ask ch4-2}}

## Explain it yourself

{{tell ch4-2}}
