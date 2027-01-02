---
chapter: 27
lesson: 8
needs:
  - "26.3 why the line grows so suddenly"
  - "26.4 measured numbers"
---

# How many chairs do we need?

You invite people to a party. 40 are invited, perhaps 30 will come. Not all at the same time. Some will stand in the kitchen. How many chairs? You do not know exactly. But with four numbers and a pencil, you are much closer than with your gut.

## On the back of an envelope

| Step | TaskFlow, if it were famous |
|---|---|
| How many people are working with it? | 2,000 |
| How many pages does each one open in a minute? | 4 |
| On average, in a second | 2,000 × 4 ÷ 60 = 133 |
| At the busiest time (9 o’clock) | 3 times as many = 400 |
| What does one copy manage? (**measured**, Chapter 26) | 200 |
| How much of it do we want to use? | 60 percent = 120 |
| So we need | 400 ÷ 120 = 3.3, which means 4 |
| One in reserve, in case one fails | **5** |

::: rule Leave room, and keep one in reserve
Plan with at most 60 or 70 percent of what a copy can do, and with **one more** than you need.
:::

Why only 60 percent? You know the snack bar: just before the limit, the line suddenly gets very long. And why one more? Because each copy is gone now and then: when it fails, and when you deliver a new version.

{{sim envelope}}

## What it is good for

Each of these numbers is an estimate. Multiplied, it can be wrong by a factor of two or three. Is it useless, then? No. It answers the question of the **order of magnitude**: one computer, five, or five hundred? These are three completely different projects. And it shows which number you should measure, because everything depends on it.

Then you calculate again with real numbers, each few months.

::: example More at the push of a button
In the cloud, you can rent a computer by the minute. So can the number of copies adapt by itself: more in the morning, fewer at night? Yes, this is called *autoscaling*. It works for a slow rise. It does not work for a sudden storm, because a new copy takes a minute or two until it is ready. And set an **upper limit**. Otherwise, an error in your code can rent 400 computers over the weekend. This has happened, and the invoice was real.
:::

::: why
Why is “three times” a good guess for the busiest time? It is not always. An office program has a mountain at 9 and one after lunch. A shop has one on the day before Christmas that is twenty times as high. A page for election results is asleep for four years. So look at your own curve if you have one. And if not, ask: what would be the worst good news that could happen to us?
:::

::: mistakes
- **Calculating with the average.** Nobody lives there (26.2).
- **Using what one copy *should* manage**, and not what was measured.
- **Forgetting that the database does not grow along** (27.7).
:::

## Quick check

{{ask ch27-8}}

## Explain it yourself

{{tell ch27-8}}
