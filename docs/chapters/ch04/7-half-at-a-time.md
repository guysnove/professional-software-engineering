---
chapter: 4
lesson: 7
needs:
  - "3.2 linear search looks at one place after the other"
---

# Half at a time

You look for “Miller” in a printed phone book with 1,000 pages. You do not start at page 1. You open it in the middle, see “Kane”, and forget the whole left half. After ten such steps, one page is left. This is one of the most useful ideas in this book.

## Binary search

::: rule Binary search
**Binary search** finds a value in *sorted* data. It looks at the middle and throws away the half in which the value cannot be. It repeats this until the value is found or nothing is left.
:::

{{sim halves}}

{{code 04/Halves/Program.cs 12-22}}

`low` and `high` mark the part that is still possible. When `low` passes `high`, nothing is left, and the value is not there.

## How many steps?

Each step cuts the rest in half. So double the data costs just **one** more step.

| Items | Linear search, at most | Binary search, at most |
|---|---|---|
| 10 | 10 | 4 |
| 1,000 | 1,000 | 10 |
| 1,000,000 | 1,000,000 | 20 |
| 1,000,000,000 | 1,000,000,000 | 30 |

We say that binary search is **O(log n)**, spoken “log n”. The logarithm answers the question: how often can I cut n in half?

We measured 1,000 searches in a million sorted numbers, in one run: 336 milliseconds for the linear search and 0.65 for the binary search.

## A mistake that waited nine years

Look at line 17. Why is it not simply `(low + high) / 2`?

{{output halves}}

The last two lines show it. If `low` and `high` are very large, their sum is larger than the largest `int`. The number becomes negative, and the search looks at a place that does not exist.

In 2006, Joshua Bloch described exactly this mistake. It was in the binary search of Java, which he had written himself, and it had been there for about nine years. It only shows with arrays of about a billion items, and in the early years hardly any program had such arrays.

::: why
This is a good story about tests. The program had been used by a very large number of people and worked. A test says that the program is right *for the cases that were tried*. Ask yourself which sizes nobody has tried yet.
:::

## When is it worth it?

| You have | Use |
|---|---|
| Few items, or one single search | Linear search |
| Sorted data and many searches | Binary search |
| Exact keys and many searches | A dictionary |
| Questions about a range: “from 3 to 9 May” | Binary search or a sorted tree |

::: example Do not sort for one search
A list of 10,000 names is not sorted, and you need one name, once. Sorting takes many more steps than looking at 10,000 names. The linear search wins.

If the next 5,000 users also want one name each, sort once or build a dictionary.
:::

In .NET, use `Array.BinarySearch` and `List<T>.BinarySearch`.

::: mistakes
- **Using it on data that is not sorted.** It gives wrong answers, and no error.
- **Writing `low = mid`.** Then the last two items can keep the loop going forever. Write `mid + 1`.
- **Testing only values that are there.** Test the first, the last, one between two others, and an empty array.
:::

## Quick check

{{ask ch4-7}}

## Explain it yourself

{{tell ch4-7}}
