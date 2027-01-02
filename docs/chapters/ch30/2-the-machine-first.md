---
chapter: 30
lesson: 2
needs:
  - "24.2 a recipe for a machine"
  - "30.1 claims and evidence"
---

# The machine first

Before the plane takes off, a computer checks hundreds of values. Then the pilot walks around the plane once, with a flashlight, and looks at it. Nobody would ask her to measure the pressure in 200 pipes by hand. And nobody would let the computer decide whether this thunderstorm over there is a problem.

## Two halves

| A machine can do it | Only people can do it |
|---|---|
| Does it build without a warning? | Is this what the users need? |
| Do the tests pass? | Do we test the **right** things? |
| Are there known holes in the packages? | Who could want to harm us, and how? |
| Does each link lead somewhere? | Does a new person understand the text? |
| Does it come back after a broken version? | Which risk do we accept? |

::: rule Do not waste people on what a machine can do
Everything that can be checked by a command belongs in a script. Then people have time for the questions that have no command.
:::

{{sim halves30}}

## One line for each claim

For TaskFlow, this is `tools/review.sh`. It is short, because almost everything that it calls exists already. On the left, there is the claim, and on the right, the command that gives the evidence:

{{code taskflow-ch30/tools/review.sh 30-43}}

And `claim` is this small function. It runs the command, and writes “ok” or “NOT OK”, and next to it the last line that the command has said:

{{code taskflow-ch30/tools/review.sh 5-9}}

Two minutes later, this is the result:

```text
ok       builds without a warning           0 Warning(s)
ok       has one style                      nothing to change
ok       does what the tests say            Failed: 0, Passed: 272
ok       works in a real browser            Failed: 0, Passed: 1
ok       the rules are tested               75.2 % of 440 lines of the business logic ran.
ok       what is built has a test           45 of 52 requirements have a test. The others are not built yet
ok       the documents lead somewhere       35 documents, 68 links, 0 broken
ok       no known holes                     5 of 5 projects have no package with a known hole today
ok       can be delivered                   1.1.0 is healthy
ok       answers after the delivery         5 of 5 are right
ok       a new user gets through            5 of 5 are right
ok       a bad version takes itself back    1.1.0 is back, and healthy
ok       a backup can be made               Saved: …/taskflow-20270102-180621
ok       and brought back                   destroyed, and 1 account(s) brought back
```

::: example Read the right side
Most people only look at the left side: everything “ok”, wonderful. Look at the right one. 75.2 percent of the lines, and our floor is 75. So we are 0.2 percent away from red. This is no reason not to release. But somebody has added code without tests in the last chapters. (It was us.) The word “ok” would never have told you this.
:::

::: why
Why does the script exist, if the automatic build checks almost the same? Because it answers another question. The build asks after each change: “May this go in?” The review asks before a release: “What can we say about **this** version?” It puts everything on one page, including things that take too long for each change, such as destroying and bringing back the data. One page that somebody can print out, sign, and look at again in a year.
:::

::: mistakes
- **People who look for missing commas.** That is a job for the formatter.
- **A script that prints 4,000 lines.** Nobody reads them. One line for each claim.
- **Believing that “all green” means “good”.** It means: these 14 things are not broken.
:::

## Quick check

{{ask ch30-2}}

## Explain it yourself

{{tell ch30-2}}
