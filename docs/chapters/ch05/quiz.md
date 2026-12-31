---
chapter: 5
---

# Quiz and summary for chapter 5

## What to remember

- First ask whether speed matters here. Small and rare work may be slow.
- Count **steps**, because seconds depend on the computer.
- **Big O** keeps the part that grows fastest and leaves out constant factors.
- If n doubles: O(n) doubles, O(n²) becomes four times as much, O(log n) grows by about one step.
- Loops one after the other are **added**. Loops inside each other are **multiplied**.
- Some lines hide a loop: `Contains`, `Insert`, `text +=`, `ToList`, a question to a database.
- Memory has a Big O too, and often you can buy time with it.
- Name the **case**: best, average or worst.
- Warm up, use a Release build, repeat, and try several sizes.
- **Predict, then measure.** Neither one replaces the other.

## Quiz

{{quiz}}

## What comes next

The first part of the book is done: you can think about problems, data and speed. Chapter 6 starts the second part with a question that comes before any code: what should the program do at all?
