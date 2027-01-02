---
chapter: 13
lesson: 0
---

# 13. Dependency Injection and Service Design

Each time somebody opens a page of TaskFlow, dozens of objects are created, and each one gets its helpers from somewhere. Nobody writes `new` for that. A machine does it, by rules that we have written down. If one of these rules is wrong, nothing crashes. Ben just sees Ana’s shopping basket.
{ .lead }

You will build this machine yourself, in about fifteen lines. Then you will see it go wrong in two ways that have happened in real systems, and learn how TaskFlow refuses to start before this can happen to its users.

## What you will be able to do

- See which helpers a class needs, also the hidden ones
- Explain what a container does, and how it knows what to create
- Choose how long an object lives: transient, scoped or singleton
- Recognize the two most dangerous mistakes with shared objects
- Notice when a class has too many helpers
- Test a whole web application with a clock that jumps two days ahead

## What you need

Lesson 8.6 (hand it in) and Chapter 12 (one place puts all together).

{{lessons}}
