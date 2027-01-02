---
chapter: 14
---

# Practice for chapter 14

You build the most important ideas of a database yourself, each one in a few lines.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise customers-table}}

{{exercise count-before}}

{{exercise all-or-nothing}}

{{exercise save-if-unchanged}}

## Divide this table { #divide }

| Loan | Book | Author | Member | Phone | Due |
|---|---|---|---|---|---|
| 1 | Emma | Jane Austen | Ana | 555-01 | May 3 |
| 2 | Persuasion | Jane Austen | Ben | 555-02 | May 4 |
| 3 | Emma | Jane Austen | Ana | 555-01 | June 9 |

Ana gets a new phone number. What goes wrong? Which tables would you make?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

Her number stands in two rows, and one will be forgotten. Also, you cannot store a book that nobody has borrowed yet.

Three tables: **Members** (Id, Name, Phone), **Books** (Id, Title, Author) and **Loans** (Id, BookId, MemberId, Due). If you want to store more about authors, such as their birthday, make a fourth table for them.
</details>

## Which protection? { #protection }

Constraint, one statement, a version, or taking turns?

1. Two people edit the same page of a wiki.
2. A page counts its visitors.
3. Two users must not have the same user name.
4. A room may be booked only if the new time does not overlap with any other booking.

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. A version. People need minutes, and somebody must decide what happens with both texts.
2. One statement: `SET Visits = Visits + 1`.
3. A constraint: `UNIQUE`.
4. Taking turns. You must look at other rows first. (Some databases can express this as a constraint too. PostgreSQL has one for overlapping times.)
</details>

## Six steps { #six-steps }

The column `Name` shall be divided into `FirstName` and `LastName`. The program runs on two servers and must not stand still. Write down the steps.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. Add `FirstName` and `LastName`. They may be empty.
2. New version: reads `Name`, and writes all three.
3. Fill the new columns in the old rows, some at a time. Look at difficult names by hand: “Ana María de la Cruz” cannot be divided by a rule.
4. New version: reads the new columns, and still writes `Name`.
5. New version: no longer writes `Name`.
6. Some weeks later, remove `Name`.
</details>
