---
chapter: 3
lesson: 2
needs:
  - "3.1 memory is a row of cells, and the computer can jump"
---

# Arrays

A cinema has numbered seats. Your ticket says row 5, seat 12, and you go straight there. Nobody asks every person “are you seat 12?”. An array works like a row of numbered seats, and that makes it the simplest and one of the most useful structures.

## Side by side

::: rule Array
An **array** is a fixed number of places for items of the same type, side by side in memory. The places are numbered from 0. The number of a place is its **index**.
:::

Because all places have the same size, the computer can *calculate* where an item is:

> address of item `i` = start of the array + `i` × size of one item

If an array of `int` starts at the address 2000, item 3 is at 2000 + 3 × 4 = 2012. That is one small calculation and one jump, for item 3 as well as for item 9,000,000. Reading by index is O(1).

Try the three operations below, and count the steps.

{{sim slots}}

## Searching is something else

“What is at index 3?” is easy. “Where is the number 91?” is not. The array does not know. You have to look at one place after the other. This is a **linear search**, and it is O(n). If the value is not there, you look at *all* places.

If the array is **sorted**, you can do much better. You look in the middle, and then you know in which half to go on, as when you look up a word in a paper dictionary. Chapter 4 shows this *binary search*.

## Making room

To insert a name in the middle of a full row, the names after it must move one place to the right. You start at the end, or you would write over a name that you still need.

::: example Insert Cat into a sorted row
There are six places: `Ana, Ben, Dan, Eva, Fay`, and one is free.

Cat belongs at index 2. Move Fay, then Eva, then Dan. That is three moves. Then write Cat.

If a new name belongs at index 0, all five names must move.
:::

So inserting in the middle or at the front is O(n). Writing into a free place at the end is O(1).

## In C&#35;

```csharp
int[] scores = new int[5];      // five places, all 0
scores[0] = 72;                 // write
int first = scores[0];          // read
int[] ages = [31, 28, 45];      // three places with values
Console.WriteLine(ages.Length); // 3
```

Two things are not possible. `ages[3]` stops the program with an `IndexOutOfRangeException`, because the last index is 2. And there is no `ages.Add(...)`, because the size of an array never changes.

::: why
Why can an array not simply get longer? The cells after it may already belong to something else. The program would write over other data. If you need more room, you must take a new, larger place and copy everything there. The next lesson shows a structure that does this for you.
:::

Use an array when you know the size: the seven days of a week, the squares of a chessboard, the pixels of a picture. Arrays also work inside many other structures in this chapter.

::: mistakes
- **Starting to count at 1.** The first index is 0, and the last one is `Length - 1`.
- **Believing that quick reading means quick searching.** These are two operations.
- **Moving items from the front when you insert.** Then one value is copied over all the others. Start at the end.
:::

## Quick check

{{ask ch3-2}}

You can write the insert yourself in the [practice](practice.md#programs).

## Explain it yourself

{{tell ch3-2}}
