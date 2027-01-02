---
chapter: 26
lesson: 0
---

# 26. Performance Engineering

Somebody writes: “TaskFlow is slow.” On your computer, each page appears at once. So you open the code and look for something that could be faster. You find a loop, and rewrite it cleverly. It took a whole day. Then you ask whether it is better now. “No.”
{ .lead }

The most important tool of this chapter is not a trick, but a stopwatch. First you find out **how** slow it is, for whom, and where the time goes. Only then do you touch anything. Most of the code in a program is fast enough, and it is hard to guess which part is not.

## What you will be able to do

- Turn “fast” into something that can be checked
- Explain why the average hides the annoyed users
- Measure in such a way that you can trust the numbers
- Recognize the most common reason for slow pages with a database
- Look into a running program, and see where the time goes
- Change one thing at a time, and prove that it helped

## What you need

Growth from Chapter 5, indexes from Chapter 14, and the list of tasks.

{{lessons}}
