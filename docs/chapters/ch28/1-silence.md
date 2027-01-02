---
chapter: 28
lesson: 1
needs:
  - "16.7 how long is too long"
  - "27.7 two computers"
---

# Silence

You write a letter to a friend: “Please water my plants on Tuesday.” No answer comes. Did the letter get lost? Did she read it, water the plants, and her reply got lost? Is she on vacation? Or will the reply come tomorrow? You are standing at the mailbox, and for you, all four look exactly the same: empty.

## You have one already

::: rule Distributed system
A **distributed system** is several programs on several computers that work together by sending each other **messages** over a network.
:::

It sounds like something for large companies. But TaskFlow is one: the browser talks to the server, TaskFlow talks to the mail server, and this one to others. Each arrow in the picture from Chapter 23 is a journey over a network.

## What is different

| | A method call | A call over the network |
|---|---|---|
| Takes | Less than a millionth of a second | Milliseconds, sometimes seconds, sometimes forever |
| Ends with | A result, or an exception | A result, an error, or **silence** |
| If something breaks | Everything stops together | One half works, and the other one does not |

The third row is called *partial failure*. Your database is fine, your mail server is not. Half of the requests are slow. Nothing is really “down”, and nothing is really all right, either.

{{sim mailbox}}

## Wrong beliefs

In the nineties, people at the company Sun wrote a list of the things that programmers believe about networks without noticing it. It has become famous. The first ones are:

1. The network is reliable.
2. A journey takes no time.
3. There is room for any amount of data.
4. The network is secure.

Each of these sentences is wrong, and each of them is in a lot of code. Not written down, of course. You only find it by what is **missing**: no time limit, no second try, no thought of “and if not?”.

::: example The cheapest journey
The best call over a network is the one that you do not make. It cannot get lost, it takes no time, and nobody has to test what happens when it fails. So before you build in clever protection, ask: do these two parts have to be on two computers at all? You will meet this question again in lesson 10.
:::

::: why
Why can the network not simply tell us whether the message has arrived? It does try: there are confirmations. But the confirmation is also a message, and can get lost, too. Then you would need a confirmation of the confirmation. You see where this leads. It has been proven that there is no end to it: two sides can never be completely sure with messages that may get lost. So you do not build a system that is always sure. You build one in which **not being sure does no harm**.
:::

::: mistakes
- **“It is only an internal call.”** It goes through the same kind of cable.
- **Treating silence like an error.** This is what the next lesson is about.
- **Testing only on your own computer**, where the network has never lost anything.
:::

## Quick check

{{ask ch28-1}}

## Explain it yourself

{{tell ch28-1}}
