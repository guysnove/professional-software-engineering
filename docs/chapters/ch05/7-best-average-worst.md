---
chapter: 5
lesson: 7
needs:
  - "5.3 Big O"
  - "3.3 how a list grows"
  - "3.10 an attacker looks for the worst case"
---

# Lucky, usual and unlucky

You look for your keys. If they are in the first pocket, you are done at once. If they are in the last one, you search all of them. If they are at home, you also search all of them, and find nothing. The method was the same each time. The *input* made the difference.

## Three cases

{{code 05/Cases/Program.cs 8-13}}

{{output cases}}

::: rule Best, average and worst case
The **best case** is the luckiest input, the **worst case** is the unluckiest, and the **average case** is what you get over many typical inputs.
:::

In a list of 1,000 numbers, the search needs 1 look at best and 1,000 at worst. On average it needs about half of the list. Half of n is still O(n).

For insertion sort, the difference is much larger. On sorted data it moves nothing, so it is O(n). On data in the opposite order, it moves 499,500 times: O(n²).

{{sim lucky}}

## Which one do you name?

| Situation | Look at |
|---|---|
| A normal day in your program | The average case, and say so |
| You promise something: “at most 2 seconds” | The worst case |
| Strangers choose the input | The worst case, because somebody may look for it |
| You want to impress somebody | The best case, but it helps nobody |

::: example The same table, two answers
A dictionary finds a key in O(1) on average. If all keys collide, it needs O(n). For the ids of your own tasks, the first answer is the useful one. For names that arrive from outside, remember the attack from Chapter 3.
:::

## Usually cheap, sometimes expensive

`list.Add(x)` is special. Most calls take one step. When the array is full, one call copies everything. Is that O(1) or O(n)?

Add up the copies for n items when the room doubles: 4 + 8 + 16 + … up to n. This sum stays below 2n. So all n calls together need fewer than 3n steps, about three for each.

::: rule Amortized
A cost is **amortized** when rare expensive calls are spread over the many cheap ones before them. `Add` is amortized O(1).
:::

This is stronger than “on average”. It needs no luck. It is true for each series of `Add` calls.

::: why
Does the single expensive call matter? For a report, no. For something that must answer each time within a thousandth of a second, such as the control of a machine, yes. Then you make the room large enough at the start.
:::

::: mistakes
- **Testing only with sorted data.** You may be measuring the best case.
- **Saying “it is O(1)” about a dictionary without “on average”.**
- **Calling the average the worst case.** Name the case, and nobody misunderstands you.
:::

## Quick check

{{ask ch5-7}}

## Explain it yourself

{{tell ch5-7}}
