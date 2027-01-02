---
chapter: 22
lesson: 8
needs:
  - "19.7 gates, and what done means"
  - "6.6 examples"
---

# Almost finished

“Is the kitchen finished?” — “Yes!” You go there. The cupboards are hanging. But the water is not connected, the tools are lying on the floor, and one door is missing, it is coming on Thursday. Did the man lie? No. For him, “finished” means that the cupboards are hanging. Nobody had talked about it.

## One meaning for everybody

::: rule Definition of done
A **definition of done** is a short list that holds for **each** story. If one point is missing, the story is not done.
:::

The one of TaskFlow:

- Each example is a test, and all tests are green.
- Somebody else has read it, and it is on `main`.
- The requirements and the other documents fit again.
- Somebody who did not build it has used it.

And there is one more sentence below it: “Done, only the tests are missing” is not done. It counts as **0 points**.

Is this unfair, if 90 percent of the work has been done? Look at it from the other side: what can Maya do with 90 percent? Nothing.

{{sim reallydone}}

## And before you begin

Before a story starts, a second list helps. Is it clear who wants it, and why? Are there examples? Is it small enough? Is there everything that it needs?

::: idea Two doors
The first door (*ready*) protects the team from vague wishes. The second one (*done*) protects the users from half-finished work.
:::

Be careful with the first one. It is there to ask questions, and not to send people away with a form.

::: example How the list grows
In Chapter 18, we found out that the styles of TaskFlow had been missing for a long time. All tests were green. Nobody had looked at a page. Since then, the last line has been on the list: “Somebody who did not build it has used it.” Good lists do not come from a book. Each line has a story.
:::

::: why
Why do we say “almost finished” so easily? Because the visible part is there, and the rest is invisible: the error cases, the second browser, the text for the help. You have to know that it exists. This is why it helps to write it down *before*, when nobody is tired and nobody is in a hurry. On the last evening, everybody finds good reasons to leave something out.
:::

::: mistakes
- **A list with 40 points.** Nobody goes through it. Put as much of it as you can into the automatic checks.
- **Exceptions “only this time”.**
- **A different meaning for each person.** Ask around in your team. You will be surprised.
:::

## Quick check

{{ask ch22-8}}

## Explain it yourself

{{tell ch22-8}}
