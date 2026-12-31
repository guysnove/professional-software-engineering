---
chapter: 4
lesson: 0
---

# 4. Advanced Data Structures and Algorithms

A team plans a release in a task program. Deploy waits for Test. Test waits for Build. Weeks later, somebody adds one more rule: Build waits for Deploy. Each rule looks sensible. But now nothing can ever start, and the program says nothing.
{ .lead }

The mistake is only visible when you look at the whole picture. That picture is called a graph, and finding circles in it is a classic problem. At the end of this chapter, TaskFlow refuses the third rule and shows the circle that it would have made.

## What you will be able to do

- Write methods that call themselves, and know when not to
- Explain how a search tree and a heap are arranged, and what each is good at
- Draw a problem as a graph, and find the shortest way through it
- Find circles, and find an order in which everything can be done
- Search quickly in sorted data, and choose the right way to sort
- Name the four common plans behind many algorithms

## What you need

You should know the structures from Chapter 3, above all the stack, the queue and the dictionary. This chapter builds on all three.

{{lessons}}
