---
chapter: 6
lesson: 5
needs:
  - "6.3 functional requirements"
  - "1.4 cutting a problem into parts"
---

# Small stories

A list of 40 requirements is correct and a little boring. After a dozen lines, you have forgotten who wanted what, and why. Many teams therefore tell short stories. A story keeps three things together that should not be separated: the person, the wish, and the reason.

## Who, what, why

::: rule User story
A **user story** describes a wish from the view of a person: “As a … I want to … so that …”.
:::

- **As** a team lead, **I want to** assign a task to a member, **so that** everybody knows who takes care of it.
- **As** a team member, **I want** a reminder before my tasks are due, **so that** I do not miss a date.

The last part is the one that is left out most often, and it is the most useful one. If Sam only needs to be *reminded*, an e-mail, a number at the top of the page or a sign on the door would all do. The reason leaves room for better ideas.

If you cannot finish the sentence “so that …”, ask whether anybody needs it.

## Small enough

“As a team, we want to work together in TaskFlow.” That is months of work. A story should be finished in a few days. So cut it. But how?

::: idea Cut it like a cake
A cake has layers. If you cut it into layers, one guest gets only cream. Cut it from top to bottom, and each guest gets a real piece of cake.
:::

| Cut into layers | Cut into slices |
|---|---|
| 1. All tables of the database | 1. Create a team and invite somebody |
| 2. All classes | 2. Assign a task to a member |
| 3. All pages | 3. The member sees a notification |
| Nobody can use anything until step 3 is done. | After each step, people can try something. |

{{sim slices}}

## Is it a good story?

Six letters help you to remember: **INVEST**, a list by Bill Wake.

| Letter | Meaning | The question |
|---|---|---|
| I | Independent | Can it be built without the others? |
| N | Negotiable | Can we still talk about the details? |
| V | Valuable | Is it of use to somebody? |
| E | Estimable | Can we say roughly how large it is? |
| S | Small | Is it done in a few days? |
| T | Testable | How will we know that it is finished? |

::: example Not a story
“As a developer, I want a table for notifications.” Which user has something from it? Nobody. It is a **task**, a part of the work for a story. Tasks are fine, but a story should be worth something to a person.
:::

::: why
A story is short on purpose. It is a promise to talk about it, not the whole description. The details come up when the people who build it and the person who wants it sit together. What they agree on is written down as examples. That is the next lesson.
:::

::: mistakes
- **“As a user, I want…”.** Which user? Maya and Sam want different things.
- **A story that is a whole project.** If it takes more than a week or two, cut it.
- **Cutting into layers.** Problems between the layers are then found at the very end.
:::

## Quick check

{{ask ch6-5}}

## Explain it yourself

{{tell ch6-5}}
