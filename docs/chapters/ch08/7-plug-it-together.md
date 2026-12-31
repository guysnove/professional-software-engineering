---
chapter: 8
lesson: 7
needs:
  - "8.6 dependency injection"
  - "7.10 too much of a good thing"
---

# Plug it together, and test it

All parts are ready and lie on the table, like a model airplane before the glue. Somebody has to put them together. If each class does this for its neighbors, you are back at the beginning. So choose one place. In the real shop, this place takes the real parts. In a test, it takes others.

## One place that decides

::: rule Composition root
The **composition root** is the one place in a program where the real parts are chosen and put together.
:::

For the shop, it could look like this:

```csharp
var shop = new OrderService(
    new Stock(LoadStock()),
    new PriceCalculator([new GoldDiscount(), new BlackFridayDiscount()], Today()),
    new RealGateway(), new MailNotifier());
```

In TaskFlow, this place is `Program.cs`. Chapter 13 shows a tool that does the plugging for you.

## A test with stand-ins

::: rule Fake
A **fake** is a simple stand-in for a real part. It keeps the same promise, but without money, network or waiting. It can also remember what it was asked to do.
:::

{{code 08/Shop/Program.cs 76-91}}

With these two, we can test the whole process. On Black Friday. Without charging anybody:

{{code 08/Shop/Program.cs 1-17}}

{{output shop}}

::: example Test what must not happen
Look at the second and the third group. The card is declined: no mug may be taken, and Ben must not get a mail. The product is missing: the card must not be charged.

With the old class, you would have had to call the payment company to check this. Now it is one line: how many charges did the fake see?
:::

{{sim fakes}}

## What did it cost?

| | Before | After |
|---|---|---|
| Classes and interfaces | 3 | 12 |
| To see all details of an order | One place | Several places |
| Test the discounts | Only on Black Friday | On any day |
| Test without real money | No | Yes |
| Add a discount | Edit the method that charges cards | One class, one entry |

So is the second version better? **For this shop**, yes: the discounts change often, and nobody wants to test with real money. For a small script that you need once, the first version is better.

## When it is too much

- An interface with one class behind it and **no fake** in any test. What is it for?
- You open eight files to follow one order.
- Nobody has used the sockets for a year.

::: why
SOLID is not a score. A class does not become better because it uses four of the five letters. Start with the simple version. If a test is hard to write, or if the third discount arrives, it tells you which principle would help now. Then use this one.
:::

::: mistakes
- **`new RealGateway()` in two places.** One day you change only one of them.
- **A fake that is cleverer than the real part.** Keep it so simple that it needs no test.
- **All five principles on the first day of a project.**
:::

## Quick check

{{ask ch8-7}}

## Explain it yourself

{{tell ch8-7}}
