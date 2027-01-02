---
chapter: 1
lesson: 9
needs:
  - "1.7 a program that fails silently"
  - "1.8 why old code can be dangerous"
---

# Case study: 45 minutes at Knight Capital

BrightCart is invented. This story is real. On August 1, 2012, Knight Capital, a large trading company in the United States, lost more than 460 million dollars in about 45 minutes. The facts below come from the order of the U.S. Securities and Exchange Commission (SEC), which examined the case.

## What happened

Knight’s program sent orders to stock exchanges. It ran on eight servers.

| When | What happened |
|---|---|
| 2003 | Knight stopped using an old feature called *Power Peg*. Its code stayed in the program. |
| 2005 | A change moved a part that Power Peg needed, the count of finished trades. Nobody tested whether Power Peg still worked. |
| Summer 2012 | Knight prepared a new feature. It used the same **flag** (an on/off setting) that had once switched on Power Peg. |
| From July 27 | The new program was copied to the servers. One of the eight was forgotten. No second person checked the work, and no written rule asked for that. |
| August 1, before 9:30 a.m. | A system sent 97 internal e-mails that named an error, “Power Peg disabled”. They were not meant as alarms, and nobody acted on them. |
| August 1, 9:30 a.m. | The market opened. On seven servers, the flag started the new feature. On the eighth, it woke up the old code, which kept sending orders without counting what was already done. |
| Minutes later | To stop the problem, Knight removed the *new* program from the seven good servers. Now the old code ran there as well, and it got worse. |

In 45 minutes, 212 orders from customers had turned into more than 4 million trades in 154 stocks.

{{sim knight}}

## No single line did this

It is easy to say: “Somebody forgot a server.” But look at how many decisions had to come together.

| Decision | What it teaches | Later in this book |
|---|---|---|
| Unused code stayed for years | Delete code that you no longer use. Git still remembers it. | Chapter 9 |
| An old flag got a new meaning | Give a new thing a new name | Chapter 7 |
| Copying was done by hand, without a check | Let a script publish the program, and let it compare the servers | Chapters 24 and 25 |
| Messages about an error were not treated as alarms | Send real alarms to people who must act | Chapter 29 |
| There was no quick and safe way to stop it | Plan a limit and a way back, and try them out | Chapters 24 and 29 |

If only one of the first three had been different, this accident would probably not have happened in this way.

## Ask about the system, not the person

::: rule Blameless review
A **blameless review** looks at a failure and asks how the *system* allowed it. It does not look for a guilty person.
:::

| Instead of | Ask |
|---|---|
| Who forgot the eighth server? | How could a release finish while one server was different? |
| Who wrote that old code? | Why was unused code still running in production? |
| Why did nobody read the e-mails? | How does an important message reach a person who can act? |

People will make mistakes tomorrow too. Punishing one person does not protect the next one. Changing the system can. People also tell you more about what really happened when they do not have to be afraid.

::: example The same question for BrightCart
“Who wrote the empty `catch`?” leads to an argument.

“How could an order disappear without anybody being told?” leads to three improvements: report each failed order, compare the number of orders in the file with the number of invoices, and send an alarm if they differ.
:::

::: mistakes
- **Believing that blameless means “nobody is responsible”.** The team is responsible for the repair, and each improvement needs a name and a date.
- **Stopping at the first cause.** Keep asking “why was that possible?”
- **Thinking that it cannot happen in a small company.** A small shop can lose orders in the same silent way.
:::

## Quick check

{{ask ch1-9}}

::: own
Remember a mistake from your work, your studies or your home. Write the question “How did the system allow …?” for it. Then name one small change that would make the same mistake harder.
:::

## Explain it yourself

{{tell ch1-9}}

## Sources

- U.S. Securities and Exchange Commission, *In the Matter of Knight Capital Americas LLC*, Release No. 34-70694, October 16, 2013. The SEC’s summary is in its [press release 2013-222](https://www.sec.gov/news/press-release/2013-222), and a copy of the full order is on [Justia](https://contracts.justia.com/companies/kcg-holdings-inc-18985/contract/555902).
