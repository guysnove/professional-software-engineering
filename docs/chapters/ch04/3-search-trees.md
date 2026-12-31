---
chapter: 4
lesson: 3
needs:
  - "4.1 recursion"
  - "3.4 nodes that know other nodes"
---

# Search trees

A sorted array is easy to search, but inserting moves many items. A linked list is easy to change, but you must walk through it. Can we have both: quick to search and quick to change? Yes, if each node gets *two* links in place of one.

## Trees

::: rule Tree
A **tree** is made of nodes. One node is at the top, the **root**. Every other node has exactly one parent. A node without children is a **leaf**.
:::

In computer science, trees grow downwards. You know many: folders on a disk, the parts of a web page, the menu of an app, the people in a company.

{{fig 04-tree | A tree with three levels. The root is 50. Its children are 30 and 70. The children of 30 are 20 and 40, and the children of 70 are 60 and 80. | A tree with seven nodes and three levels. The root is 50, and the bottom row holds the four leaves.}}

## One rule makes it searchable

::: rule Binary search tree
In a **binary search tree**, each node has at most two children. Everything on its left is smaller, and everything on its right is larger.
:::

Look at the drawing again. All numbers left of 50 are smaller than 50, also those further down.

To find 60, start at 50. 60 is larger, so go right. The whole left half is out of the question, and you have not looked at it. At 70, go left. There is 60. Three comparisons for seven numbers.

In the same way, adding a number means following one path down to a free place. Nothing else moves.

{{sim bst}}

{{code 04/Tree/Program.cs 22-44}}

## Reading a tree in order

Visit the left side first, then the node, then the right side. Because of the rule, the numbers come out sorted. Recursion makes it four lines:

{{code 04/Tree/Program.cs 48-54}}

This is the *in-order* way. There are others. If you visit the node *before* its children, you can print a list of folders. If you visit it *after* them, you can add up sizes, because you need the children’s answers first.

## The weak point

How many steps does a search need? As many as the tree has levels. In a well-filled tree, each level doubles the number of nodes. So 20 levels are enough for about a million.

But look what happens when the numbers arrive **already sorted**:

{{output tree}}

Seven numbers, seven levels. Each number went to the right of the one before. The tree is a linked list now, and searching is O(n) again. We measured it with 10,000 numbers: looking up all of them took about 1 millisecond in a tree from mixed numbers, and about 84 milliseconds in a tree from sorted ones.

::: why
Is sorted input rare? Not at all. Ids, dates and lists of names often come in order. So a simple tree fails with very ordinary data.
:::

The repair is a tree that rearranges a few nodes whenever one side gets too deep: a **balanced tree**. This is hard to write, and you do not have to. .NET’s `SortedSet<T>` and `SortedDictionary<TKey, TValue>` are balanced trees. Their searches stay quick, whatever the order of the input is.

::: example Which tasks are due in the next seven days?
A dictionary cannot answer this, because it has no order. A `SortedSet` can. It walks down to the first date, and then it reads only the tasks up to the last date.

With 200,000 tasks and 1,000 such questions, we measured about 454 milliseconds for checking each task and about 41 for the tree.
:::

Databases use the same idea. Their indexes are often **B-trees**: each node holds hundreds of keys, so that three or four levels are enough for millions of rows. More in Chapter 14.

::: mistakes
- **Writing your own tree for real work.** Use the ones in .NET, which stay balanced.
- **Testing a tree only with mixed numbers.** Test it with sorted ones too.
- **Taking a tree for exact keys.** If you do not need an order, a `Dictionary` is usually quicker.
:::

## Quick check

{{ask ch4-3}}

## Explain it yourself

{{tell ch4-3}}
