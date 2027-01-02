---
chapter: 30
lesson: 9
needs:
  - "29.1 whoever builds it also looks after it"
  - "30.5 a list to borrow"
---

# Case study: before you hand over the keys

Somebody asks you: “Could you look after my dog for two weeks?” You like the dog. But before you say yes, you have a few questions. What does he eat? Does he take medicine? Does he bite? Which vet do I call at night? It is not mistrust. It is **you** who will be standing there at three in the morning.

## The review at Google

At Google, there are teams that look after important services in operation. Their members are called *Site Reliability Engineers*. They do not simply take over a service because somebody has finished writing it. Before that, there is a *Production Readiness Review*: both sides go through the service together. In their freely available book, Google calls it a condition for taking over the responsibility.

Their list looks at:

- the structure, and **what the service depends on**
- what it **measures**, and how it is watched
- what happens in an **emergency**
- whether there is **room** for more users
- how **changes** are made
- how well it does: available, fast, economical

You have met each of these points in this book. TaskFlow is tiny next to these services. But the questions are the same.

{{sim handover}}

## What happens with the answers?

This is the interesting part. The result is not a stamp, “passed” or “failed”. It is a **list of things that are still to be done**. They are discussed, put in order, and done, often by both teams together. Then the service is handed over. And if one day the work for it gets out of hand, one talks about it again.

::: rule Whoever carries it may ask
The person who will be called at night has the right to see the evidence, and to say: “Not yet.”
:::

## Too late is expensive

In their book, the people at Google also tell what was difficult about it. The review often came at the **end**, when everything was finished and already running. If one then found out that something in the foundation was not right, it was hard to change. So they began to take part earlier, already when it was being planned. And they built common parts that do much of it right from the start, so that not every team has to solve it again.

This is also the reason why this book did not begin with Chapter 30.

::: example The other way around: 1,100 people, the day before
Do you remember HealthCare.gov (26.10)? One day before the opening, it was known that the system could not cope with more than 1,100 people at the same time. 50,000 and more were expected. So there **was** evidence! But nobody had the task and the right to say: “Not yet.” A review without somebody who may say no is a ceremony.
:::

::: why
Is such a review not much too heavy for a small team, or for yourself? In this form, yes. But the core is small: before you ask others to rely on your program, sit down for an hour with somebody who was not there. Show, do not tell. Write down what is missing, and who takes care of it. For a team of three, this is one afternoon for each release. And for your own small project, it is a page of paper, and a friend.
:::

::: mistakes
- **The review as the last appointment** before the party. Everybody wants to hear “yes”.
- **Those who have built it check themselves**, alone.
- **Copying the list of a large company** and ticking it off, without understanding the questions.
:::

## Quick check

{{ask ch30-9}}

## Explain it yourself

{{tell ch30-9}}

## Sources

- Google, *Site Reliability Engineering*, [Chapter 32, The Evolving SRE Engagement Model](https://sre.google/sre-book/evolving-sre-engagement-model/).
