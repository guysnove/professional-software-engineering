---
chapter: 2
lesson: 1
needs:
  - "1.4 how to divide a project into parts"
---

# Four ways to think

BrightCart sends an offer to its customers. Ana gets it twice, and Ben gets it three times. Ana registered once on the website, as `ana@example.com`. Later, a colleague added her again from a phone call, as `Ana@Example.com` with a space at the end. A person sees at once that this is the same Ana. A computer that compares letter by letter does not.

This chapter is about the distance between those two: what a person sees at a glance, and the exact steps that a computer needs.

## What computational thinking means

::: rule Computational thinking
**Computational thinking** means describing a problem and its solution so exactly that a computer, or a person who follows the rules without guessing, could carry it out.
:::

Jeannette Wing made the term popular with a short article in 2006. It does not mean “thinking like a computer”, and it is not the same as programming. A checklist that pilots go through before a flight is a good example, and it needs no computer at all.

A computer is a very strict reader. It does what you wrote, not what you meant.

## The four techniques

| Technique | What you do | In daily life |
|---|---|---|
| **Decomposition** | Divide the problem into smaller parts | Plan a party: guests, food, music |
| **Pattern recognition** | Notice that you have solved something similar | “This recipe is like the soup from last week” |
| **Abstraction** | Keep what matters for the question, and leave out the rest | A map shows roads and leaves out the trees |
| **Algorithm design** | Write the exact steps | The steps for building a shelf |

You will not always use them in this order, and you often go back and forth.

::: example Which task should I do next?
Think of a feature for TaskFlow: it suggests the next task.

**Decomposition.** Find the open tasks. Compare them. Show the user why one was chosen.

**Pattern recognition.** This is “choose the best one by a rule”, like finding the cheapest flight.

**Abstraction.** For this question, a task is three things: its date, its priority, and whether it is done. Its notes do not matter here.

**Algorithm design.** Take the open task with the earliest date. If two have the same date, take the one with the higher priority. Tasks without a date come last.
:::

Look at the last step again. It says what happens when two dates are equal, and when there is no date. That is the difference between an algorithm and a vague idea.

{{sim four}}

::: why
Why leave things out on purpose? Because each detail that you keep is one more thing that can confuse you and the program. An e-mail address, a name and a phone number together make the question “is this the same customer?” hard. A tidy e-mail address alone makes it easy. But what you leave out is a decision. If it does matter after all, the answer will be wrong.
:::

::: mistakes
- **Starting with the code.** Then you solve the problem that is easy to type, and perhaps not the one that you have.
- **Leaving out something that matters.** “A task is a date” is a good abstraction for a calendar. For “what next?” it forgets the finished tasks.
- **Forcing an old pattern on a new problem.** Similar is not the same. Check where the new problem is different.
:::

## Quick check

{{ask ch2-1}}

## Explain it yourself

{{tell ch2-1}}

## Sources

- Jeannette M. Wing, “Computational Thinking”, *Communications of the ACM*, volume 49, number 3, March 2006.
