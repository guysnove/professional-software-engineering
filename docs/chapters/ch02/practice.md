---
chapter: 2
---

# Practice for chapter 2

Write your code in the box and select “Check my answer”. The page runs your program with several tests and shows you what works and what does not yet. The exercises at the end need paper or your own computer.
{ .lead }

Your work is saved in this browser.

## Five programs { #programs }

{{exercise pairs-once}}

{{exercise new-rule}}

{{exercise worst-lateness}}

{{exercise key-in-order}}

{{exercise year-right}}

## Trace the pairs { #trace }

Use the customers 1 (Ana), 2 (Ben), 3 (ANA) and 5 (Ben O.) from lesson 3. Trace the algorithm FIND PAIRS on paper. Then guess: what would happen if the outer loop said `i <= customers.Count`?

<details class="answer" markdown="1">
<summary>Show the answer</summary>

| i | j | Compared | Same? | pairs |
|---|---|---|---|---|
| 0 | 1 | Ana, Ben | no | |
| 0 | 2 | Ana, ANA | **yes** | 1 and 3 |
| 0 | 3 | Ana, Ben O. | no | 1 and 3 |
| 1 | 2 | Ben, ANA | no | 1 and 3 |
| 1 | 3 | Ben, Ben O. | **yes** | 1 and 3, 2 and 5 |
| 2 | 3 | ANA, Ben O. | no | 1 and 3, 2 and 5 |

That is 4 × 3 ÷ 2 = 6 comparisons.

With `i <= customers.Count`, many people expect a crash. But nothing happens. In the extra round, `j` starts behind the end of the list, so the inner loop never runs and nothing is read. All results stay the same. The condition is still wrong, and no test on the results can see it. That is why people also *read* code.
</details>

## Your own counterexample { #counterexample }

Somebody suggests a new rule for the jobs of lesson 8: **longest first**. Find **three** jobs for which “longest first” makes at least one job late, while “earliest deadline first” makes none late.

<details class="answer" markdown="1">
<summary>Show one answer</summary>

| Job | Hours | Due in |
|---|---|---|
| Quick and urgent | 1 | 1 |
| Quick, soon | 1 | 2 |
| Big | 3 | 10 |

Longest first starts with the big job. The two quick jobs end after 4 and 5 hours, and both are late.

Earliest deadline first ends them after 1, 2 and 5 hours. Nothing is late.
</details>

## Similar names { #similar }

BrightCart wants to find people whose names have a small typing mistake, such as “Jon” and “John”. Two customers match if their postal codes are equal **and** their names differ by at most one letter (one more, one less, or one changed).

1. Write the problem on five lines, as in lesson 3.
2. Write pseudocode for a method that says whether two names differ by at most one letter.
3. Trace it with `john` and `jon`, `ana` and `anna`, `silva` and `sliva`.
4. How can you avoid comparing every pair in a list of 100,000 customers?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

**Not included:** nicknames (Bob and Robert), and two swapped letters.

**Pseudocode:**

```text
AT MOST ONE LETTER (a, b)
  if the lengths differ by more than 1, give back no
  skip the letters at the start that are equal
  skip the letters at the end that are equal
  give back: at most one letter is left in a, and at most one in b
```

Skip only letters that you have not skipped at the start already.

**Trace:** `john` and `jon` have `jo` at the start and `n` at the end. One `h` is left, so: yes. `ana` and `anna`: one `n` is left, so: yes. `silva` and `sliva`: `il` and `li` are left, so: no. Two swapped letters count as two changes. Write this limit down.

**Fewer comparisons:** first sort the customers into pigeonholes by postal code. Then compare every pair, but only inside each pigeonhole. If one postal code has very many customers, that group is still slow.
</details>

## Tidy titles in TaskFlow { #tidy }

TaskFlow removes the spaces at both ends of a title before it saves it. Should it also change several spaces *inside* a title into one? Write down your decision and its edge cases. What should happen to a title such as `a` followed by many spaces? Is this a one-way or a two-way door?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

**Decision.** Yes, for the form and for the web API, so that both behave the same.

**Where.** *Before* the check of the length. A title with one letter and six spaces is 7 characters long as typed, but only 1 character long when it is tidy. It must not pass the rule “3 to 80 characters”. If you tidy after the check, a title with one letter is saved.

**Edge cases.** Tabs and new lines, a title with only spaces, a title that is too long as typed but short enough when it is tidy. Capitals stay as they are, because the user chose them.

**The door.** For new titles it is a two-way door: you can change the rule back. Changing the titles that are already in the database would be closer to a one-way door, because the original spelling would be lost.
</details>
