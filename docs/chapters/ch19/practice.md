---
chapter: 19
---

# Practice for chapter 19

Here, the tests are there first. This is how it should be.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

Look at the tests before you write a line, and make them green one after the other.

{{exercise parking-fee}}

{{exercise raise-level}}

{{exercise kill-them}}

{{exercise build-a-gate}}

## A list for a library { #list }

“Members may borrow up to five books. Whoever has an overdue book may not borrow any more.” Write the list of examples before you write code.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

- No books, nothing overdue: may borrow
- 4 books: may. 5 books: may not
- One book, overdue: may not
- One book, due **today**: may (not overdue yet, ask!)
- Somebody who is not a member: may not
- Gives back the fifth one: may again
- Questions: what about six books from the time before the rule? Do reserved books count? What does the message say?
</details>

## The counter after the lock { #counter }

In `AccountService`, the counter for wrong passwords is set to 0 after a lock. Somebody changes it to 1, and all tests stay green. Which test is missing?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

Five wrong passwords: locked. Move the clock forward by five minutes. Then **four** wrong ones, and then the right one: this must work. With the mistake, the account would already be locked again after the fourth one. The name could be `AfterTheLock_ThereAreFiveTriesAgain`. Would a user notice it? Yes, somebody who mistypes often, and then wonders about the rule.
</details>

## The new boss { #boss }

Your new boss wants 90 percent coverage by the end of the month, and 20 tests from each person each week. What do you say?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

First ask what worries him. Probably too many mistakes reach the users. Then suggest something that helps with this: each repaired mistake gets a test. For the three files in which most mistakes were found, make mistakes on purpose, and close the gaps. A floor just below today’s value, so that it does not get worse. And look each month at how many mistakes the **users** have found. Say openly what happens with the numbers from his plan: they will be reached, with tests that check nothing.
</details>
