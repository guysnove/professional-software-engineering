---
chapter: 12
lesson: 2
needs:
  - "12.1 architecture follows the demands"
  - "11.5 what belongs together"
---

# Four floors

In a restaurant, the waiter takes the order, the chef decides what is cooked and in which order, the recipes say what belongs in the soup, and the supplier brings the vegetables. The waiter does not cook. The supplier does not change the recipe. Each one has a different job, and each one could be replaced alone.

## The layers

::: rule Layered architecture
Divide the program into **layers**. Each layer has one kind of job. It may use the layers below it, but **never the ones above**.
:::

| Layer | Its job | In TaskFlow | It does not |
|---|---|---|---|
| **Web** (presentation) | Talks to the outside: pages, forms, status codes | Controllers, API, views | decide rules, ask the database |
| **Application** | What the program *does*, step by step | “Complete a task” | know HTML or SQL |
| **Domain** | What the things *are*, and which rules hold for them | “A task is overdue if…” | know where anything is stored |
| **Infrastructure** | The technical details | Database, e-mail, files | decide what is sent, and when |

{{sim floorplan}}

## The way of a click

Ana clicks “Done”. What does each layer do?

1. **Web:** makes a call out of the click: *complete task 7*.
2. **Application:** asks for the task to be marked as done, and announces it.
3. **Infrastructure:** writes it into the database, and only if the task belongs to Ana.
4. **Application:** decides who hears about it.
5. **Web:** sends Ana’s browser back to the list.

## Two tests for your layers

- Could you add a **second web**, such as an app for the phone, without copying a rule? If not, a rule has slipped up into the web.
- Could you test the domain with **nothing**: no server, no database, no clock? If not, a detail has slipped in.

::: example Strict or relaxed?
May a page show a `TaskItem` from the domain directly? In **strict** layers: no, only the layer directly below may be used. Then you write many methods that only pass things on. In **relaxed** layers: yes, each lower layer may be used. TaskFlow does it like this, and so do most .NET programs. In both, no arrow points up.
:::

::: why
Look at the picture with the four floors again. In the classic form, infrastructure is at the *bottom*, and the domain stands on top of it. So the rules use the database. This is how many programs were built. In the next lesson, you will see why this is a problem, and how to turn it around.
:::

::: mistakes
- **A rule in a view:** `@if (task.Due < DateTime.Now)`. The next page writes it a little differently.
- **Layers that only pass calls on**, with no rule of their own. What does such a layer do?
- **Sorting by file type** and calling it layers. `Interfaces`, `Classes` and `Enums` are no jobs.
:::

## Quick check

{{ask ch12-2}}

## Explain it yourself

{{tell ch12-2}}
