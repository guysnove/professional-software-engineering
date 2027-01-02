---
chapter: 11
lesson: 1
needs:
  - "8.1 coupling"
  - "1.5 doors that go one way"
---

# Who knows what?

A house can have beautiful rooms and still be badly designed. The only way to the kitchen leads through the bathroom. The switch for the cellar light is in the attic. Each room is fine. What is wrong is how the rooms are connected, and you notice it each day.

## What design is

::: rule Software design
**Software design** is deciding how a program is divided into parts, what each part does, and **what each part knows about the others**.
:::

Each program has a design. Also the one that was written in a hurry. The question is only whether somebody has chosen it.

Most of this chapter is about the last part of the rule. If a part knows something about another one, then it may have to change when the other one changes.

## Design and architecture

| | Design | Architecture |
|---|---|---|
| Looks at | Classes and modules in a program | The whole system |
| Example | Does this query belong in the page or in a service? | One program or five? Which database? |
| A mistake costs | An hour, or a day | Weeks, or months |

There is no sharp line between them. You can also say it like this: architecture is the design that is *expensive to change*. These are the doors that go one way, from Chapter 1. The skills are the same.

{{sim ripple}}

::: example The same questions, at each size
| Size | What does it do? | What does it hide? |
|---|---|---|
| Method | `CountUnread` counts messages | The query |
| Class | `Notifier` delivers messages | Which channels exist |
| Module | The folder `Notifications` tells people about things | E-mail, second attempts, keys |
| System | TaskFlow manages tasks | Everything inside |
:::

::: why
What do you get from good design? Changes stay in one place. You can understand one part without reading all of them. You can test a part alone. Two people can work without getting in each other’s way. And a bad decision inside one part can be repaired without touching the rest.
:::

::: mistakes
- **“We have no time for design.”** You will have one in any case. It will be the one that just happened.
- **Designing everything on the first day.** You know the least then. Decide what is expensive to change, and leave the rest open.
- **Mixing up design and drawing.** A beautiful picture of boxes does not help if the code does something else.
:::

## Quick check

{{ask ch11-1}}

## Explain it yourself

{{tell ch11-1}}
