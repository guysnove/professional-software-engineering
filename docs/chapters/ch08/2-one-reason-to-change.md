---
chapter: 8
lesson: 2
needs:
  - "8.1 cohesion"
  - "7.3 one job for each method"
---

# S: one reason to change

The owner of the shop changes a discount. The payment company changes its rules. Somebody in the office wants a friendlier mail. The warehouse counts differently from now on. These are four people with four wishes, and all four land in the same method. While you change the text of the mail, you can break the payment.

## The principle

::: rule Single responsibility
A class should have **one reason to change**. In other words: one group of people whose wishes it follows.
:::

| Part | Who asks for changes? | New home |
|---|---|---|
| The order of the steps | The owner, if the process changes | `OrderService` |
| Prices | The owner, before each sale | `PriceCalculator` |
| The stock | The warehouse | `Stock` |
| Charging cards | The payment company | A class behind `IPaymentGateway` |
| The mail | The office | A class behind `INotifier` |

This is what is left of the long method:

{{code 08/Shop/Program.cs 25-39}}

It reads like a description of the process: enough in stock? Work out the price, charge the card, take the goods, tell the customer. All details live somewhere else.

{{sim whoasks}}

::: example How many reasons?
A class makes a PDF of an invoice and sends it by mail. “It is all about invoices”, says its author. Still, there are two reasons: the accountant wants another layout, or somebody wants the invoice in a portal and not by mail. Different people, different days. Two classes.
:::

## What it does not say

- **Not “a class does only one thing”.** `OrderService` has five steps. Keeping them in order *is* its one job.
- **Not “one method for each class”.** A class can have ten methods that all serve the same purpose.
- **Not “as small as possible”.** If you cut one idea into six files, each reader has to put it together again.

::: why
Why “who asks” and not “how many lines”? Because it tells you what will change *together*. Things that change for the same reason should be close to each other. Things that change for different reasons should be apart. The number of lines tells you neither.
:::

::: mistakes
- **Cutting by the type of code:** all checks here, all texts there, all numbers in a third file. Then each wish touches three files.
- **A class called `OrderHelper`.** It collects what nobody could place.
- **Cutting before you know what changes.** For a small program that nobody changes, one class is fine.
:::

## Quick check

{{ask ch8-2}}

## Explain it yourself

{{tell ch8-2}}
