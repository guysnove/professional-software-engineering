---
chapter: 15
lesson: 0
---

# 15. API Design and Integration

A program in another city asks TaskFlow for the tasks of its user. Nobody at TaskFlow knows this program. It was written by somebody we will never meet, it runs at night, and nobody watches it. If we rename one field tomorrow, it breaks, and we will not even hear about it.
{ .lead }

A page is used by people, who understand and forgive. An interface for programs, an API, is used by something that takes each word literally. In this chapter, you learn to make promises that you can keep: clear addresses, honest errors, lists that do not grow without end, and requests that may be sent twice.

## What you will be able to do

- Design addresses and choose the right method and status code
- Keep secrets and accidents out of your answers
- Give each error the same shape
- Hand out long lists page by page, without losing anything
- Make a request safe to repeat
- Change an API without breaking the programs of others
- Ask the API of somebody else, and be polite about it

## What you need

Chapter 26 of the C# book (a first JSON API), and Chapter 14 (one unit, and two requests at once).

{{lessons}}
