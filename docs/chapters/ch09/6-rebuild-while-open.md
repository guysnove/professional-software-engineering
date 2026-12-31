---
chapter: 9
lesson: 6
needs:
  - "9.5 the price list is a table"
  - "8.2 one reason to change"
---

# Rebuild while the shop is open

A supermarket wants new cash registers. It does not close for a month. One evening, a new register is placed next to the old ones. For some days, both kinds are used. When all cashiers know the new ones, the old ones are taken away. The customers could shop on each single day.

## A call that nobody can read

```csharp
Quote("UK", 2.5, true, false, "", 1)
```

Which `true` is what? And the answer is a sentence, “Total: 35.00 (2-3 days)”. A program that needs only the price must cut it out of the text.

This is better:

```csharp
quoter.Quote(new Request("UK", 2.5, Speed.Express))
```

The question is a record with names, and what is usual can be left out. The answer is a record too:

{{code 09/Clean/Program.cs 6-9}}

## Two kinds of knowledge

The clean version has two small classes. `PriceList` changes when the **carrier** changes its prices. `Charges` changes when the **shop** changes its rules. Two groups of people, two classes (8.2). What is left is short:

{{code 09/Clean/Program.cs 51-71}}

## The old callers

But thirty places in the program still call the old method with six parameters. Look at lines 65 to 70: the old method is still there. It has no rules of its own any more. It asks the new one.

::: rule Parallel change
A **parallel change** has three phases. **Add** the new way next to the old one. **Move** the callers, one by one. **Remove** the old way when nobody uses it.
:::

It is also called “expand and contract”. At each moment, the program works and can be released.

{{sim parallel}}

::: example Let the compiler help you
Mark the old method:

```csharp
[Obsolete("Use Quote(Request).")]
public string Quote(string country, …)
```

Now each remaining caller gets a warning. The list of warnings is your list of things to do. When it is empty, delete the method.
:::

{{output clean}}

::: why
Why not change all thirty places at once? In your own small program, you can: the editor does it in a second. But if other teams call your method, or other companies, you cannot change their code. Then the two ways must live side by side for some time. Chapter 15 comes back to this for APIs.
:::

::: mistakes
- **Never doing the third phase.** Then you have two ways forever, and that is worse than before.
- **Copying the rules into the new way** and leaving them in the old one too. One of them asks the other.
- **Yes-or-no parameters in the new interface.** `Speed.Express` can be read, `true` cannot.
:::

## Quick check

{{ask ch9-6}}

## Explain it yourself

{{tell ch9-6}}
