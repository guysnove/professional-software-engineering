---
chapter: 22
lesson: 1
needs:
  - "1.3 rounds"
  - "6.1 a wish is a guess"
---

# Walking in fog

You want to walk to a lighthouse, and there is fog. You can look at the map once, choose a direction, and march for three hours. If you were wrong by only ten degrees, you will be standing somewhere on the beach. Or you walk for ten minutes, wait for a gap in the fog, look, and correct your direction. You will be wrong more often this way. But never by much.

## Two ways to go

| | All at once | In small steps |
|---|---|---|
| The order | All requirements, then the design, then the code, then the tests | A little of everything, and then again |
| Users see something | At the end | After some weeks, and then again and again |
| A wrong guess is noticed | At the end, when it is most expensive | In the next step |
| Fits if | You know exactly what you need, and it stays like this | You are still finding out |

The first way is often called *waterfall*: the water only flows down. The second one is called *iterative*: you go around again and again.

{{sim fog}}

::: rule A step is a question
Each step ends with something that **runs**, and that somebody has **tried out**. Only then do you know whether the direction is right.
:::

## It is not about speed

Small steps do not make anybody type faster. You even do some things twice. What you save is the work that goes in the wrong direction. If you know the way, you save nothing. In fog, you save almost everything.

::: example Maya’s teams
We believe that Maya needs teams, tasks for others, and an overview. If we build all three and show them to her after three months, we have bet three months on a guess. If we show her after two weeks how two people can be in one team, she perhaps says: “Nice. But my freelancers have no account.” Nobody had thought of this. It costs us a conversation, and not a quarter of a year.
:::

::: why
Is the large plan always bad, then? No. If you build a bridge, you do not want to find out halfway what it is supposed to connect. Software for a medical device has to be planned and proven in detail before it goes to a patient. And even there, people work in small steps inside the large phases. The question is always the same: **how expensive is it to notice a mistake late?**
:::

::: mistakes
- **Small steps without anybody who looks.** Then you are marching in fog, with more breaks.
- **First two months for “the foundation”.** Nobody can try out a foundation.
- **Believing that no plan is needed.** You plan more often, and not less.
:::

## Quick check

{{ask ch22-1}}

## Explain it yourself

{{tell ch22-1}}
