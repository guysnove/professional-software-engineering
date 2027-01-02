---
chapter: 4
lesson: 6
needs:
  - "4.5 graphs, and breadth-first search"
---

# Circles, and a good order

You want to get dressed. Socks come before shoes, and the shirt comes before the jacket. There are several good orders, but shoes before socks is not one of them. For four pieces of clothing, you find an order without thinking. For 400 tasks with 900 arrows, you need a method.

## An order for everything

::: rule Topological order
A **topological order** lists all nodes of a graph so that every arrow points forward. Each thing comes after the things that it waits for.
:::

The method is close to common sense:

1. For each task, count how many things it still waits for.
2. Take a task that waits for nothing. Put it into the order.
3. The tasks after it now wait for one thing less. Go back to step 2.

{{sim order4}}

{{code 04/Plan/Program.cs 10-29}}

## What if there is a circle?

Now add the bad rule from the start of the chapter: Deploy before Build.

{{code 04/Plan/Program.cs 1-8}}

{{output plan}}

Build waits for Deploy, Deploy waits for Test, and Test waits for Build. None of them ever waits for nothing. So the method runs out of ready tasks while some are left over. Line 28 notices it: the order holds fewer tasks than the graph.

::: rule Circle
A **circle** (or *cycle*) is a way that leads back to its start. A graph with arrows has a topological order exactly when it has no circle.
:::

::: example Where you meet this
- **Building programs:** a project that others need must be compiled first.
- **Spreadsheets:** if A1 needs B1, then B1 is calculated first. If B1 also needs A1, the program warns you about a circular reference.
- **Installing packages:** what a package needs must be there before the package itself.
:::

## Which circle?

“There is a circle somewhere” is a poor message for a user with 400 tasks. A second method follows one way as deep as it goes: **depth-first search**. It marks the nodes of the way that it is on. If an arrow leads to a marked node, the circle is found, and the marks say exactly which nodes are in it.

There is a trap here. In our release plan, two ways lead to Deploy: over Test and over Docs. Coming to Deploy a second time is *not* a circle. So the marks must be taken off when the search goes back. Only a node on the *current* way counts.

::: why
Why are there several right orders? Test and Docs do not wait for each other, so either may come first. If people read the order, decide which one goes first, for example the one that is due earlier. With a priority queue in place of the queue, this is a small change.
:::

::: mistakes
- **“I have been here before, so it is a circle.”** Two ways to the same node are fine.
- **Showing only “error”.** Name the circle: Deploy, Build, Test, Deploy.
- **Checking for circles when the work starts.** Check when somebody *adds* an arrow. Then you can still ask what they meant.
:::

## Quick check

{{ask ch4-6}}

## Explain it yourself

{{tell ch4-6}}
