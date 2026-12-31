---
chapter: 6
---

# Practice for chapter 6

Write your code in the box and select “Check my answer”. The page runs your program with several tests and shows you what works and what does not yet. In this chapter, each program starts from a requirement.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise who-is-notified}}

{{exercise leave-team}}

{{exercise vague-words}}

{{exercise without-test}}

## Your page about reminders { #page }

Take the page that you wrote for the practice [“Reminders for TaskFlow”](../ch01/practice.md#reminders) in Chapter 1. Improve it with what you know now:

1. Write the **problem** in one sentence, without the word “reminder”.
2. Write how you would notice that it is solved.
3. Choose one of your requirements, and answer the six questions from [lesson 3](3-what-it-does.md) for it.
4. Write three examples with “Given, when, then”. One of them must say what does *not* happen.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. People find out too late that a task of theirs is due.
2. In the next three months, at least half as many tasks as now are finished after their date.
3. “Each user gets one e-mail a day with the open tasks that are due the next day.” *Needed:* yes, by people who do not open TaskFlow daily. *Clear:* not quite, because the time zone is missing. *Testable:* yes. *Single:* yes. *Possible:* if we have a service for e-mail. *Findable:* it needs an id and a priority.
4. Given a task is due tomorrow, when it is 8 in the morning, then the user gets one e-mail. Given no task is due tomorrow, then there is **no** e-mail. Given two tasks are due tomorrow, then both are in **one** e-mail.
</details>

## Find the doubt { #doubt }

What is unclear in each sentence? Write one question that would remove the doubt.

1. “The report should load quickly.”
2. “Old tasks are deleted automatically.”
3. “Users can export their data.”
4. “The administrator is informed about problems.”

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. Within how many seconds, and with how many rows?
2. How old? Also open ones? Can they be brought back?
3. Which data, and in which format? Only their own, or also what a team shares?
4. Which problems, how, and how soon? What if there are 500 of them in an hour?
</details>

## Cut the story { #cut }

“As the owner of a shop, I want customers to order online, so that I sell more.” This is far too large. Cut it into five slices. After each slice, somebody must be able to try something. Which one would you build first, and why?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. A customer sees the articles with their prices.
2. A customer sends an order for one article and pays when it is delivered. The owner gets an e-mail.
3. A customer puts several articles into a basket.
4. A customer pays online.
5. A customer sees where the order is.

Slices 1 and 2 together already make a tiny shop. Paying online is risky, so somebody should try out early how it works, even if it is built later.
</details>
