---
chapter: 24
lesson: 3
needs:
  - "24.2 steps one after the other"
  - "18.1 small and large tests"
---

# From quick to slow

At the airport, somebody checks your ticket first. This takes three seconds. Then comes the scanner, then the passport. If you have mixed up the day, you find out at the first counter, and not after an hour in line. Nobody would put the ticket at the end.

## In which order?

Five checks. Each takes some time, and each finds something now and then. In which order do you have them run?

{{code 24/Order/Program.cs 2-25}}

{{output order24}}

The same checks, the same computer. But you find out about your mistake after one and a half minutes instead of eight. This is the difference between “I am still thinking about it” and “I have begun something else already”.

::: rule Quick ones first
Put what is **quick** and finds something **often** in front. The first red one stops the rest.
:::

{{sim sortchecks}}

## Not everything each time

| When | What |
|---|---|
| Each push | Formatting, building, small and large tests |
| Before it goes to `main` | In addition, the journeys in a real browser |
| After each delivery | A few quick questions: is it alive? |
| Each night, or at the press of a button | What takes long: measuring the speed, mistakes on purpose (19.6) |

## A gate, or only a note?

Some checks stop the build. Others only report something. Both are all right, but you must **know** which is which. In Chapter 20, we found a check that everybody believed was a gate, and it had never stopped anything.

So break something on purpose once: a space too many, a failing test, a broken link. Does it really turn red?

::: example Ten minutes
A rough rule: if the answer comes within ten minutes, people wait for it. If it takes half an hour, they begin something new, forget the change, and come back tomorrow. So when it gets slower, this is a mistake like any other one, and somebody should take care of it. For TaskFlow, all the tests together take less than half a minute. This is not by accident (18.5).
:::

::: why
Can the checks not simply run at the same time? They can, in several jobs. Then the answer comes as quickly as the slowest one. It costs more computing time, because each job begins with an empty computer and has to fetch and build everything again. For a small project, one after the other is usually good enough. Measure it before you rebuild it.
:::

::: mistakes
- **The slowest check first**, because it was written first.
- **“Just start it again, then it will be green.”** You know this from Chapter 18.
- **Switching off a check because it is in the way.** Either it is useful, and then repair it. Or not, and then delete it.
:::

## Quick check

{{ask ch24-3}}

## Explain it yourself

{{tell ch24-3}}
