---
chapter: 17
lesson: 11
needs:
  - "17.4 the case that must fail"
  - "7.4 say it once"
---

# Case study: one line, twice

In February 2014, Apple asked the owners of iPhones, and a few days later those of Macs, to install an update quickly. For about a year and a half, their devices had not properly checked whom they were talking to. Whoever was in the same café network could have pretended to be their bank. The cause was a single line, and it was a correct line. It only stood there twice.

## The same mistake in C#

The original is written in C. Here is the idea, in a small program of our own:

{{code 17/GotoFail/Program.cs 1-17}}

{{output gotofail}}

`goto fail` means: jump to the place called `fail`. The first one belongs to the `if`. The second one is indented in the same way, but it does **not** belong to the `if`. It is carried out each time. So the real check is never reached. And `error` is still 0, which means: no mistake, all is well.

The bank is accepted. The impostor, too.

{{sim impostor}}

## Would a test have found it?

Mike Bland, who had worked on testing at Google, looked into this question. His answer is yes, and he showed how. But it has to be the right one:

| Test | With the mistake |
|---|---|
| The right signature is accepted | Green |
| A **wrong** signature is refused | **Red** |

The first test is the one that you think of at once. The second one is the one that matters.

::: rule Test that it says no
A check that says yes to everything passes every test with good input. So for each check, test also that it **refuses** what is wrong.
:::

He found something else: the same steps stood in the same file **six times**. With a single place, it would have been easier to write a test, and hard to overlook a doubled line.

## What else would have helped?

- **Braces.** With `if (…) { goto fail; }`, a second line is either inside or obviously outside.
- **A tool that formats the code.** It would have moved the second line to the left. Then you see it (7.9).
- **A warning for lines that can never be reached.** C# gives one: for our program, it says “Unreachable code detected”. With “keep warnings at zero”, it would not have been built.
- **A second pair of eyes.** Chapter 21 is about this.

::: example In TaskFlow
Where does TaskFlow say no? At the sign-in, at the limit for requests, at tasks of other people, at the anti-forgery token. For each of them, there is a test in which somebody is **refused**. `grep "Refused\|NotFound\|LockedOut"` in the tests is a good start for a review.
:::

::: why
Is it not unfair to make such a story out of one line? Nobody is safe from a doubled line. The editor slips, or two changes are merged. This is why the question is not “Who was it?”, but “Why did nothing stop it?” There were at least four nets that could have caught it, and each one of them would have been cheap.
:::

::: mistakes
- **Only the sunny way:** right password, good data, valid signature.
- **“`goto` was to blame.”** The same can happen with `return true;`.
:::

## Quick check

{{ask ch17-11}}

## Explain it yourself

{{tell ch17-11}}

## Sources

- Mike Bland, [Finding More Than One Worm in the Apple](https://queue.acm.org/detail.cfm?id=2620662), ACM Queue, 2014.
- Mike Bland, [Goto Fail, Heartbleed, and Unit Testing Culture](https://www.martinfowler.com/articles/testing-culture.html), 2014.
- David A. Wheeler, [The Apple goto fail vulnerability: lessons learned](https://dwheeler.com/essays/apple-goto-fail.html).
