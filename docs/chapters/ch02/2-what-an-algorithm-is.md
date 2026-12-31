---
chapter: 2
lesson: 2
needs:
  - "2.1 algorithm design is one of the four techniques"
  - "C# 8 how loops repeat steps"
---

# What an algorithm is

“Add salt to taste. Bake until golden.” A cook can work with that, because a cook has experience. Give the same recipe to a machine, and it stops at the first line. How much salt is “to taste”?

Requirements for software often look like this recipe: “Remove duplicate customers”, “give a discount on large orders”. Somebody must turn them into something exact. If you do not ask, you will decide it yourself without noticing. That is one way in which a shop ends up with two different shipping rules.

## Five properties

::: rule Algorithm
An **algorithm** is a list of exact steps that turns an input into an output, and that comes to an end.
:::

| Property | The question | For the duplicate customers |
|---|---|---|
| **Input** | What does it start with, and what is allowed? | A list of customers. It may be empty, and an address may be missing. |
| **Output** | What does it give back? | The pairs of customers who are the same |
| **Exact** | Is each step clear, without guessing? | “Compare the addresses without outer spaces, ignoring capitals” |
| **Finite** | Does it always come to an end? | Yes. The list has an end, and each customer is handled once. |
| **Correct** | Is the output right for *every* allowed input? | That is what the tests should help us to believe. |

“It comes to an end” may sound too simple to mention. In lesson 10, you will see a music player that froze on one day of the year because a loop did not.

{{sim exact}}

## Three building blocks

You can build the algorithms of this chapter from three simple shapes.

{{fig 02-blocks | Three small drawings. Sequence: step 1, step 2, step 3, one below the other. Selection: a question with a way for yes and a way for no. Iteration: a question “more?” with a loop through one item and back. | One after the other, one or the other, and again and again.}}

- **Sequence:** do one step after the other. The order can matter a lot, as you will see in lesson 9.
- **Selection:** if something is true, do this. Otherwise, do that.
- **Iteration:** repeat something for each item, or as long as something is true.

In C#, these are statements below each other, `if` with `else`, and loops such as `for`, `foreach` and `while`.

::: example From a recipe to an algorithm
**Recipe:** “Give good customers a nice discount.”

**Questions:** Who is a good customer? How much is nice? What happens with an order of 0?

**Algorithm:** If the customer is a VIP, the discount is 10% of the subtotal. Otherwise it is 0. Round it to cents. If the subtotal is below 0, stop with an error.
:::

::: why
Why must an algorithm say what input is allowed? Because “correct” only makes sense for a given input. A method that finds the largest number in a list cannot give a right answer for an empty list, since there is no largest number. So either it says “the list must not be empty”, or it says what happens in that case.
:::

::: mistakes
- **Words such as “big”, “soon”, “similar” or “obvious” in a step.** Each one hides a decision. Find out who can make it.
- **Testing two examples and saying “correct”.** They show that it works for these two.
- **Forgetting the output.** “Find duplicates” could give pairs, groups, or only a number. These are three different algorithms.
:::

## Quick check

{{ask ch2-2}}

::: own
Write down, in exact steps, how you decide whether to take an umbrella. Then give the steps to somebody else, and let them follow the steps without any questions. Where do they get stuck?
:::

## Explain it yourself

{{tell ch2-2}}
