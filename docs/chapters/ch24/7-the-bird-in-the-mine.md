---
chapter: 24
lesson: 7
needs:
  - "24.5 one package"
---

# A few people first

A cook has changed the recipe of the soup. He does not pour the old one away and serve the new one to 200 guests. He gives a small bowl to table 4. And looks at their faces.

## Five ways to put something new in place of something old

| | How | Good | Not so good |
|---|---|---|---|
| **Stop and replace** | Old one off, new one on | Simple | A few seconds of nothing |
| **One after the other** | Several servers. Each is replaced in turn | No gap | For a while, both versions run side by side |
| **Two stages** (*blue/green*) | The new one runs next to the old one. Then a switch is flipped | Back at once | Two of everything |
| **A few first** (*canary*) | 1 percent get the new one. Then 10, then all | A mistake hits few | You have to measure what happens |
| **A switch in the program** (*feature flag*) | The code is there, but switched off | You can show it to single users | Old switches have to be cleared away |

The name *canary* comes from mining. The miners took a canary bird with them. It noticed gas long before the people did.

::: rule How many does it hit, and how long?
Each delivery can be wrong. Choose the way so that it then hits **few** people, for a **short** time.
:::

{{sim canary}}

## Delivering is not the same as switching on

The last way is different from the others. The code for the teams can be on the server for weeks, and nobody sees it. Then, on a Tuesday morning, Maya’s team gets it. On Wednesday, all. If something is wrong, you flip the switch back, without delivering anything.

So two questions become independent of each other: *Is the new code running?* And: *Do people use it?*

But remember Knight Capital (1.9): an old switch that was used for something new cost 460 million dollars. Each switch needs a **name that is never used again**, and a date on which it is removed.

::: example What is right for TaskFlow?
“Stop and replace.” It takes about two seconds with us. TaskFlow runs on a single server, with a few dozen users. Two stages would need a second copy, and a few percent of 30 people is nobody. The large ones do it differently because a second costs them a lot of money. For you, perhaps the sentence “Short break at 7 in the morning” is the best technology.
:::

::: why
Would good tests not be enough? They find what somebody has thought of. Real users do things that nobody has thought of, with data that nobody has invented. At some point, each change meets them for the first time. You can only choose how many of them are there.
:::

::: mistakes
- **A few first, and then not looking.** Then you have only delivered more slowly.
- **Choosing the few by chance at each click.** Then the page looks different each time. Decide once for each user.
- **Ten switches whose meaning nobody knows any more.**
:::

## Quick check

{{ask ch24-7}}

## Explain it yourself

{{tell ch24-7}}
