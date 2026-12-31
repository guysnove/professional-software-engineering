---
chapter: 7
lesson: 0
---

# 7. Writing Clean, Maintainable Code

A colleague wrote a method that prints a summary of your tasks for the day. It works, and everybody likes it. Your job is tiny: show tasks that are due within three days, not two. You open the file. One method, 73 lines, and variables called `l`, `l2`, `s`, `od`, `ds`, `n` and `b`. Where is the 2?
{ .lead }

A change of ten minutes becomes an afternoon of careful reading. Nothing is broken, and still something is wrong. This chapter is about code that the next person can understand and change without fear. The next person is often you.

## What you will be able to do

- Choose names that say what something is for
- Cut a long method into small ones, each with one job
- See which repetition is harmful and which is not
- Keep rules, texts and the clock apart
- Recognize common signs of trouble in code
- Clean up a messy method without changing what it does
- Let tools take care of the style, and know when enough is enough

## What you need

You should be able to read C# with lists, `foreach` and LINQ. Chapter 5 showed hidden loops, and some of them come back here.

{{lessons}}
