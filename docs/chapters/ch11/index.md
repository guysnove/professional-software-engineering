---
chapter: 11
lesson: 0
---

# 11. Software Design Fundamentals

You want to change how something is stored. In one program, you open one file. In another one, you open five, and you hope that you have not forgotten the sixth. Both programs do exactly the same. The difference is where the knowledge lives, and somebody decided that, or nobody did.
{ .lead }

In Chapters 7 and 8, we looked at methods and classes. Now we step back and look at larger parts, called modules. In 1972, David Parnas asked how a program should be divided into them. We repeat his experiment with real code and count what must change. Then we let TaskFlow measure itself, and it finds two mistakes of ours.

## What you will be able to do

- Divide a program into parts that can be changed alone
- Explain module, abstraction, encapsulation, cohesion and coupling in simple words
- Find out which decision a module should hide
- Let a test guard the borders between modules
- Notice when you are building for a future that may never come

## What you need

Chapter 8 (interfaces and coupling) and Chapter 9 (small, safe steps). The words *graph* and *circle* come from Chapter 4.

{{lessons}}
