---
chapter: 3
lesson: 8
needs:
  - "3.7 a hash table finds a key without searching"
---

# Sets, and how to choose

A program reads a million order numbers and must skip those that it has seen before. With a list, each new number would be compared with all earlier ones. You do not need any value here, only one answer: “have I seen this?”. A dictionary without values is exactly right, and it has a name.

## Sets

::: rule Set
A **set** holds each item at most once, and it answers quickly whether an item is in it. In .NET, `HashSet<T>` is a hash table with keys only.
:::

{{code 03/Sets/Program.cs 1-14}}

{{output sets}}

- **Line 1** gives the set a rule for “equal”: `OrdinalIgnoreCase` ignores capitals.
- **Line 3:** `Add` gives back `false` if the item was there already. So one call checks and remembers. Line 14 uses this to find repeats.
- **Line 6:** `IsSubsetOf` asks whether *all* items of one set are in the other. You will need it in the next lesson.

Sets can also be combined: what is in both (`IntersectWith`), what is in either (`UnionWith`), and what is only in the first (`ExceptWith`).

## Which one should I take?

{{sim choose}}

| Structure | Quick at | Use it for |
|---|---|---|
| `T[]` (array) | By index | A fixed number of items |
| `List<T>` | By index, adding at the end | The usual choice for things in order |
| `LinkedList<T>` | Changes at a node that you hold | Rare cases, such as a cache with an order |
| `Stack<T>` | The newest item | Undo, going back, brackets |
| `Queue<T>` | The oldest item | Waiting jobs |
| `Dictionary<TKey, TValue>` | By key | “What belongs to this id?” |
| `HashSet<T>` | “Is it in here?” | Finding repeats, permissions, tags |
| `SortedDictionary`, `SortedSet` | Keeping things sorted while they change | The smallest, the largest, a range |

Start with the simplest one that fits the question. For 20 items, nearly every choice is quick enough, so take the one that is easiest to read.

## What do you give to others?

There is one more choice. If a class returns its own list, any caller can change it.

::: example Who emptied the index?
A search class keeps a list of results for each word. The method `Search` returns this list. A caller calls `Clear()` on its result, to tidy up.

From now on, nobody finds this word any more. The mistake shows up in another place, much later.

The repair: return a **copy**, or a type that promises only reading.
:::

| Type | What a caller can do |
|---|---|
| `IEnumerable<T>` | Go through the items |
| `IReadOnlyList<T>` | Also ask for `Count` and read by index |
| `List<T>` | Everything, also change it |

`IReadOnlyList<T>` is a clear message, but not a lock. A caller can turn it back into a `List<T>`. If the data must be safe, give a copy.

::: why
A copy costs time, O(n) for n items. Is it worth it? Usually yes, because the lists that you return are often short, and the mistake that it prevents is very hard to find. If a measurement shows that copying is too slow, there are types in .NET that cannot be changed at all, such as `ImmutableList<T>` and `FrozenDictionary<TKey, TValue>`.
:::

::: mistakes
- **`list.Contains(x)` in a loop over many items.** Use a `HashSet<T>`.
- **A dictionary for 10 items “because it is faster”.** You will not notice the difference, but the reader has more to understand.
- **Sharing one `Dictionary` between several requests of a web app and changing it.** The usual collections are not made for that. Chapter 16 shows the ones that are.
:::

## Quick check

{{ask ch3-8}}

## Explain it yourself

{{tell ch3-8}}
