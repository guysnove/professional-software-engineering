---
chapter: 23
lesson: 2
needs:
  - "23.1 reader and next step"
---

# Four kinds

You want to learn how to cook. You do not begin by reading a dictionary of spices. And if you only want to know at what temperature the cake goes into the oven, you do not want a cooking course. Both books are good. Each at its own time.

## What does somebody need right now?

Daniele Procida has sorted documents by this question. His map is called *Diátaxis*, and it has four fields:

| | Somebody wants to **do** something | Somebody wants to **understand** something |
|---|---|---|
| **Learning** | **A lesson:** “Take me by the hand” | **An explanation:** “Why is it like this?” |
| **Working** | **Instructions:** “How do I do X?” | **Something to look up:** “What exactly is Y?” |

{{sim fourkinds}}

::: rule One text, one kind
If you mix the kinds, nobody is happy. Divide the text, and put a link between the parts.
:::

## What mixing looks like

> To add a new column, we use migrations. Migrations were introduced because in the past, people changed the database by hand, which, by the way, was very common in the nineties. There are three ways to do this, and we had a long discussion. Then type `dotnet ef migrations add`. Possible options are: `--project`, `--startup-project`, `--output-dir`, `--context` …

Somebody only wanted to add a column. She reads an explanation, then half a history lesson, then a dictionary. Better:

> 1. Change the class.
> 2. `dotnet ef migrations add Add…`
> 3. Read the new file. Does it do what you want?
> 4. Start TaskFlow. It brings the database up to date.
>
> *Why it works like this: see the decisions. All options: see the page of Microsoft.*

::: example This book
You are reading a **lesson** right now. The quick reference at the end of the C# book is for **looking up**. The boxes “Why?” are **explanations**. And “Get the code” on the page about TaskFlow is a short **instruction**. If one of them annoys you, perhaps you have only picked up the wrong kind.
:::

::: why
Do you need all four from the beginning? No. A small project needs instructions for starting it, and a few sentences about why it is as it is. The map helps in another way: if a text feels strange and will not get any better, look at which field it belongs to. Often it is in two at once.
:::

::: mistakes
- **Explaining everything first, and only then the first command.** People stop reading.
- **Only a list of all functions**, and calling this documentation. It is a dictionary.
- **Four empty folders** because the map has four fields.
:::

## Quick check

{{ask ch23-2}}

## Explain it yourself

{{tell ch23-2}}

## Source

- Daniele Procida, [Diátaxis](https://diataxis.fr/).
