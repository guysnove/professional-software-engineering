---
chapter: 11
---

# Practice for chapter 11

Keep the rules inside, and let small programs look at the design of large ones.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise wallet}}

{{exercise hidden-scores}}

{{exercise forbidden-arrows}}

{{exercise affected-modules}}

## What does it hide? { #hides }

For each module, say which decision it hides. One of them hides nothing.

1. A class `Translations` with the method `Text(key, language)`
2. A folder `Interfaces` with all interfaces of the program
3. A class `Holidays` with the method `IsHoliday(date, country)`
4. A class `Cart` with a public list of items and a public total

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. Where the translated texts come from: a file, a table, or another service.
2. Nothing. The files only look alike. Put each interface next to those who use it.
3. How holidays are known: calculated, from a list, or asked through the web.
4. Hardly anything either. Everybody can change the list and the total, and they can contradict each other. It is a module only when the list is private and the total is calculated.
</details>

## Replay a change { #replay }

A program for a library has the modules `Pages`, `Loans`, `Books`, `Database` and `Mail`. `Pages` uses `Loans` and `Books`. `Loans` uses `Books`, `Database` and `Mail`. `Books` uses `Database`. Replay two changes: (a) reminders shall be sent as text messages, (b) the titles on the pages shall be larger. Which modules should change?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

(a) Only `Mail`, if its door says “send a message to this person”. If its door says `SendHtmlMail(subject, html)`, then `Loans` must change too: the door has told the secret. A better name would be `Messages`.

(b) Only `Pages`. Nobody uses `Pages`, so nothing else can be affected.
</details>

## Too early, or just in time? { #early }

1. A shop has one payment method. A developer writes an interface, a factory and a settings page for payment methods.
2. A program stores dates of birth as text, “to keep it simple for now”. In two years, there will be 100,000 of them.
3. A tool for three colleagues gets a login, because it shows salaries.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. Too early. One class with a small, clear door is enough. If the tests need a fake, an interface is fine, but not a factory and a settings page.
2. Here, “simple for now” is wrong. Stored data lives long, and changing 100,000 texts such as “3.4.90” is painful. Choose the right type today.
3. Just in time. Who may see what cannot wait, no matter how small the tool is.
</details>
