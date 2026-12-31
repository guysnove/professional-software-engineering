---
chapter: 9
lesson: 5
needs:
  - "9.4 conditions are simple now"
  - "7.4 say it once"
---

# Code becomes data

On the wall of a post office hangs a price list. A new price? Somebody changes a number in the list. Nobody rebuilds the counter. In our old method, the prices were built into the counter: five branches with the same calculation, and only the numbers were different.

## The same shape, other numbers

In five places, the old method calculates a price:

```csharp
total = 15 + weight * 2.5;     days = "1-2 days";
total = 5 + weight * 1.2;      days = "3-5 days";
total = 25 + weight * 4.0;     days = "2-3 days";
total = 9 + weight * 2.0;      days = "5-8 days";
total = 20 + weight * 3.5;     days = "10-15 days";
```

It is always: a start price, plus the weight times a price, and a time. Five times the same shape.

::: rule Replace code by data
If copies differ only in their **values**, put the values into a table and write the calculation **once**.
:::

{{code 09/Clean/Program.cs 11-29}}

You can read all prices at a glance now, side by side. Another country in a zone is one more word. A new zone is one more row.

{{sim zones}}

## Five kinds of repetition

| The copies… | Put it into… |
|---|---|
| are equal | one method |
| differ in one or two values | one method with parameters |
| differ only in many values | a table |
| differ in one step in the middle | a method that gets this step handed in |
| differ in their whole behavior | a class for each kind, with a common interface (8.3) |

::: example A table, or a class for each case?
For shipping zones, a table is right, because only numbers differ.

For payment methods, a table would not help. A card, an invoice and a gift card do *different things*. There you need classes.
:::

::: why
We were careful to keep the calculation as `start + weight * price`, in this order. For numbers of the type `double`, the order can make a tiny difference in the last digit. After rounding, this may be one cent. So a refactoring also keeps the order of the arithmetic. If you forget it, the golden master reminds you.
:::

::: mistakes
- **A table with a small program inside**, such as a column “special rule (see code)”.
- **Forgetting the “otherwise”.** What happens for a country that is not in the table? Here: the rest of the world.
- **Moving the table into a settings file at once.** Then a typing mistake shows up only while the program runs. Do it when somebody without a compiler has to change the prices.
:::

## Quick check

{{ask ch9-5}}

## Explain it yourself

{{tell ch9-5}}
