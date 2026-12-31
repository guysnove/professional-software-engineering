---
chapter: 1
lesson: 7
needs:
  - "1.6 run a program before you judge it"
  - "C# 6 the number types `double` and `decimal`"
  - "C# 10 `try` and `catch`"
---

# Examining BrightCart

BrightCart is an invented online shop. Its program reads a file with orders, works out what each customer must pay, writes an invoice, and pretends to send an e-mail. It was written for this book in the style of real old code, so it has problems on purpose. Your job today is to find them. You will not repair anything yet.

{{fig 01-flow | Five boxes from top to bottom: orders.csv, cut each line into pieces, turn text into numbers, price with discount and shipping, invoice with file and e-mail. A dashed red line leaves the second step and ends in a box: catch, silence. | How an order travels through BrightCart. The dashed line is the way of an order that causes an error.}}

## The input

Here are the first line with the names of the columns, and six orders:

{{code 01/BrightCart/orders.csv 1-7}}

Read line 6 slowly. The quantity of Eli’s desk is `one`, written as a word. Real data looks like this quite often, because people type it by hand. A good question to keep in mind: what will the program do with this line?

## The code

First, the part that works out the price:

{{code 01/BrightCart/Program.cs 26-47}}

- **Line 37** turns the price into a `double`. The C# book, chapter 6 warned about using `double` for money.
- **Lines 43 and 44** give two discounts, one after the other. A VIP customer with a large order gets both.
- **Line 46** makes shipping free above **50**.

Now the second part:

{{code 01/BrightCart/Program.cs 48-64}}

- **Line 50** decides again whether shipping is free. This time the limit is **60**, and it looks at the total after the discount.
- **Lines 52 to 54** print, write a file and “send” an e-mail, in the middle of the calculation.
- **Lines 58 to 60** catch every exception that an order causes, and do nothing with it.

## Run it

Reading is not enough. Before you run the program, make a guess: how many of the six orders will it process?

{{code 01/BrightCart/Program.cs 11-15}}

This is the output of a real run. Select “Run this program” above to see it yourself.

{{output brightcart-start}}

{{output brightcart-end}}

Look at three things.

**The subtotal of Ana is `34.480000000000004`.** That is not an amount that a customer can pay.

**Shipping is `0` for Fatima, not `FREE`.** Her order is 55. That is above 50, so the price rule made shipping free. It is not above 60, so the text rule printed the number 0.

**Only 5 orders were processed.** The file has 6. Eli’s order, number 1005, is gone. There is no error, no warning and no invoice.

::: why
What happened to order 1005? `int.Parse("one")` cannot make a number, so it threw an exception. The `catch` block took it and did nothing. If the program had crashed, somebody would have noticed. This way, Eli waits for a desk, and nobody in the shop knows.
:::

## A small experiment: why the strange number?

When you suspect a cause, test it with the smallest program you can write.

{{code 01/Money/Program.cs 1-16}}

{{output money}}

A `double` stores numbers in binary, with ones and zeros. Most decimal fractions, such as 12.99, do not fit exactly, so a tiny error stays. A `decimal` can store amounts such as 12.99 exactly. That is why money in C# programs is usually a `decimal`, rounded at one agreed place.

## Another country, another result

Here is a question from the list in lesson 1: how can this fail? The shop may move the program to a server in another country. Many computers are set to a language, and .NET uses that setting when it reads numbers.

Open the program again with “Run this program”. Then change **Language of the computer** to French, and after that to German.

| Language of the computer | What a real run prints at the end |
|---|---|
| Not set, or English | `Processed 5 orders, revenue 270.922` |
| French | `Processed 0 orders, revenue 0` |
| German | `Processed 5 orders, revenue 23960,4` |

In French, the decimal sign is a comma. `12.99` is not a valid number there, so every order fails, and the empty `catch` hides all of it.

German is even worse. There, the dot separates thousands, so `12.99` is read as **1299**. The program does not fail at all. It sends Ana an invoice for 2,758.40 instead of 36.02.

::: idea The lesson of the German run
A crash is unpleasant, but people notice it. A wrong answer that looks right is often more dangerous.
:::

## Ask how it can fail

You found these problems with one question. Here is a list of such questions for any code that you review:

- **Input:** What if it is empty, huge, misspelled, or negative?
- **Surroundings:** What if the language, the time zone or the folder is different?
- **Time:** What happens at midnight, at the end of a month, or in a leap year?
- **Other systems:** What if a file is missing or the network is down?
- **At the same time:** What if two people do this in the same second?
- **Size:** What if there are 1,000 times as many orders?

## Write it down as a review

A useful review gives **evidence**: a line number or a result that you saw. Compare “I do not like this code” with “line 58 hides errors, and order 1005 is missing”. Only the second one can be checked.

| Finding | Evidence | What it causes |
|---|---|---|
| Errors disappear | Lines 58 to 60; order 1005 is missing | Lost orders that nobody notices |
| The result depends on the computer’s language | The French and the German run | No invoices, or wildly wrong ones |
| Money is a `double` | `34.480000000000004` | Strange amounts, and small errors that can add up |
| The shipping rule exists twice | Lines 46 and 50; Fatima’s invoice | The next change can make the invoice wrong |
| Two discounts add up | Chloe gets 20% off | Unknown. Somebody must ask the owner of the shop. |
| Everything is in `Main` | Lines 11 to 63 | The price rules cannot be tested alone |

Findings are not all of the same kind:

::: rule Three kinds of findings
- A **defect** is wrong behavior today.
- A **question** is something that only the business can answer.
- **Design debt** does not give a wrong result by itself, but it makes changes slow and risky.
:::

{{sim findings}}

::: mistakes
- **Judging the person.** Write “this method hides errors”, not “you always hide errors”.
- **Deciding a business rule yourself.** Even if your guess is right, the next developer will have to guess again.
- **Stopping after the first problem.** BrightCart has many more than these six. You will hunt for the others in the [practice](practice.md#full-review).
:::

## Quick check

{{ask ch1-7}}

## Explain it yourself

{{tell ch1-7}}
