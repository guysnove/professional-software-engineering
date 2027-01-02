---
chapter: 15
lesson: 1
needs:
  - "11.7 contract"
  - "8.10 public means promised"
---

# A promise to strangers

The plugs in your country have had the same shape for decades. Nobody asks the electric company before building a new lamp. The company does not know who builds lamps. And it could never say: “From Monday on, the holes will be a little farther apart.” It would be a small change, and a million lamps would not fit any more.

## What an API promises

::: rule API contract
The **contract** of an API says exactly what a program may send and what it gets back: addresses, methods, fields, types, status codes and errors. It is a promise to people whom you do not know.
:::

Who relies on it?

| Who | What matters to them |
|---|---|
| Your own pages | That it is quick |
| An app on a phone | That it stays as it is. An old version may be used for years |
| A script that runs at night | Clear errors, and the chance to try again |
| AI programs that read your description | That the description is literally true |

## They rely on more than you think

You write in the description: “the tasks of the user”. It says nothing about the order. But they have been sorted by date so far, and somebody takes the first one as “the most urgent”. One day, you change the order, and his program is wrong.

::: idea Hyrum’s law
Hyrum Wright, who worked at Google, put it roughly like this: if enough people use an API, somebody will rely on **everything** that can be observed, no matter what you have promised.
:::

So decide consciously what you show, and test it.

{{sim strangers}}

::: example Two ways to begin
**First the contract:** you write the description, all teams agree, and then everybody builds. Good if several teams must fit together.

**First the code:** you write the code, and .NET makes the description from it. Quicker for a single team. This is TaskFlow’s way. The danger: whoever changes the code changes the promise, without noticing. In lesson 10, a test takes care of this.
:::

::: why
Is an API harder to change than a page? Yes. If a button moves, people look for it and find it. A program does not look. And with a page, you change both sides at once. With an API, the other side belongs to somebody else.
:::

::: mistakes
- **“Nobody uses this field.”** How do you know?
- **Offering everything that you have.** Each field that you show is a field that you must keep. Adding one later is easy.
- **A description that somebody writes by hand** and nobody updates. Let it be made from the code.
:::

## Quick check

{{ask ch15-1}}

## Explain it yourself

{{tell ch15-1}}
