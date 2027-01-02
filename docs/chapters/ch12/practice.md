---
chapter: 12
---

# Practice for chapter 12

You build the inside of small programs here. The outside, the adapter or the test, is given.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise loan-rules}}

{{exercise freezer-alarm}}

{{exercise enroll-use-case}}

{{exercise notebook-adapter}}

## On which floor? { #floor }

Web, application, domain or infrastructure?

1. “An order of more than 100 dollars has free shipping.”
2. The answer 404 for an unknown order
3. The query that finds all unpaid orders
4. “When an order is paid: reserve the goods, write the bill, tell the customer.”
5. The class that turns a PDF into a file on the disk

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. Domain. It concerns one order, and it is true everywhere.
2. Web. Only the web knows the number 404. The application says “there is none”.
3. Infrastructure. The application has the port with the question `UnpaidOrders()`.
4. Application. It is a use case: several steps that belong together.
5. Infrastructure. *That* a bill is stored is decided above it.
</details>

## Too much house? { #too-much-house }

Three colleagues need a page on which they enter who waters the plants. One page, one table. A developer suggests: Domain, Application, Infrastructure, Web, and two test projects. What do you say?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

“Nice that you know it. But which pain does it answer here? There is one rule at most, and one developer. Let us take one project with two or three folders and a handful of tests. If it really grows into a system for the whole building, we know the steps: first a test for the borders, then projects.”
</details>

## Write a decision { #decide }

Your team has decided to store the pictures of users in files on a disk and not in the database. Write a decision record with the five parts from lesson 9, with one or two sentences for each.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

**Situation:** Users can upload pictures. We expect 20,000 pictures of about 300 KB each.

**Decision:** The pictures are stored as files. The database stores only the name of the file.

**What follows:** The database stays small, and its backup is quick. But now there are two things to back up, and a file can exist without a row, or the other way around. A small job looks for such orphans once a week.

**What we did not choose:** Pictures in the database: simpler, but the backup would become about 6 GB larger. A storage service on the internet: better for several servers, but we have one.

**Status:** accepted. Look again when a second server comes.
</details>
