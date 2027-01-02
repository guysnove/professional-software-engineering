---
chapter: 19
lesson: 4
needs:
  - "19.3 small steps"
---

# When does it help?

There are people who swear by running every morning at six. And there are people who have tried it for two weeks, and never again. Both are right, for themselves. If you ask a doctor, he says: “It depends on what you want to achieve. And it has to fit into your life.”

## What has been measured

Nachiappan Nagappan and his colleagues looked at four teams at Microsoft and IBM in 2008. Compared with similar projects without TDD, the teams had **40 to 90 percent fewer** mistakes before the release. And at the beginning, they needed **15 to 35 percent more** time, in their own estimate.

Davide Fucci and his colleagues took a closer look in 2016. Their result is surprising: the **order**, so whether the test or the code comes first, hardly made a difference. What helped were **small, even steps**.

::: idea What probably helps
Most likely, it is not magic that the test comes first. But whoever writes it first is *forced* to take small steps, and never forgets the test.
:::

Be careful with such numbers. There are few studies, with few people, and often with small tasks.

{{sim fits}}

## Where it fits, and where not

| Good | Difficult |
|---|---|
| Rules with clear examples: prices, dates, priorities | You do not know yet what you want |
| Each repaired mistake (17.10) | The look of a page |
| Something that takes an input and gives an answer | Glue: reading settings, connecting parts |

**If you do not know yet what you want,** try it out first: quickly, dirty, without tests. This is called a *spike*. You learn from it what you need, and then you **throw it away** and begin properly.

**For a repaired mistake,** it works almost always, even for people who do not like it otherwise: first a red test that shows the mistake. If you cannot make it red, you have not understood the mistake yet.

::: example If the test is awkward
You are writing the test, and it needs 20 lines of preparation and four stand-ins. Stop. Nothing is written yet, so changing the plan costs nothing. Perhaps the rule wants to be a class of its own. This early signal is what many people value most about it.
:::

::: why
Does everybody in the team have to do it? No. Nobody can see from the finished code whether the test was there five minutes before or after. What the team *can* agree on: no change without tests, and each test has been red once. How somebody gets there is up to them.
:::

::: mistakes
- **Making a religion out of it.** “Real professionals only…”
- **Trying it for one afternoon**, on the most difficult piece of the whole program, and saying: “It does not work.”
- **Keeping the spike**, because it “already works”.
:::

## Quick check

{{ask ch19-4}}

## Explain it yourself

{{tell ch19-4}}

## Sources

- N. Nagappan and others, [Realizing quality improvement through test driven development](https://doi.org/10.1007/s10664-008-9062-z), 2008.
- D. Fucci and others, [A Dissection of the Test-Driven Development Process](https://arxiv.org/abs/1611.05994v1), 2016.
