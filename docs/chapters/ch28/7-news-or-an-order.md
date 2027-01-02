---
chapter: 28
lesson: 7
needs:
  - "10.3 observer"
  - "28.5 messages"
---

# News, or an order?

“Close the window!” That is an order. It goes to one person, and you expect it to be done. “It is raining.” That is news. Who closes the window, who takes the laundry in, and who is pleased for the garden? The one who says it does not have to know.

## Two kinds of messages

| | Order (*command*) | News (*event*) |
|---|---|---|
| Says | Do this | This **has happened** |
| For example | `SendEmail` | `TaskCompleted` |
| For whom | For exactly one | For everybody who is interested, perhaps nobody |
| Who knows whom | The sender knows the receiver | The sender knows **nobody** |
| Can it be refused? | Yes | No. It has happened already |

::: rule News is in the past tense
An **event** says what has happened, and not what somebody should do. So new listeners can be added without the sender changing.
:::

{{sim newsorder}}

You have built this already: in Chapter 10, TaskFlow calls out “Task 5 is done”, and whoever is interested hears it. There, it was inside one program. Between several programs, it is the same idea, with a queue in between.

## The price

Look at this code: `await events.CompletedAsync(taskId);`. What happens then? You cannot see it. You have to look for who is listening. With two listeners in one program, this is easy. With fifteen in eight programs, nobody can answer the question “What happens when somebody cancels an order?” any more without an afternoon of searching.

So:

- Use news **between** areas that should not know each other.
- Within one area, call the method. It is easier to read.
- Keep a list of who listens to what. Somebody will need it.

::: example News with too little in it
`{ "event": "OrderChanged", "id": 17 }`. What has changed? Each listener now has to go and ask. Ten listeners, ten journeys. And by then, it may have changed again. Better: `OrderAddressChanged`, with the new address and a version. But do not put in everything that you have, either. Whoever listens begins to rely on it, and then you cannot change it any more. It is a promise, like an API (15.1).
:::

::: why
Why is the past tense so important? It is a small trick that prevents a mistake. If you call it `SendWelcomeMail`, you are thinking about the receiver. And if tomorrow a coupon is to be sent as well, you need a second message. If you call it `CustomerRegistered`, you are thinking about your **own** area: what has happened with me? What the others make of it is their business. The name steers the thoughts.
:::

::: mistakes
- **Orders in disguise:** `EmailShouldBeSent` is not news.
- **News before it is true.** First save, then call out. Or both together (lesson 9).
- **Everything by events**, also there where a method call would be enough.
:::

## Quick check

{{ask ch28-7}}

## Explain it yourself

{{tell ch28-7}}
