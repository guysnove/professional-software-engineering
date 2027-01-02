---
chapter: 16
lesson: 0
---

# 16. Robust Error Handling and Asynchronous Programming

Ana marks a task as done. The little wheel turns. One second, two, three, four. Then it says “Done”. No error, no red line, nothing in the log. What did TaskFlow do for four seconds? It waited for a mail server that was down, for an e-mail that Ana had not even asked for.
{ .lead }

Programs spend most of their time waiting: for the disk, the database, and other computers. And sometimes, what they wait for does not come. In this chapter, you learn what to do when something goes wrong, and how to wait without standing in the way.

## What you will be able to do

- Distinguish expected mistakes, faults that pass, and bugs
- Catch exceptions where it makes sense, and only there
- Wait with `await` without blocking anybody
- Stop work that nobody needs any more
- Set time limits that really end the work
- Protect a value that many change at once
- Move slow work into the background, so that it is not lost silently

## What you need

Exceptions and a first `await` (Chapters 15 and 22 of the C# book), the decorator that tries again (10.6), and Chapter 14, about two requests at once.

{{lessons}}
