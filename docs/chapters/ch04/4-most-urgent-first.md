---
chapter: 4
lesson: 4
needs:
  - "4.3 trees with parents and children"
  - "3.6 a queue takes the oldest item first"
---

# The most urgent first

In the emergency room of a hospital, people are not treated in the order in which they arrive. The most urgent patient goes first. A normal queue cannot do this. You could keep a sorted list, but then each new patient moves many others. There is a structure that does less work, because it promises less.

## Priority queue and heap

::: rule Priority queue
A **priority queue** gives you the item with the best priority first, whatever the order of arrival was.
:::

Inside, there is usually a **heap**. It is a tree with two rules:

1. No node is larger than its children. So the smallest value is at the root.
2. The levels are filled from left to right, without gaps.

A heap is *not* sorted. It only knows for sure which value is the smallest. For our question, that is enough.

{{sim heap}}

## Adding and taking

**Add:** put the new value in the next free place at the bottom. As long as it is smaller than its parent, swap the two.

**Take the smallest:** take the value at the root. Move the *last* value to the root. As long as it is larger than one of its children, swap it with the **smaller** child.

Both follow one path. A heap with a million values has only 20 levels, so 20 swaps at most.

::: example Why the smaller child?
The root is 7, and its children are 3 and 5. We swap 7 with 3. Now 3 is on top of 7 and 5. That is right.

If we had swapped 7 with 5, then 5 would be on top of 3. That breaks the first rule.
:::

## A tree without links

Because there are no gaps, a heap fits into a simple array. The children of the item at index `i` are at `2i + 1` and `2i + 2`. Its parent is at `(i - 1) / 2`.

{{code 04/Heap/Program.cs 16-42}}

{{code 04/Heap/Program.cs 1-6}}

{{output heap}}

## In .NET

`PriorityQueue<TElement, TPriority>` is ready to use. The *smallest* priority comes out first. Here the priority has two parts, a number and a date. The date decides when the numbers are equal.

{{code 04/Urgent/Program.cs 1-8}}

{{output urgent}}

::: why
What if two items have exactly the same priority? .NET does not promise which one comes first. If “first come, first served” matters, add a third part to the priority: a number that goes up with each item.
:::

Heaps also help with another common question: “What are the ten largest of a million values?” You do not need to sort them all. Keep a heap with the ten best so far. You will try this in the practice.

::: mistakes
- **Reading a heap from left to right and expecting a sorted list.** Only the root is certain.
- **Thinking that a large number is urgent.** In .NET, the smallest priority comes first.
- **Sorting the whole list again after each new item.** That is what a heap saves you.
:::

## Quick check

{{ask ch4-4}}

## Explain it yourself

{{tell ch4-4}}
