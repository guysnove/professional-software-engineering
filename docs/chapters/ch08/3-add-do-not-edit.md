---
chapter: 8
lesson: 3
needs:
  - "8.2 one reason to change"
  - "C# 14 interfaces"
---

# O: add, do not edit

A power strip in the wall has free sockets. You buy a lamp and plug it in. Nobody opens the wall, and the fridge keeps running. Now imagine that each new lamp had to be wired into the wall by an electrician, with the power switched off for the whole kitchen. This is how the discounts were built.

## The principle

::: rule Open/closed
A part should be **open** for new behavior and **closed** for changes. You add a new class, and you do not edit the ones that already work.
:::

In the tangled version, each discount is an `if` in the middle of the method that also charges cards. A new discount means opening this method again.

In the new version, the calculator only knows that there *are* discounts:

{{code 08/Shop/Program.cs 47-70}}

Each discount is a small class. A new one is a new class, and one more entry in the list. The calculator, the payment and the mail are not touched.

{{sim sockets}}

And now Black Friday can be tested on any day of the year, because the date comes from outside:

```csharp
new PriceCalculator([new GoldDiscount(), new BlackFridayDiscount()], blackFriday)
```

::: example Two mugs for Ana on Black Friday
Two mugs cost 20.00. Ana is a gold customer: 20.00 × 0.90 = 18.00. Then Black Friday: 18.00 × 0.80 = **14.40**.

The order of the list can matter. With percentages, both ways give 14.40. With “5 dollars off”, they would not.
:::

## Other ways to stay open

You do not need a class for each case:

| Way | Good for |
|---|---|
| A list of classes with a common interface | Several rules, one after the other |
| One exchangeable part | How to compare when you sort |
| A small function as a parameter | A rule in one line |
| Data in a table | Percentages that the owner changes each week, without a developer |

## You can only be open for what you expect

This shop is open for new discounts. It is *not* open for prices in other currencies. That would touch many places.

::: why
Should you then prepare for everything? No. Each socket in the wall costs money, also the ones that nobody uses. A good habit: write the first case directly. When the **second or third** case comes, you see what really varies, and then you make the socket. Chapter 9 shows how to get there safely.
:::

::: mistakes
- **“Closed” understood as “never touch it”.** If a class has a mistake, repair it.
- **A socket for the first case.** You guess how the second one will look, and you guess wrong.
- **A list whose order matters, without saying so.** Write a comment or a test for the order.
:::

## Quick check

{{ask ch8-3}}

## Explain it yourself

{{tell ch8-3}}
