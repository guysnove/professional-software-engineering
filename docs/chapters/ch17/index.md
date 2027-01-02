---
chapter: 17
lesson: 0
---

# 17. Unit Testing and Testable Code

TaskFlow has 157 tests, and all of them are green. So which of its rules do they really check? Until today, nobody knew. A small tool gave the answer in half a minute. While we were filling the gaps, one of the new tests turned red, and it was right: TaskFlow had a mistake that no user had reported yet.
{ .lead }

You have written and read many tests in this book already. In this chapter, you learn what makes a *good* one: small, quick, honest, and with a name that explains what is wrong. And you will see why some code is easy to test and some is torture.

## What you will be able to do

- Write small tests that check one rule
- Choose the few cases that really tell you something
- Recognize tests that lie
- Change code so that it can be tested
- Choose the right stand-in: stub, fake, spy
- Find rules that no test ever runs

## What you need

`[Fact]` and `[Theory]` from Chapter 26 of the C# book, and dependency injection from Chapter 13.

{{lessons}}
