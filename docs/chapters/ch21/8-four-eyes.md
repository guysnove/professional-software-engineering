---
chapter: 21
lesson: 8
needs:
  - "21.2 pull request"
  - "19.7 what no gate can see"
---

# Four eyes

You have written an important letter and read it three times. Then you give it to a friend. After ten seconds, she says: “You have forgotten the ‘not’ here.” You had read over it three times, because you **knew** what it should say.

## What a review is good for

Alberto Bacchelli and Christian Bird looked at hundreds of review comments at Microsoft in 2013. Most people said that reviews are for finding mistakes. But they found fewer of them than expected. Something else happened much more often:

::: idea A review shares knowledge
After a review, **two** people understand the change. They talk about other solutions, learn from each other, and know what is going on. Mistakes are found along the way.
:::

## What do you look at?

In this order, and the most important one first:

1. Does it solve the **right** problem?
2. Is it **correct**: edges, errors, two at once, security?
3. Are there **tests**, also for what must be refused?
4. Does it **fit** in here: the right layer, the right module?
5. Will somebody **understand** it in a year?
6. Spaces and brackets: **not at all**. Tools do this.

Many reviews begin at number 6 and never get to number 1, because brackets are easier to see.

{{sim reviewer}}

## Small, or not at all

Two thousand changed lines, and after three minutes, it says: “Looks good to me.” Nobody has read this. With 50 lines, you get real questions.

So help the one who reads:

- Make it **small**: one thought.
- Write down **what**, **why**, and **how you have tested it**. And where to begin reading.
- Read your own difference **yourself** first. You will find the forgotten `Console.WriteLine`.
- Let the automatic checks run before you ask a person.

And if you are the one who is asked: answer **within a working day**. An open pull request blocks somebody, and the crack to `main` grows.

::: example Two at one keyboard
It also works without a pull request: two people sit together, one types, the other one thinks along, and they take turns. This is called *pair programming*. Then the review takes place while the code comes into being. It is strenuous and worthwhile for difficult things, and for somebody who is new in the team. For everything else, a small pull request is enough.
:::

::: why
What if you are the only one in your project? Then wait for a night. Open the pull request in the evening, and read it the next morning as if it came from a stranger. It is surprising how many strange things a stranger has written. You can also ask an AI program to read it. Treat its comments like those of a new colleague: often useful, sometimes wrong, and the decision is yours.
:::

::: mistakes
- **Approving out of politeness.**
- **Rewriting everything the way you would have done it.** Is it *wrong*, or only different?
- **Only looking at the difference.** Sometimes, the mistake is in what is **not** there.
:::

## Quick check

{{ask ch21-8}}

## Explain it yourself

{{tell ch21-8}}

## Source

- A. Bacchelli, C. Bird, [Expectations, Outcomes, and Challenges of Modern Code Review](https://www.microsoft.com/en-us/research/publication/expectations-outcomes-and-challenges-of-modern-code-review/), 2013.
