---
chapter: 4
lesson: 5
needs:
  - "3.6 queues"
  - "3.7 dictionaries"
---

# Graphs: things and connections

Which way is the shortest to the station? Who is a friend of a friend? What must be done before we can deploy? These questions look very different. But all three are about *things* and *connections* between them, and one picture fits all three.

## Nodes and edges

::: rule Graph
A **graph** is a set of things, the **nodes**, and connections between them, the **edges**. An edge can have a direction, drawn as an arrow.
:::

{{fig 04-release | Five boxes with arrows. Design points to Build. Build points to Test and to Docs. Test and Docs both point to Deploy. | The plan of a release. An arrow means “must be done before”.}}

A tree is a special graph. In a general graph, there is no root, a node may be reached in several ways, and there can be circles.

::: example What are the nodes, and what are the edges?
| Question | Nodes | Edges |
|---|---|---|
| May this user see this document? | Users, groups, documents | “is a member of”, “is shared with” |
| Which services fail if this one fails? | Services | “calls” |
| How do I get to the station? | Crossings | Streets |
| Friends of friends? | People | “is a friend of” (no direction) |
:::

When you see that a problem is a graph, half of the work is done, because others have already found good algorithms for graphs.

## A graph in C&#35;

For each node, keep a list of the nodes that its arrows lead to. This is a dictionary of lists, two structures from Chapter 3:

{{code 04/Path/Program.cs 1-8}}

## The shortest way

How do you find a way from Design to Deploy with the fewest arrows? Look at all nodes that are one step away. Then at those that are two steps away, and so on, like a ring of water around a stone. This is **breadth-first search**. A queue keeps the order: what was found first is visited first.

{{sim explore}}

{{code 04/Path/Program.cs 13-31}}

The dictionary `cameFrom` does two jobs. It remembers from where a node was reached, so that you can walk back at the end. And it tells you which nodes you have seen. In line 28, `TryAdd` gives back `false` for a known node.

{{output path}}

The second line shows that arrows have a direction. There is a way from Design to Deploy, but not back.

::: why
Why is the first way that it finds a shortest one? Because the nodes are visited in the order of their distance. When the search arrives at the goal after three steps, it has already visited everything that is one or two steps away. The goal was not there.
:::

If the streets have different lengths, the fewest streets are not always the quickest way. Then you use a priority queue in place of the queue, and the nearest crossing comes next. This is **Dijkstra’s algorithm**, and you may know its results from route planners.

::: mistakes
- **Forgetting which nodes were seen.** In a graph with a circle, the search would never end.
- **Drawing the arrows without a meaning.** Write down what an arrow says: “must be done before”, or “waits for”. These two point in opposite directions.
- **Using a large table with a row and a column for each node.** Most graphs have few edges, so nearly all cells would be empty.
:::

## Quick check

{{ask ch4-5}}

## Explain it yourself

{{tell ch4-5}}
