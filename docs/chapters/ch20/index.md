---
chapter: 20
lesson: 0
---

# 20. Secure Software Engineering

All our tests so far have described friendly people. They fill in forms, click buttons, and make mistakes now and then. But somebody else is out there, too. He does not use the form. He sends whatever he likes to each address that he finds, and he needs to succeed only once.
{ .lead }

Security is no feature that you add at the end, and no job for a secret department. It arises, or gets lost, in the lines that you write every day. In this chapter, you learn to look at your own program with the eyes of somebody who wants to get in, and then to close the doors.

## What you will be able to do

- Ask four questions that show where a program is in danger
- Keep input from turning into commands
- Check for each request whether *this* person may do *this*
- Treat passwords and other secrets properly
- Notice if the code of others has a known hole
- Write a log that helps you, and not the attacker

## What you need

Chapters 25, 27 and 29 of the C# book (accounts, safety, publishing), and Chapter 18 about tests with the real app.

Everything here is for **your own** programs. Trying to get into the computers of others is a crime, even if you only want to look.

{{lessons}}
