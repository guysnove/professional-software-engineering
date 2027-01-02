---
chapter: 18
lesson: 0
---

# 18. Integration and End-to-End Testing

The rules for a new task have tests. The form has tests. The API has tests. All are green. Now a simple question: does a task arrive in the database in the same way, whether it comes through the form or through the API? Nobody had ever asked. The answer was no.
{ .lead }

Small tests check the parts. But many mistakes do not sit in the parts. They sit between them. In this chapter, you let the real app run in a test, with a real database, and at the end with a real browser. And you learn to deal with tests that are red only now and then.

## What you will be able to do

- Say which mistakes only a large test can find
- Start the real app inside a test, and replace only what is outside
- Check the answer and also what is stored
- Give each test its own data, so that the order does not matter
- Test an important journey with a browser
- Find the cause if a test is red only sometimes

## What you need

Chapter 17 about small tests, and the chapters about the container (13) and the API (15).

{{lessons}}
