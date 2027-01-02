---
chapter: 21
---

# Practice for chapter 21

The core of Git, in small pieces.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise combine-line}}

{{exercise first-bad}}

{{exercise next-version}}

{{exercise check-message}}

## With a real repository { #real }

Make a folder, and play both people yourself: `git init`, a file with three lines, a commit. Then a branch `ana`, on which you change the second line, and a branch `ben` from the same starting point, on which you change the same line differently. Merge both into `main`. What does Git say, and how do you solve it?

<details class="answer" markdown="1">
<summary>Show the way</summary>

```text
git init -b main party        cd party
(write list.txt)              git add .    git commit -m "Add the list"
git switch -c ana             (change line 2)   git commit -am "Add lemonade"
git switch main
git switch -c ben             (change line 2)   git commit -am "Add beer"
git switch main
git merge ana                 works
git merge ben                 CONFLICT
(edit list.txt, remove the marks)
git add .                     git commit
git log --graph --oneline
```
</details>

## Better comments { #comments }

Rewrite these comments so that somebody can use them:

1. “Nobody understands this.”
2. “Magic number!!!”
3. “I would have done this completely differently.”

<details class="answer" markdown="1">
<summary>Show some possible answers</summary>

1. “question: I needed three attempts for line 20. Is `x` the number of days? Then `daysLate` would help me.”
2. “nit: Where do the 86,400 come from? If these are the seconds of a day, `TimeSpan.FromDays(1)` says so.”
3. “idea: With a dictionary, the inner loop would not be needed. With ten entries, it makes no difference, so you decide.” Or nothing at all, if it is only a matter of taste.
</details>

## Which number? { #numbers }

The last version of a library is 3.2.1. What is the next one called? (a) A mistake in the rounding is repaired. (b) A new method is added. (c) A parameter was optional and is required now. (d) All three together.

<details class="answer" markdown="1">
<summary>Show the answer</summary>

(a) 3.2.2. (b) 3.3.0. (c) 4.0.0. (d) 4.0.0: the strongest change decides. And think about whether (c) is really necessary. All users have to adapt their programs for it.
</details>
