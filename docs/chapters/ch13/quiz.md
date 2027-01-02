---
chapter: 13
---

# Quiz and summary for chapter 13

## What to remember

- Look for **hidden helpers**: `new`, `DateTime.Now`, files, global variables.
- **Dependency injection:** helpers come from outside, mostly through the constructor.
- A **container** reads constructors and puts objects together.
- **Transient**, **scoped**, **singleton**: new each time, one for each request, one for all.
- A singleton must not hold something scoped. That would be a **captive**.
- A singleton must not remember anything about one user.
- Many helpers in a constructor are a sign of **several jobs**.
- Check the services **at the start**, in production too.

## Quiz

{{quiz}}

## What comes next

Most of our services are scoped because of one thing: the database. What happens if two people change the same data in the same moment, or if the computer stops in the middle of a change? Chapter 14 looks at data and transactions.
