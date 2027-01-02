---
chapter: 18
lesson: 7
needs:
  - "18.3 look behind the answer"
  - "17.8 the result, not the steps"
---

# With a real browser

Before a new theater opens, there is a dress rehearsal. Everything is real: the costumes, the light, the curtain. It is expensive, and nobody does it every day. But only there do you notice that the door in the scenery is too narrow for the dress.

## A test that clicks

An **end-to-end test** starts a real web server and a real browser. It fills in fields and clicks, like a person. We use *Playwright* from Microsoft:

{{code taskflow-ch18/TaskFlow.Tests/EndToEnd/NewTaskInABrowserTests.cs 41-59}}

Read it aloud. It sounds like instructions for a person: fill “Your name” with Dana, click the button “Create account”.

::: rule Find it like a person
Look for things in the page by what a **person** sees: the label, the text on the button. Do not look for the place in the code of the page.
:::

| Breaks with each new layout | Breaks only if a person would be confused, too |
|---|---|
| `div > form > input:nth-child(3)` | `GetByLabel("Title")` |
| `#btn-7` | `GetByRole(Button, "Add task")` |

And as a gift: a field without a label cannot be found. Blind people, whose program reads the page aloud, could not find it either.

{{sim findit}}

## Waiting, built in

`Expect(…).ToBeVisibleAsync()` looks again and again until the link is there, for five seconds at most. You know this from lesson 16.11. So no pause is written anywhere.

## Only a few

| Belongs here | Does not belong here |
|---|---|
| The journey that everybody takes each day: add a task | Each error message (middle test) |
| What costs money if it breaks: ordering, paying | Each edge of a rule (small test) |
| What only a browser can do: styles, JavaScript | Who may see what (middle test) |

TaskFlow has exactly **one** so far. It takes about two seconds, plus the start of the browser.

::: example If it is red on the server
On your computer, it is green, and on the server, it is red. What did the browser see there? Nobody knows, unless it has taken a picture. So: save a screenshot, or a *trace* from Playwright, in which you can look at each step afterward.
:::

::: why
Why not test everything like this? It is the most honest way. But also the slowest, and the one with the most moving parts: server, network, browser, animation. Each of them can have a bad day. Ten such tests are a treasure. Five hundred are a second job.
:::

::: mistakes
- **`Task.Delay(2000)` before each click.**
- **Testing the design pixel by pixel**, if nobody has asked for it.
- **Starting with the browser tests**, because they are impressive. First the small ones.
:::

## Quick check

{{ask ch18-7}}

## Explain it yourself

{{tell ch18-7}}
