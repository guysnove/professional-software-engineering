---
chapter: 28
lesson: 11
needs:
  - "28.6 it came twice"
  - "28.2 a key for each order"
---

# Case study: twice at Christmas

On the morning of December 25, 2021, many people in the United Kingdom looked at their bank accounts, and were pleased. Their wages had come. For the second time. Was this a Christmas present from the boss? Somebody who takes care of the wages at a company told the BBC how this spoiled the holidays: the person believed that it was *their own* mistake, and that they had paid out hundreds of thousands too much.

## What had happened

It was the bank. *Santander* in the United Kingdom had carried out payments of about 2,000 companies **twice**. Wages, bills from suppliers, regular payments and single ones. Together, this was

- about **75,000** payments
- worth **130 million** pounds

The companies did not lose anything. The second time, the money came out of the bank’s own pocket. Now it had to get it back, from accounts at many other banks. Some of these hesitated: what if somebody had already spent the money, and would be in debt afterward?

The reason given by the bank was: a **scheduling issue**. It did not say more. So we do not know exactly what happened inside. But we can say what kind of mistake it is, because it is the same everywhere: a job that is to run once has run twice. And nobody in the chain recognized the second time.

{{sim payroll}}

::: rule “Done already” must be written down
A job that does something important does not rely on being **started** only once. It looks whether this work, with **this number**, has been done already.
:::

## How can a job run twice?

You know at least five ways by now:

- It was slow, somebody believed that it was stuck, and started it again.
- Two copies are running, and both have a clock (27.10).
- It fell over after half, and began again from the front.
- A message was delivered a second time (28.6).
- The hour that exists twice, when the clocks are turned back in autumn.

None of these is exotic. So do not ask “How do I prevent that it starts twice?” Ask: “What happens if it **does**?”

## What would have helped

Each payment gets a number that belongs to the **payment**, for example `wages-company17-2021-12-employee4`. Not to the run, and not to the moment. The database gets a rule: each number once (14.3). Then the second run stumbles at the first row, and somebody has a quiet Christmas.

And a second net: a job that is about to pay out 130 million on a day on which it usually pays out nothing should **stop and ask**.

::: example Look for your job
Is there something in your program that runs at night, and that does something for people? Invoices, reminders, points, subscriptions? Start it by hand **twice** in a row tomorrow morning, on the trial server. What happens? If you hesitate to do it, you know the answer already.
:::

::: why
Would it have been worse if the payments had come *never*? For the people, probably: no wages at Christmas. So “rather twice than never” is understandable here, too. But with money, “twice” is expensive, and hard to take back. Therefore banks do not choose between the two. They build in the number. This is more work, and it is exactly what this work is for.
:::

::: mistakes
- **“The job runs once a day, that is in the settings.”**
- **A note such as “last run: yesterday”** as the only protection. If it falls over after half, this does not help.
- **The number contains the time of the run.** Then each run has new numbers.
:::

## Quick check

{{ask ch28-11}}

## Explain it yourself

{{tell ch28-11}}

## Sources

- CBS News, [Bank seeks to recover $175 million it paid out on Christmas by mistake](https://www.cbsnews.com/news/santander-bank-seeks-to-recover-175-million-christmas-mistake), December 2021.
- NBC News, [Bank accidentally deposits $176 million into people’s accounts on Christmas Day](https://www.nbcnews.com/business/business-news/bank-accidentally-deposits-176-million-peoples-accounts-christmas-day-rcna10538), December 2021.
