---
chapter: 18
---

# Practice for chapter 18

The gaps, the shared kitchen, and the boy who cried wolf.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise clean-first}}

{{exercise own-kitchen}}

{{exercise wait-for}}

{{exercise how-many-tests}}

## Which kind of test? { #kinds }

Small, middle, or with a browser?

1. Somebody under 18 may not order.
2. Without signing in, nobody gets to the orders.
3. The menu opens on a phone when you touch it.
4. The total is rounded correctly.
5. The order is stored with all its lines.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. Small, with the ages 17 and 18. And one middle test that the rule is asked at all.
2. Middle. It is in the middleware, and a small test does not see it.
3. With a browser. Only there does JavaScript run.
4. Small.
5. Middle, with a look into the database.
</details>

## The test that fails on Mondays { #monday }

A test creates a task that is due “tomorrow”, and checks that the page shows “due within this week”. On Sundays, it is red. What is going on, and how do you repair it?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

If a week ends on Sunday, “tomorrow” is in the next week. The test uses the real clock. Set the clock to a fixed day. Then write two tests on purpose: on a Wednesday (tomorrow is in this week) and on a Sunday (it is not). Now the edge has become a case of its own. And ask whether the rule is meant like this. (Depending on where the week ends, it is another day. Ask about this, too.)
</details>

## Three red tests { #three }

On Monday morning, three tests are red on the server: “Connection refused” to a weather service, “expected 1, got 2” when counting orders, and “expected 20.00, got 19.99”. What do you look at first?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

The third one: a rule calculates wrongly, probably since a change on Friday. It is surely not a matter of chance. The second one smells of shared data: does it count all orders, or only its own? The first one should not exist: a test that asks a real weather service is red whenever the service is. Replace it. And do not press “run again” before you have saved the messages.
</details>
