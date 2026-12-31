---
chapter: 9
lesson: 0
---

# 9. Refactoring and Technical Debt

Most companies have a piece of code that works, that the business needs, and that nobody wants to touch. Ours calculates the price of a parcel. Each time somebody changed it, something else broke. So people stopped changing it, and built new rules around it. Now it is even harder to understand.
{ .lead }

This fear is sensible, because it comes from experience. The answer is not courage. The answer is a net that tells you within seconds whether you have changed anything, and steps so small that you can check each one. This chapter takes the feared method apart, and not one of its 11,520 tested answers changes.

## What you will be able to do

- Say what is refactoring, and what is not
- Build a net for old code that has no tests
- Use the most important moves: extract, simplify, turn code into data, change an interface step by step
- Notice when a harmless clean-up would change the result
- Decide which technical debt to pay, and which to accept
- Refactor the largest class of TaskFlow

## What you need

Chapter 7 showed how to clean up one method, and Chapter 8 what a good design looks like. This chapter connects the two for larger code.

{{lessons}}
