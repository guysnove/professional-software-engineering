---
chapter: 29
lesson: 9
needs:
  - "9.8 debts"
  - "24.6 exactly this package"
---

# Sweep the chimney

Nobody calls the chimney sweep because the heating is working so well. He comes anyway, once a year, and after that, nothing has visibly changed. This is exactly what was wanted.

## Programs age, although nobody touches them

The code is the same as two years ago. But around it, everything has gone on: a hole was found in a package. The version of .NET gets no more repairs. The certificate expires. The database has grown from 100 to 100,000 tasks. The only person who knew why this line is there has another job.

::: rule Small and regular
Maintenance is cheap if you do it all the time, and expensive if you put it off.
:::

{{sim chimney}}

One update with one changed package: you read what is new, the tests run, done in ten minutes. After two years, there are forty at once. Three do not fit together any more, and nobody knows which one is to blame. So people are afraid, and wait for another year.

## A calendar

| How often | What |
|---|---|
| Each week | Look through new kinds of errors in the log. Take over the updates of the packages |
| Each month | **Bring back** a backup, on another computer, and sign in there |
| Each quarter | Break something on purpose, and work with the instructions. Look at the list of debts |
| Each year | The next version of .NET. An even-numbered one gets repairs for three years |

## A backup is what you get back

Everybody makes backups. Hardly anybody has ever used one. Is the file complete? Does it contain the keys for signing in as well? Does anybody know the password? How long does it take? And how old may it be: if it is made at night, and the disk breaks in the evening, a whole day is gone. Is this all right? Ask the others **before**.

You only know it when you have done it. Until then, you do not have a backup, but a file.

## The old program that nobody understands

One day, you will be given one: 12 years old, without tests, important. You know the tools already:

1. First a net: tests that write down what it does **today**, right or wrong (9.2).
2. Then small steps, and deliver after each one (24.1).
3. Is a part to be replaced? Put the new one next to the old one, and move over piece by piece (14.10). Not everything new from the beginning (9.10).

And treat it with respect. The strange line in the middle is perhaps the memory of a very bad Tuesday.

::: example Throw something away
Each function costs something, also if nobody uses it: it has to be tested, translated, secured and explained. But how do you know whether somebody uses it? Count it (29.3)! After three months with “0”, ask the users. Then remove it. Deleted code is the only one that never breaks. And it can still be found in Git, if somebody misses it.
:::

::: why
How do you get time for it? “We have no time for maintenance” usually means: nobody has seen what it costs not to do it. So do not ask for “a few weeks for cleaning up”. Plan a fixed, small part of each week, and do not talk about it any more, as you do not talk about brushing your teeth. And keep the numbers from lesson 5 at hand: if the budget for errors is used up, the question is answered.
:::

::: mistakes
- **“Never touch a running system.”** One day, it will touch you.
- **Taking over updates without tests.** That is no courage, but gambling.
- **The backup is on the same disk.**
:::

## Quick check

{{ask ch29-9}}

## Explain it yourself

{{tell ch29-9}}
