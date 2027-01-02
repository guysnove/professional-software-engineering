---
chapter: 12
lesson: 9
needs:
  - "11.9 not yet"
  - "1.5 decision record"
---

# How much of it?

On the internet, you can download templates for “clean architecture”. Eight projects, and for each click a request, a handler, a validator and an interface. They are good for learning the ideas. Then somebody uses one for a program with three pages, and from that day on, each new field needs changes in eleven files.

## Add a wall when it hurts

TaskFlow did not start with four projects. It went up these steps, and each time there was a reason:

| What hurts | What helps |
|---|---|
| You cannot find anything | Folders by purpose |
| Borders are crossed by accident | Write them down, and add a test (Chapter 11) |
| The borders are clear and no longer move | Projects (this chapter) |
| Teams disturb each other | Modules with data of their own (lesson 10) |
| Teams must release on their own | Perhaps separate programs (Chapter 28) |

::: rule As much as it needs
Each step answers a pain that you **have**. If the structure costs more each day than it saves, go back one step.
:::

{{sim howmuch}}

## By layer or by feature?

We cut TaskFlow by layers. A new feature then touches several projects. The other way is to cut by **features**: one folder `Notifications` with its page, its rules and its queries. What changes together lies together.

Both can be combined: features inside, and layers at the borders to the world. Many large programs end there.

## Write down the decision

::: example A decision record
TaskFlow has one now: `docs/decisions/0001-four-projects.md`. It has five short parts:

1. **Situation:** four classes with rules used the database directly.
2. **Decision:** four projects, and all references point to the domain.
3. **What follows:** the good *and* the bad. “A new field of a task touches up to three of them.”
4. **What we did not choose:** one project with tests only, or a project for each feature.
5. **Status:** accepted.

Such a page is not rewritten. If the decision changes, you write a new one that refers to the old one.
:::

The fourth part is often the most valuable. In a year, somebody will ask: “Why didn’t you simply…?” Then the answer is there already.

::: why
Is it not embarrassing to write down disadvantages? No, it builds trust. Each decision has some. A page that names only advantages was written to persuade somebody, and not to inform.
:::

::: mistakes
- **More projects than developers**, and nobody knows who cares for which.
- **Mapping classes between four equal shapes**, field by field.
- **A project `Shared` that grows.** In the end, everything depends on it. TaskFlow’s `Common` has one file, and it should stay small.
:::

## Quick check

{{ask ch12-9}}

## Explain it yourself

{{tell ch12-9}}
