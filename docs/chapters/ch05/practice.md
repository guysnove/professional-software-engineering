---
chapter: 5
---

# Practice for chapter 5

Write your code in the box and select “Check my answer”. The page runs your program with several tests and shows you what works and what does not yet.
{ .lead }

Your work is saved in this browser.

## Five programs { #programs }

{{exercise pair-sum}}

{{exercise in-both}}

{{exercise growth-of}}

{{exercise join-words}}

{{exercise best-days}}

## Which Big O? { #which }

What is the Big O of each part? `n` is the length of `items`. Decide first, and then look.

```csharp
// A
foreach (int x in items) total += x;
foreach (int x in items) total -= x / 2;

// B
while (n > 1) { n /= 3; count++; }

// C
for (int i = 0; i < n; i++)
    for (int k = 1; k < n; k *= 2) total += items[i] % k;

// D
for (int i = 0; i < n; i++)
    for (int j = 0; j < i; j++)
        if (items[i] < items[j]) count++;

// E
foreach (int x in items)
    for (int bit = 0; bit < 32; bit++) count += (x >> bit) & 1;
```

<details class="answer" markdown="1">
<summary>Show the answer</summary>

- **A: O(n).** Two loops, one after the other. They are added.
- **B: O(log n).** Cutting into thirds in place of halves changes only the constant.
- **C: O(n log n).** The inner counter doubles, so the inner loop runs log n times, and this happens n times.
- **D: O(n²).** Each pair once: n × (n − 1) ÷ 2.
- **E: O(n).** The inner loop runs 32 times, whatever n is.
</details>

## What will next year bring? { #next-year }

A report takes 0.5 seconds for 2,000 customers. You tried it with 4,000 customers: 2 seconds. Next year, the company expects 20,000 customers.

How long will the report take, if nothing changes? What would you do first?

<details class="answer" markdown="1">
<summary>Show the answer</summary>

Twice the customers took four times as long, so it looks like O(n²). From 2,000 to 20,000 is a factor of 10, so the time grows about 10 × 10 = 100 times: about **50 seconds**.

First: measure one more size, in order to be sure of the pattern. Then look for a loop inside a loop, and for hidden ones such as `Contains` or a question to the database for each customer.
</details>

## A comment for a colleague { #review }

In a review, you find `if (!blocked.Contains(user.Id))` inside a loop over all users. `blocked` is a `List<int>`. Today there are 5,000 users and 300 blocked ones.

Write a comment for your colleague. Say what grows, what it costs, whether it matters, and what you suggest. Be kind.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

“`Contains` reads the list of blocked users for each user, so this is O(users × blocked). With 5,000 and 300 that is up to 1.5 million comparisons, which is still quick today. If both numbers may grow, `var blocked = new HashSet<int>(...)` before the loop would make it O(users + blocked), and the line itself can stay as it is. What do you think?”
</details>
