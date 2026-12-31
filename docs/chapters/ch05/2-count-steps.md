---
chapter: 5
lesson: 2
needs:
  - "5.1 the same program can be quick today and slow next year"
  - "4.7 cutting data in half"
---

# Count steps, not seconds

You run a program twice, and it takes 12 milliseconds, then 19. Nothing was changed. On your colleague’s computer it takes 7. So which number describes the program? None of them. They describe a program on a computer at a moment. We need something that belongs to the program alone.

## Steps

::: rule Time complexity
The **time complexity** of a method says how the number of its basic steps grows with the size of the input. We call this size **n**.
:::

`n` can be the number of tasks, of e-mail addresses, or of letters in a text. A basic step is something small: compare two numbers, add, write a value.

The number of steps is the same on each computer. And you can often find it with a pencil, before you run anything.

## Five ways to grow

These five methods do nothing but count. Look at the loops:

{{code 05/Steps/Program.cs 5-35}}

{{output steps}}

Read the last line. For 10,000 items, the first method needs 1 step and the last one needs 100 million. For 10 items, the difference was 1 against 100, and nobody would have cared.

{{sim shapes}}

::: example Count with a pencil
How many steps does this need for n = 4?

```csharp
for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        Compare(items[i], items[j]);
```

For i = 0, j runs over 1, 2, 3: three steps. For i = 1: two. For i = 2: one. For i = 3: none. Together 3 + 2 + 1 = **6**.

In general it is n × (n − 1) ÷ 2. This is “each pair once”, and you know it from Chapter 2.
:::

::: why
Is one step really like another? No. Comparing two long texts takes longer than comparing two numbers. We accept this, because we want to know the *growth*. If each step takes twice as long, the time doubles for small and for large n. The shape stays the same.
:::

::: mistakes
- **Giving a time without saying the size of the input.** “It takes 2 seconds” means little without “for 40,000 rows”.
- **Forgetting what n is.** Write it down: “n is the number of tasks of one user.”
- **Counting lines of code.** A line can hide a loop.
:::

## Quick check

{{ask ch5-2}}

## Explain it yourself

{{tell ch5-2}}
