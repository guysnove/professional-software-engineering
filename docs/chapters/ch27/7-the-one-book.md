---
chapter: 27
lesson: 7
needs:
  - "27.2 a common database"
  - "14.6 two at once"
---

# The one book

A library opens a second counter, then a third one. The lines get shorter. But all three librarians enter each loan into the same book. There is one pen. From the fourth counter on, nobody gets served more quickly. They are all waiting for the book.

## The last narrow place

Copies of the program are easy to add. The database is the one thing that all of them share. So in the end, it is usually **the** narrowest place. What can you do? In this order, because each step is more work than the one before:

1. **Ask less.** An index, one question and not fifty, only the columns that you need (Chapters 14 and 26). Nothing else brings so much for so little.
2. **A larger computer** for the database.
3. **Remember** (this chapter).
4. **Copies for reading** (*replicas*). All changes go to one. The others copy them, and answer questions.
5. **Divide it** (*partitioning* or *sharding*): customers from A to M here, from N to Z there.

::: rule Reading can be shared, writing is difficult
As many as you like can **read** from copies. But each change has to get to the one place that knows the truth.
:::

{{sim readers27}}

## Copies lag behind

A copy for reading gets the changes a little **later**, usually by parts of a second. What happens then?

> Ana adds a task (to the original), and lands on the list (read from a copy). The task is not there. She adds it again.

She is right! For her, it looks lost. So whoever has just changed something should read from the **original** for a moment. Others may see it a second later.

## Dividing is a one-way street

If you split the data, almost everything gets harder: questions over all customers, sums, rules that concern two halves. And one day, N to Z is full, too. Large companies do it because they have to. Most programs never get there.

::: example And SQLite?
TaskFlow has a file as its database. For reading, it is very quick, and several can do it at once. But only **one** can write at a time, and the file has to be on the **same** computer. Two copies of TaskFlow on two computers are not possible with it. For one computer with a few thousand people, it is an excellent choice. For more, we would change to a database server. Chapter 12 has prepared it: only one project would have to change.
:::

::: why
Why is writing so difficult? Because two people can change the same thing at the same moment, and somebody has to decide who was first (Chapter 14). On one computer, this is a lock. Between two computers, it is a conversation over a network that may break down in the middle. This is what the next chapter is about.
:::

::: mistakes
- **Dividing the data before there is an index.**
- **Checking a copy for reading whether a seat is still free.**
- **A hundred copies of the program, each of which opens 100 connections.** The database dies from the connections alone.
:::

## Quick check

{{ask ch27-7}}

## Explain it yourself

{{tell ch27-7}}
