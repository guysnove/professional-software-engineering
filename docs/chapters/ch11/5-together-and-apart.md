---
chapter: 11
lesson: 5
needs:
  - "8.1 cohesion and coupling"
  - "8.2 one reason to change"
---

# Together and apart

In a kitchen, the pots stand near the stove, and the glasses near the sink. Nobody sorts a kitchen by color or by weight, although it would look tidy. Things that are used together belong together. And in the best case, you can renovate the bathroom without moving a single pot.

## Two words for one aim

::: rule High cohesion, low coupling
**Cohesion:** how strongly the things inside a part belong together. **Coupling:** how much one part depends on another. You want much of the first, and little of the second.
:::

Larry Constantine found these words in the 1960s. Two questions help you to feel them:

- **Cohesion:** if I change this, do its neighbors in the same folder usually change too? They should.
- **Coupling:** if I change the inside of this, does *another* folder have to change? It should not.

## Kinds of cohesion

| Grouped because | Example | How good |
|---|---|---|
| of nothing | `Utils`: dates, passwords, mails | Bad |
| they are the same kind of thing | A folder with all interfaces | Weak |
| they happen at the same time | Everything at the start of the program | Weak |
| together they do **one job** | TaskFlow’s rules for new tasks | Good |

## Kinds of coupling

From bad to good:

1. **Reaching inside:** one class changes the private data of another.
2. **Shared data:** several modules read and write the same variables.
3. **Telling how:** `Send(text, useRetry: true, skipLog: false)`
4. **Too much:** handing over the whole `Order`, although only the city is needed
5. **Just the values:** `PriceFor(city, weight)`
6. **A small interface:** `notifier.NotifyAsync(message)`

{{sim rooms}}

::: example The folder `Helpers`
It begins with a method for dates. Then one for passwords comes, then one for mails. Now each part of the program uses `Helpers`, and `Helpers` uses the mail library. So each part of the program depends on the mail library.

Put each helper where it belongs. What is left is small and really general, like our `Common` in lesson 8.
:::

::: why
Could you not have zero coupling? Yes: parts that never talk to each other. Then you have two programs. The aim is *little* coupling, and on purpose: through small doors that rarely change.
:::

::: mistakes
- **Separating what changes together.** If each new field needs changes in five folders, the folders are cut in the wrong direction.
- **Joining what only looks alike.** Two rules with the same number today may go different ways tomorrow (7.10).
- **Judging by the number of lines.** A module with 2,000 lines and one purpose can be better than ten that all know each other.
:::

## Quick check

{{ask ch11-5}}

## Explain it yourself

{{tell ch11-5}}
