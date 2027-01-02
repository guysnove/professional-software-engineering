---
chapter: 14
lesson: 11
needs:
  - "14.6 lost update"
  - "14.7 four protections"
---

# Case study: thousands at the same moment

Flexcoin called itself a bank for bitcoins. You could store them there, and send them to other users. On March 2, 2014, somebody took all 896 bitcoins that the company kept online. They were worth about 600,000 dollars. No password had been stolen. The thief used a gap of a few milliseconds.

## What happened

The next day, the company announced that it was closing. It described the attack like this:

1. The attacker opened an account and deposited some bitcoins.
2. He sent **thousands of requests at the same time**: “move coins from my first account to my second one”.
3. Each request looked whether there were enough coins. The balance had not been updated yet. So each of them saw the old one, and said yes.
4. The coins arrived in the second account many times over.
5. He repeated it with more accounts, and then withdrew everything.

You know this. It is the lamp shop, only that somebody made the gap his business.

{{sim flood14}}

## How it should have been

How could it have been protected? We do not know the code of Flexcoin. But for such a transfer, two of the four protections fit. One statement that looks and takes in the same moment:

```sql
UPDATE Accounts SET Balance = Balance - 5
WHERE Id = 7 AND Balance >= 5;
```

If it changes one row, the money is there, and it is taken. If it changes none, there was not enough. Then, in the *same transaction*, the other account gets it. And as the last guard, a constraint: `CHECK (Balance >= 0)`.

::: rule Somebody will look for the gap
If a gap between looking and writing is worth money, somebody will send a thousand requests at once. Protect balances, vouchers, seats and votes **in the database**, and not by a look before.
:::

::: example Where else can this happen?
- A voucher for 20 dollars that may be used once
- The last seat in a movie theater
- “One free trial for each customer”
- One vote for each person

Two days after the attack, a second company, Poloniex, reported a loss through simultaneous withdrawals: about 12 percent of its coins.
:::

::: why
Did nobody test this? Probably many things were tested, by one person, one click after the other. Then everything is right. The test that was missing looks like the one from lesson 9: two requests, forced into the same moment, and then a look at the *sum*. Chapter 20 is about people who look for such gaps on purpose.
:::

::: mistakes
- **“Nobody clicks that fast.”** People do not. Programs do.
- **Blocking the button after the first click.** A program needs no button.
:::

## Quick check

{{ask ch14-11}}

## Explain it yourself

{{tell ch14-11}}

## Sources

- PCWorld, [Withdrawal vulnerabilities enabled bitcoin theft from Flexcoin and Poloniex](https://www.pcworld.com/article/444202/withdrawal-vulnerabilities-enabled-bitcoin-theft-from-flexcoin-and-poloniex.html), March 5, 2014.
- Vlad Mihalcea, [The race condition that led to Flexcoin bankruptcy](https://vladmihalcea.com/race-condition).
