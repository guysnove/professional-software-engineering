---
chapter: 6
lesson: 9
needs:
  - "6.6 examples with Given, When, Then"
---

# Words with two meanings

“Let us meet next Friday.” It is Wednesday. Do you mean the day after tomorrow, or the Friday of next week? Both of you are sure, both of you nod, and one of you will wait alone in a restaurant. Nobody made a mistake that you could see at the moment when it happened.

## Ambiguity

::: rule Ambiguous
A sentence is **ambiguous** when two sensible people can understand it in two ways.
:::

The dangerous thing is that nobody notices. There is no error message. Both agree, and each builds something else.

| Kind | Example | The question |
|---|---|---|
| A vague word | “Notifications should be **instant**.” | How many seconds? |
| Two meanings | “Two **days** before.” | Do weekends count? |
| A gap | “Members can assign tasks.” | What if a member leaves the team? |
| A contradiction | Maya wants to know everything, Sam wants quiet | Who decides, and for whom? |

{{sim meanings}}

## A small helper

Some words are suspicious nearly each time: fast, easy, all, always, soon, like. A small program can look for them:

{{code 06/Lint/Program.cs 3-26}}

{{output lint}}

It found something in four of five sentences. But look at the fourth one: “Nobody may see client work of other teams.” No word was found there, although “nobody” is a strong word. Does it also mean the administrator? The list does not know “nobody”. So such a tool is a helper for your attention. It does not understand anything.

## How to remove the doubt

1. **Ask for an example.** “Show me the last time this happened.”
2. **Replace adjectives by numbers.** “Soon” becomes “within 2 calendar days”.
3. **Ask about the edges:** none, one, very many, the same day, a weekend.
4. **Ask what must not happen.**
5. **Say it back in your own words,** and let the other person correct you.
6. **Write down the answer,** with a name and a date.

::: example From the document for Maya’s team
| Question | Answer | From |
|---|---|---|
| “Notify me about everything”: each change? | No. Only when a task becomes mine, and before it is due. | Maya |
| Do weekends count for the 2 days? | Yes, calendar days. | Maya |
| Who is notified if I assign a task to myself? | Nobody. | Sam |

The last question came up while somebody wrote an example.
:::

::: idea Draw it
Take a piece of paper and draw three boxes: a heading, a button, a list. Show it to Sam. He will ask at once: “If I click on a message, is it marked as read?” No interview had brought up this question. People react to something that they can see.
:::

::: why
Is there no end to this? You cannot remove every doubt, and you should not try. Work on the sentences where a wrong guess would be expensive: money, privacy, dates, and things that cannot be undone. For the color of a button, just try something and ask.
:::

::: mistakes
- **Nodding.** If a word could mean two things, ask, even if you feel slow.
- **Deciding it alone and telling nobody.** Then the answer is hidden in the code.
- **Asking “is that clear?”.** Everybody says yes. Ask: “What would happen on a Sunday?”
:::

## Quick check

{{ask ch6-9}}

## Explain it yourself

{{tell ch6-9}}
