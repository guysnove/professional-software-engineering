---
chapter: 14
lesson: 0
---

# 14. Data Architecture and Transactions

Two people click at the same moment. Both requests run through correct, tested code. Both check the rules before they save. And afterwards, there is something in the database that the rules forbid. Nobody has made a mistake, and still it is wrong.
{ .lead }

Programs are replaced, and data stays for decades. So this chapter is about keeping data right: when it is changed in one place and forgotten in another, when the power fails in the middle of a change, and when two people are faster than one check. At the end, we find exactly such a gap in TaskFlow, and close it.

## What you will be able to do

- Divide data into tables, so that each fact stands in one place
- Let the database guard the rules that must always hold
- Explain what an index is, and read whether a query uses it
- Use a transaction: all or nothing
- Recognize what can go wrong when two people change something at the same time, and choose a protection
- Change a table while people are using it

## What you need

The chapters on SQL and Entity Framework in the C# book (22 and 23). Searching by halves comes from Chapter 4.

{{lessons}}
