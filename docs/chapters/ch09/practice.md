---
chapter: 9
---

# Practice for chapter 9

These programs work already. Improve their structure, and keep each result. The tests are your net.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise differences}}

{{exercise extract-base}}

{{exercise days-table}}

{{exercise keep-behavior}}

## Refactoring or not? { #refactoring }

1. You replace five `if` by a table. All results stay the same.
2. You replace the sort of a list by a faster one. Equal items may now come in another order.
3. You translate an error message into friendlier words.
4. You delete a method that nobody calls.
5. You replace `DateTime.Now` by a date that the caller hands in. All callers hand in the present date.

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. Yes.
2. No. A user can see another order. It may be fine, but somebody should know it.
3. No. The user reads it, and perhaps a program does too.
4. Yes, if you are sure that nobody calls it, also not from outside.
5. Yes. The result is the same, and now you can test it.
</details>

## Which debt first? { #which-debt }

You have three days. What do you pay, what do you plan, and what do you accept?

| Debt | It costs you | Repair |
|---|---|---|
| A. The rule for the tax is in three places. It changes four times a year, and last time one place was forgotten | A day each time, and a complaint | 1 day |
| B. An old import with 600 lines. Nobody has touched it since 2021 | Nothing | 8 days |
| C. Each new page needs changes in five files | 2 hours for each page, about two pages a month | 6 days |
| D. A method with an unclear name in a file that you are changing today | A few minutes for each reader | 5 minutes |

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

**D** at once, because you are there anyway. **A** now: one day of work saves four days a year, and the complaints. **C** should be planned: about 24 pages a year × 2 hours are six days, so it pays off after a year. Do it in small steps, together with the next pages. **B** is accepted. Write down why, and look at it again when somebody has to change it.
</details>

## Answer the boss { #boss }

Your boss says: “The old program is a mess. Let us write a new one. How long will you need?” The program is used by 300 people each day. Write an answer with at most five sentences.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

“I understand the wish, because each change takes us too long. A new program would need at least a year, and during this time the 300 users would get nothing new, while we would have to care for two programs. I suggest that we replace it part by part, beginning with the orders, because most of our time is lost there. After six weeks, the users would have the first new part. After each part, we can decide whether to go on.”
</details>
