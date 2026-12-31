---
chapter: 2
lesson: 4
needs:
  - "2.3 the definition of “the same customer”, and the key"
  - "C# 8 a loop inside another loop"
---

# Pseudocode and tracing by hand

You know what the program should do. It is tempting to open the editor now. But a mistake in a plan costs a minute to repair, and the same mistake in finished code can cost a day. So first write the plan in a form that you can still change with a pencil.

## Pseudocode

::: rule Pseudocode
**Pseudocode** is an algorithm written for people. It uses plain words and a few shapes from programming, such as *if* and *for each*. No compiler reads it, so the small details of a language do not matter.
:::

Here is “compare everybody with everybody”. An arrow such as `pairs ← empty list` means: give this name this value.

```text
FIND PAIRS (customers)
  pairs ← empty list
  for i from 0 to the last position
      for j from i + 1 to the last position
          if customers[i] and customers[j] are the SAME CUSTOMER
              add this pair to pairs
  give back pairs

SAME CUSTOMER (a, b)
  give back: the key of a is not empty, and it is equal to the key of b
```

Look at `i + 1`. This tiny part does two jobs. A customer is never compared with the same customer, and no pair is compared twice.

{{sim grid}}

For `n` customers, the algorithm makes `n × (n − 1) ÷ 2` comparisons. For 6 customers, that is 6 × 5 ÷ 2 = 15. Keep this formula in mind for lesson 6.

::: why
Where does the formula come from? Each of the `n` customers could be compared with `n − 1` others. That gives `n × (n − 1)`. But then each pair is counted twice, once as “Ana and Ben” and once as “Ben and Ana”. So divide by 2.
:::

## The same thing as a flowchart

{{fig 02-flow | A flowchart. Start with no pairs and i = 0. Question: is i in the list? If no, give the pairs. If yes, set j to i + 1. Question: is j in the list? If no, add 1 to i and go back to the first question. If yes, ask whether it is the same customer. If yes, add the pair. In both cases add 1 to j and go back to the second question. | Boxes are actions, and diamonds are questions. Every diamond needs a way out for “yes” and one for “no”.}}

A flowchart is good for showing the shape of the logic, also to people who do not program. For a larger algorithm it soon gets crowded, and pseudocode is easier to keep up to date.

## Trace it by hand

::: rule Trace table
A **trace table** shows what an algorithm does, step by step. Each row is one step, and the columns hold the values of the variables.
:::

::: example Four customers, traced on paper
The customers are 1 Ana, 2 Ben, 3 ANA and 4 Chloe. The positions `i` and `j` start at 0.

| i | j | Compared | Same? | pairs |
|---|---|---|---|---|
| 0 | 1 | Ana, Ben | no | |
| 0 | 2 | Ana, ANA | **yes** | 1 and 3 |
| 0 | 3 | Ana, Chloe | no | 1 and 3 |
| 1 | 2 | Ben, ANA | no | 1 and 3 |
| 1 | 3 | Ben, Chloe | no | 1 and 3 |
| 2 | 3 | ANA, Chloe | no | 1 and 3 |

When `i` is 3, there is no position left for `j`, so the inner loop does nothing.
:::

That took a minute or two. Now you know what the code should do at each step. If the program does something else, you will see where it leaves the path.

## From pseudocode to C&#35;

Most lines have a direct partner in C#:

| Pseudocode | C# |
|---|---|
| `x ← 0` | `int x = 0;` |
| for i from 0 to the last position | `for (int i = 0; i < list.Count; i++)` |
| for each customer | `foreach (var c in customers)` |
| if a equals b | `if (a == b)` |
| give back x | `return x;` |

Be careful with the second line. The last position is `Count - 1`, so the condition is `i < list.Count`. With `<=`, the loop goes one step too far.

::: mistakes
- **Pseudocode that is really code.** If you worry about semicolons, you are not thinking about the logic.
- **Pseudocode that is too vague.** “Handle duplicates” is not a step. How?
- **Tracing what you meant instead of what is written.** Read each line as if somebody else had written it.
:::

## Quick check

{{ask ch2-4}}

::: own
Take a pencil and trace the algorithm for the customers 1, 2, 3 and 5 from lesson 3. How many comparisons do you need, and which pairs do you find? The answer is in the [practice](practice.md#trace).
:::

## Explain it yourself

{{tell ch2-4}}
