---
chapter: 2
lesson: 8
needs:
  - "2.7 edge cases, such as an empty list"
  - "C# 9 sorting a list with `OrderBy`"
---

# What does “best” mean?

It is nine in the morning, and four jobs are waiting. In which order should you do them? You can put them in 24 different orders, and people have strong feelings about it. “Start with the quick ones!” “No, start with the urgent ones!” Who is right?

## The jobs

| Job | Hours of work | Due in |
|---|---|---|
| Write report | 4 | 8 hours |
| Fix login bug | 2 | 3 hours |
| Reply to client | 1 | 6 hours |
| Prepare demo | 3 | 7 hours |

One person does all of them, one after the other, and all of them can start now. For this question, a job is only a name, a number of hours, and a deadline. Everything else is left out.

Before you go on, add up the hours. Then find your own order.

{{sim order}}

Did you notice? There are 10 hours of work, and the last deadline is in 8 hours. No order can make everything on time. That is an honest answer, and a useful one: something must be dropped, moved or given to somebody else.

## Three rules

{{code 02/Schedule/Program.cs 1-24}}

`Plan` does not decide anything. It only puts the jobs one after the other. The decision about the order is made in lines 9 to 11. So a new rule needs only one new line.

{{output schedule}}

For these four jobs, “shortest first” and “earliest deadline first” are equally good: one job is late, by 2 hours. So how do they differ?

::: example Find the smallest case in which they differ
Take only two jobs: a long, urgent one (3 hours, due in 3) and a short one without hurry (1 hour, due in 10).

**Shortest first** does the short job first. The urgent one is done after 4 hours, 1 hour too late.

**Earliest deadline first** does the urgent job first. It is done after 3 hours, just in time. The short job is done after 4 hours. Nothing is late.

Choose “Only two jobs” in the experiment above to see it.
:::

A small example that shows a difference is called a **counterexample**. It teaches you more than ten examples in which both give the same result.

## Best for what?

| Goal | A good rule | Its weakness |
|---|---|---|
| Finish jobs as early as possible *on average* | Shortest first | A long, urgent job can wait too long |
| Keep the *worst* delay as small as possible | Earliest deadline first | More jobs may be a little late |

Both facts are proven for our situation: one worker, one job at a time, and all jobs ready at the start. J. R. Jackson showed the second one in 1955.

Try “One big job and three small ones” in the experiment. Earliest deadline first keeps the worst delay small, but every job is late. Another order has only one late job, and that one is very late. Which plan is better? That depends on what you want. **Name the goal first, and then compare.**

::: why
Why does “earliest deadline first” keep the worst delay small? Imagine two jobs next to each other, and the later deadline comes first. Swap them. The job with the later deadline now ends when the other one ended before, but it has more time until its deadline. So the worse of the two delays does not grow. Go on swapping, and you end with the jobs sorted by deadline. No swap made the worst delay larger.
:::

## Greedy rules

::: rule Greedy algorithm
A **greedy algorithm** takes what looks best at each step, and it never goes back to change a choice.
:::

Both rules are greedy. Greedy algorithms are short and fast, and sometimes they are proven to be best. Sometimes they are not.

::: example Greedy fails with coins
A country has coins worth 1, 3 and 4. You must pay 6 with as few coins as possible.

A greedy rule takes the largest coin that fits: 4, then 1, then 1. That makes **three** coins.

But 3 + 3 needs only **two**.
:::

So a greedy rule needs a reason: a proof, or a test against a slow program that tries every possibility.

## The case nobody thought of

`WorstLateness` looks for the largest delay in a plan:

{{code 02/Schedule/Program.cs 26-28}}

The first version of this method had no check for an empty plan. A test with an empty list crashed with the message “Sequence contains no elements”. The largest value of nothing does not exist, so `Max` throws an exception. For a user without any jobs, the page would have crashed.

::: mistakes
- **Arguing about the best rule without a goal.** Two people can both be right, for two different goals.
- **Trusting a greedy rule because it sounds good.** Look for a counterexample first.
- **Forgetting the empty list** in every place that uses `Max`, `Min`, `Average` or `First`.
:::

## Quick check

{{ask ch2-8}}

## Explain it yourself

{{tell ch2-8}}

## Sources

- J. R. Jackson, “Scheduling a Production Line to Minimize Maximum Tardiness”, Research Report 43, University of California, Los Angeles, 1955.
