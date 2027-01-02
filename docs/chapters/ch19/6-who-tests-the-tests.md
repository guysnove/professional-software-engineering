---
chapter: 19
lesson: 6
needs:
  - "17.9 coverage"
  - "17.5 tests that lie"
---

# Who tests the tests?

How do you find out whether the night watchman is awake? You can look at his time sheet: present every night, 100 percent. Or you send somebody at three in the morning who climbs over the fence. If nobody shouts, you know more than from all time sheets.

## Mistakes on purpose

We take the garage from lesson 2, and build six copies with **one** small mistake each. Then the tests run against each copy:

{{code 19/Mutants/Program.cs 1-14}}

{{output mutants}}

The first two tests run **every line**. Coverage: 100 percent. And still, three of six mistakes get through. The five tests at the edges notice all six.

::: rule Mutation testing
Make small mistakes in the code **on purpose**, one after the other. If the tests are red: good, they are awake. If they stay green, the mistake has **survived**, and you have found a gap.
:::

A changed copy is called a *mutant*. For .NET, there is a tool called Stryker.NET, which builds hundreds of them by itself.

{{sim watchman}}

## What a survivor tells you

| Survivor | Meaning | What to do |
|---|---|---|
| `<=` became `<`, and all are green | The edge is not tested | Write the test |
| A whole condition can be removed | Nobody tests the other case | Write the test |
| `i * 1` became `i / 1` | The program does the same as before | Nothing. No test can notice it |

The third kind is called *equivalent*. So 100 percent is not a goal here, either.

## What does it cost?

Time. For each mutant, all small tests have to run. With tests of one second, this is no problem. With tests of a minute, it is hopeless. Once more, a reason for small tests. And you do not do it for everything, but for the files with the important rules.

::: example By hand
You do not need a tool for it. In Chapters 16, 17 and 18, we removed a line, looked whether the test turned red, and put it back. This is the same thing, done once. Make it a habit for each new test: break it, look, repair it. It takes 20 seconds.
:::

::: why
Why are such tiny mistakes interesting? Nobody writes `<` on purpose in place of `<=`. But this is what real mistakes often look like: one off, and a condition the wrong way around. And there is a simple thought behind it: whoever does not notice the small ones will not notice the big ones either.
:::

::: mistakes
- **Two mistakes at once.** One can hide the other.
- **Forgetting to put it back.** Work on a copy, or look at the difference before you save.
- **Chasing each survivor.** First ask whether a user could ever notice it.
:::

## Quick check

{{ask ch19-6}}

## Explain it yourself

{{tell ch19-6}}
