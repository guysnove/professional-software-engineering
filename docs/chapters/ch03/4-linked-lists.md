---
chapter: 3
lesson: 4
needs:
  - "3.1 references, and why neighbors are read quickly"
  - "3.3 what is slow in a list"
---

# Linked lists

Imagine a treasure hunt. Each note says where to find the next note. The notes can be anywhere in the city. To add a new first note, you need only one more piece of paper. But to find note number seven, you must visit the six before it. A linked list works in the same way.

## Nodes and links

::: rule Linked list
In a **linked list**, each item lives in a small object of its own, a **node**. A node holds a value and a reference to the next node. The list knows the first node.
:::

{{sim walk}}

{{code 03/Chain/Program.cs 11-47}}

- **Line 23** adds at the front. The new node points to the old first one. Nothing moves, so it is O(1).
- **Lines 25 to 39** remove a value. First they *walk* to it, which is O(n). Then one reference jumps over the node.
- **Line 32** is for a special case: the first node has nobody before it. Mistakes in linked lists often hide here, so test the first, the middle and the last node.

{{code 03/Chain/Program.cs 1-9}}

{{output chain}}

## Surprise: the same number of steps, but slower

Adding up 5 million numbers means visiting each one once, in both structures. So the time should be similar. This is what we measured, in one run on one computer:

| | List | Linked list |
|---|---|---|
| Add up 5,000,000 numbers | about 13 milliseconds | about 70 milliseconds |

::: why
Both visit every number once. But the numbers in the list are neighbors, and the processor fetches many of them together. The nodes of a linked list are separate objects, and the processor often has to wait for the next one. O(n) tells you how the work *grows*. It does not tell you how long one step takes.
:::

A node also needs more memory. .NET’s `LinkedList<int>` needs about 48 bytes for each number on a 64-bit computer. In a `List<int>`, a number needs 4 bytes, plus the free room.

## When is it useful?

.NET has a ready-made `LinkedList<T>`. Its nodes know the next *and* the previous node. If you already hold a node, you can remove it or insert beside it in O(1).

::: example Remember the pages that were used last
A cache has room for 1,000 pages. When it is full, it should throw out the page that nobody has used for the longest time.

A dictionary finds the node of a page at once. A linked list keeps the order: a page that is used moves to the front, and the last one is thrown out. Both steps are O(1).
:::

Cases like this exist, but they are not common. For everyday work, a `List<T>` is usually the better choice, also when you sometimes insert in the middle.

::: mistakes
- **Choosing a linked list because “inserting is O(1)”.** That is true only when you already have the node. Finding it is O(n).
- **Reading by position in a loop.** Each reading starts to walk from the beginning again.
- **Forgetting the last node.** Its “next” is `null`.
:::

## Quick check

{{ask ch3-4}}

## Explain it yourself

{{tell ch3-4}}
