---
chapter: 28
lesson: 10
needs:
  - "11.9 not yet"
  - "28.1 each call can be silent"
---

# One house, or twelve?

A family lives in one house. Each has a room of his own, with a door. “Dinner is ready!” goes through the whole house. Another family lives in twelve small houses. Nobody bothers anybody, and each can renovate whenever he likes. But now each message is a letter, each meal a delivery. And it rains now and then.

## The great question

| | One program with clear rooms (*modular monolith*) | Many small ones (*microservices*) |
|---|---|---|
| A module calls another one | A method call | A journey over the network |
| A change concerns two parts | One transaction | Everything from this chapter |
| Deliver | All together | Each one for itself |
| Find an error | One log, one debugger | A search through several programs |
| If one part falls over | Possibly everything | Possibly only this part, **if** you have built it well |
| To operate | One | Twelve, and the connections between them |

::: rule What microservices are good for
They solve above all a problem with **people**: many teams want to deliver independently of each other. If you have only one team, you pay the price, and do not get the advantage.
:::

{{sim houses}}

## When does dividing make sense?

- **Several teams** get in each other’s way with each delivery.
- **One part** needs something completely different: 50 computers for converting films, and one is enough for the rest.
- **One part must not fall over together with the rest**, or has its own strict rules, for example for credit cards.

Bad reasons: “That is modern.” “Our code is a mess.” If the rooms are not separated in one house, they will not be separated in twelve houses, either. You then have the same mess, with a network in between. There is a name for it: *distributed monolith*. It has the disadvantages of both.

## First rooms, then houses

Begin with one program and clear borders. TaskFlow has had them since Chapter 11, and a test watches over them. With this, you have a choice **later**. Moving a wall inside a house is an afternoon. Putting two houses back together is a year.

::: example Should the notifications become a service of their own?
We have asked ourselves this, and written down the answer (decision 4). They have a clear border, a queue, work in the background. They would be the ideal candidate. What would we gain? Nothing at all. Who would pay? We would: a second program to deliver, to watch, to secure. So they stay where they are. If one day another team takes care of them, we will take them out. The border is ready.
:::

::: why
Then why do so many large companies use them? Because they have a thousand developers. If all of them work on one program, somebody is always waiting for somebody else. For them, a slow and complicated system is better than a standstill. And some of them have gone back a step, and put services together again, because there had been too many. So do not ask “What does Netflix do?” Ask: “How many are we, and what are we waiting for?”
:::

::: mistakes
- **Twelve services for four people.**
- **Several services with the same database.** Then they are not independent at all.
- **Dividing before you understand the subject.** You will draw the borders in the wrong place, and here they are made of concrete.
:::

## Quick check

{{ask ch28-10}}

## Explain it yourself

{{tell ch28-10}}
