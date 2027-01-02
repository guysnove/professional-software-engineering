---
chapter: 27
---

# Practice for chapter 27

Four small parts of a system that grows, and three questions.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise remember-it}}

{{exercise whose-turn}}

{{exercise how-many-copies}}

{{exercise full-fridge}}

## May it be old? { #old }

For how long may a note be valid? (a) The list of countries in a form. (b) The number of free rooms in a hotel. (c) Whether a user is an administrator. (d) Yesterday’s weather. (e) The price on the product page, and the price at the checkout.

<details class="answer" markdown="1">
<summary>Show our answers</summary>

- (a) A day or longer.
- (b) Some seconds for looking. When somebody books, ask the original.
- (c) Best not at all, or very short. If somebody is removed, it should hold at once.
- (d) Forever. It does not change any more. But watch out for the name: “yesterday” is another day tomorrow. Use the date.
- (e) On the product page, a few minutes. At the checkout, always the original. And if the two differ, say so, and do not charge it silently.
</details>

## Look for the memory { #memory }

Your program is supposed to run with two copies from tomorrow on. Which of these is a problem? (a) `static int visitors`. (b) A setting from `appsettings.json`. (c) Uploaded pictures in the folder `uploads`. (d) A job that sends invoices at midnight. (e) A `Dictionary` with the names of the countries.

<details class="answer" markdown="1">
<summary>Show the answer</summary>

(a), (c) and (d). Each copy counts for itself. The picture is only with one of them, so it is missing with every second click. And each customer gets two invoices. (b) and (e) are the same in both copies, and nobody changes them.
</details>

## The famous evening { #famous }

Your small page is going to be on television tonight, at 8:15 p.m. One server, a slow page with many questions to the database. You have six hours. What do you do, and in which order?

<details class="answer" markdown="1">
<summary>Show a possible plan</summary>

1. Measure: how many does it manage now? (20 minutes)
2. Make the one page that everybody will open the same for everybody, without a sign-in, and remember it for 60 seconds. One asks, the others wait. This alone often brings a factor of 100.
3. Rent a larger server, if the processor is the narrow place.
4. Measure again, with far more than you expect.
5. Prepare a very simple page for the case that it does not hold: “So many of you! Please come back in an hour.”
6. Change nothing more after 6 p.m.

Not on the list: a second copy. You have never tried it out, and tonight is a bad moment for it.
</details>
