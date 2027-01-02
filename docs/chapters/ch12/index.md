---
chapter: 12
lesson: 0
---

# 12. Layered and Clean Architecture

Who should hear about a completed task? This is a rule of TaskFlow, and it has nothing to do with databases. Still, the class with this rule holds the whole database in its hands. If we ever change the database, we must change the rule too. Something is pointing in the wrong direction.
{ .lead }

This chapter sorts a program into layers and turns this one arrow around. First with a small library that lends books, and then with TaskFlow, which is divided into four projects. When we do it, the compiler finds 33 places in which we had mixed things up.

## What you will be able to do

- Say what each of the four layers does, and what it does not do
- Turn an arrow around with an interface
- Explain port, adapter, use case and domain model
- Divide a .NET solution into projects, so that the compiler guards the borders
- Write down an important decision in one page
- Say when all this is too much

## What you need

Chapter 11 (modules, and who may use whom) and lesson 8.6 (details fit what you need).

{{lessons}}
