---
chapter: 3
---

# Practice for chapter 3

Write your code in the box and select “Check my answer”. The page runs your program with several tests and shows you what works and what does not yet.
{ .lead }

Your work is saved in this browser.

## Five programs { #programs }

{{exercise insert-shift}}

{{exercise balanced}}

{{exercise first-repeat}}

{{exercise counting}}

{{exercise back}}

## Choose and give a reason { #choose }

Which structure would you take? Write one sentence with your reason for each.

1. A chat program shows the last 50 messages in order.
2. A library asks: “Who has borrowed the book with this number?”
3. A game stores the moves, so that a player can take them back.
4. A door system checks whether a card number is blocked.
5. A support team answers questions in the order in which they arrive.

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. A `Queue<T>`: add the new message at the back, and take the oldest out when there are more than 50. A `List<T>` is fine too, because 50 items are few.
2. A `Dictionary` with the book number as the key and the person as the value.
3. A `Stack<T>`, because the newest move is taken back first.
4. A `HashSet<T>` of blocked numbers. The only question is “is it in here?”.
5. A `Queue<T>`: first come, first served.
</details>

## What is wrong here? { #wrong }

A developer writes this method. It gives the right answer, but for 200,000 numbers it is very slow. Why? What would you change?

```csharp
static List<int> WithoutRepeats(List<int> numbers)
{
    var result = new List<int>();
    foreach (int n in numbers)
        if (!result.Contains(n)) result.Add(n);
    return result;
}
```

<details class="answer" markdown="1">
<summary>Show the answer</summary>

`result.Contains(n)` looks through the whole result for each number. If all numbers are different, that makes about 200,000 × 200,000 ÷ 2 = 20 billion comparisons.

A set answers the question at once:

```csharp
var seen = new HashSet<int>();
var result = new List<int>();
foreach (int n in numbers)
    if (seen.Add(n)) result.Add(n);
return result;
```

The list keeps the order, and the set does the checking. For this common task, LINQ has `numbers.Distinct().ToList()`.
</details>

## A cache that forgets { #cache }

Think about this one with a pencil. A cache has room for 3 pages. When it is full, it throws out the page that has not been used for the longest time. The pages are used in this order: A, B, C, A, D, B. Which pages are in the cache at the end? Which two structures would you combine, and what does each one do?

<details class="answer" markdown="1">
<summary>Show the answer</summary>

| Used | In the cache, last used first |
|---|---|
| A | A |
| B | B, A |
| C | C, B, A |
| A | A, C, B |
| D | D, A, C (B is thrown out) |
| B | B, D, A (C is thrown out) |

A `Dictionary` finds the node of a page at once. A `LinkedList` keeps the order. When a page is used, its node moves to the front, and when room is needed, the last node goes.
</details>
