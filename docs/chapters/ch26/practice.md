---
chapter: 26
---

# Practice for chapter 26

Four small programs about time and work, and three things to think through.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise percentile}}

{{exercise narrowest}}

{{exercise ask-once}}

{{exercise one-page}}

## Write the requirement { #requirement }

Maya says: “The search is too slow.” Which five questions do you ask her, and what could the requirement look like afterward?

<details class="answer" markdown="1">
<summary>Show a possible way</summary>

- What do you type, and where exactly? (The search in the list, one word.)
- How many tasks do you have? (About 2,000.)
- When is it slow: always, or at certain times? (On Monday morning.)
- How long does it take, roughly? Can I watch you once?
- How fast would be fast enough? (“So that I do not look at my phone in the meantime.”)

“For a user with 5,000 tasks, 95 of 100 searches for one word are answered within 300 milliseconds, with 20 users at once, on the real server.” And “on Monday morning” is a valuable hint: then many people are there at the same time.
</details>

## Too good to be true { #toogood }

Somebody proudly shows you: “Before 84 milliseconds, now 9!” Which questions do you ask before you congratulate?

<details class="answer" markdown="1">
<summary>Show some good questions</summary>

- Was it the same computer, the same data, the same load?
- How many errors were there?
- Is this the average, or p95?
- Does the page still show the right thing? Have you looked at it?
- Is a page that you did not change just as fast as before?
- What exactly did you change? If it were several things: which one was it?
</details>

## Find the journeys { #journeys }

Which of these grows with the number of rows? (a) One question that returns 200 orders together with the names of the customers. (b) For each of 200 orders, a call to the exchange rate service. (c) 200 orders are loaded, and then all their customers with a second question. (d) In a loop, something is looked up in a `Dictionary`.

<details class="answer" markdown="1">
<summary>Show the answer</summary>

Only (b). 200 journeys, and even to a foreign server. Ask for all currencies that occur once before, and remember them. (c) is two questions, no matter how many orders there are. And in (d), nobody travels anywhere: a dictionary is in the memory, and looking something up takes less than a millionth of a second.
</details>
