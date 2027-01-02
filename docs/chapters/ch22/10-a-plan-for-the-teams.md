---
chapter: 22
lesson: 10
needs:
  - "22.5 nothing before what it needs"
  - "22.7 a forecast"
  - "6.10 requirements with an id"
---

# TaskFlow: a plan for the teams

Since Chapter 6, the requirements for the teams have been lying in a drawer. Maya wants to put people into a team, give them tasks, and see who works on what. In this lesson, we make a plan for it. In the folder `docs/planning`, there are now four small files. No tool, no account, no fee: a list, and some text.

## The list

{{code taskflow-ch22/docs/planning/backlog.csv 1-9}}

Each story names the requirement from which it comes, and **what it needs**. And T8 is there on purpose: the chat was wished for, and we say aloud that it is *not* coming.

Look at the beginning. T1 brings nothing to Maya. It is a spike: two days, in which we try out how a team fits into the database. If we are wrong there, everything after it is wrong, too. The most uncertain part comes first (22.5).

## The plan, and the question “when?”

| Step | Goal | Stories |
|---|---|---|
| 1 | Two people can be in one team | T1, T2 |
| 2 | What belongs to a team stays in the team, and can be given to somebody | T3, T4 |
| 3 | Everybody notices it, and the lead sees everything | T5, T6, T7 |

Each step has a goal in **one sentence**. If there is no time at the end, the goal tells you what may be left out.

And when will it be finished? We have never measured how many points we finish. So we have to guess, and say so:

```text
> dotnet run tools/forecast.cs 8 10 13
7 stories, 31 points. Not in this plan: Chat in the team
50 of 100 futures need at most 3 steps
85 of 100 futures need at most 4 steps
95 of 100 futures need at most 4 steps
```

The small program from lesson 7 now lives in `tools/forecast.cs`. And before it calculates, it checks the order. If somebody moves T4 in front of T3, it says: “T4 comes too early: it needs T3.” A plan that a program can read can also be checked by a program.

::: rule Say what your number rests on
“31 points. We **guess** that we finish 8 to 13 in each step. Then it is probably 3 steps, and very probably 4. After the first one, we will know.”
:::

{{sim ready}}

## Who may see it?

Until the end of step 2, teams are **switched off** for everybody except us. The unfinished code is on `main` nevertheless, behind a switch in the settings (21.2). Imagine that we deliver after step 1 by mistake: people create teams, and the rule that protects their tasks does not exist yet.

::: example Joe is in the story
Most stories tell what somebody *can* do. T3 is about somebody who can**not**: “Joe is not a member. He opens the address of a team task and gets 404, exactly as for a task that does not exist. He searches for a word in its title, and finds nothing.” These lines come from Chapter 20. Whoever asks “what could somebody do with it who means harm?” while planning does not have to repair it later.
:::

::: why
Do we build the teams now? Not in this book. In the following chapters, we look at what happens **after** the programming: writing it down, delivering, running, watching. For this, TaskFlow is large enough. But the plan is real. If you want to practice, take it. T1 is waiting for you, with all the tests and tools that you know. The book has shown you all the pieces that you need.
:::

::: mistakes
- **Buying a tool first.** A table is enough to begin with.
- **A plan for a year, day by day.** After three weeks, nobody looks at it any more.
- **Hiding the guess.** If it says “3 steps” without the word *guess*, somebody will print it.
:::

## Quick check

{{ask ch22-10}}

## Explain it yourself

{{tell ch22-10}}
