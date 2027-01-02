---
chapter: 28
lesson: 5
needs:
  - "3.6 queue"
  - "16.9 a queue for later"
---

# The letterbox

If you call somebody, both must have time at the same moment. If you put a letter into his box, he may be asleep, be at work, or be in the shower. He reads it when it suits him. And the letter does not disappear because the phone is busy.

## Two ways to talk

| | Call (*synchronous*) | Letter (*asynchronous*) |
|---|---|---|
| Both must be there at the same time | Yes | No |
| The answer | Comes at once | Comes later, or not at all |
| If the other one is overloaded | You wait, too | The letters pile up, and you do not notice it |
| Good for | “Is this seat still free?” | “Send a confirmation” |

::: rule Message queue
A **queue** between two programs keeps messages until somebody has taken care of them. The sender can go on at once, and the receiver works **at his own pace**.
:::

For this, there are programs of their own, such as RabbitMQ, or services of the cloud companies. They keep the messages on disk, and hand them out to one or several receivers.

{{sim letterbox}}

## Three things that it gives you

1. **Independence.** The receiver may be updated at noon. The messages wait.
2. **Smoothing.** At 9 o’clock, 1,000 orders come in a minute. 200 can be worked off. After some minutes, all is done, and nothing has fallen over.
3. **Sharing.** If there is too much, you put a second receiver next to the first one.

## When is a message done?

The receiver does not take the message out and throws it away at once. What if he falls over in the middle of it? So:

1. He takes it. It becomes **invisible** for the others, for a while.
2. He does the work.
3. He says: “Done” (*acknowledge*). Only now is it deleted.

If no “done” comes, the message appears again after a while, and the next one takes it. So nothing gets lost. But you suspect already what this means: what if he has done the work, and only his “done” got lost? This is lesson 6.

::: example The poisoned letter
A message contains an error. The receiver falls over. It appears again. The next one falls over as well. All day long. And the 500 good ones behind it are waiting. So each queue needs a place to **put things aside**: after five failures, the message goes there, with the reason, and a person looks at it (*dead letter queue*). But it only helps if somebody really looks. An aside that nobody reads is a wastepaper basket with a better name.
:::

::: why
Should everything go through queues, then? No. You lose something, too: the simple “it worked”. The user has clicked, and nobody knows yet how it will end. The page must be able to say: “Your order has been received.” Later, something must come: a message, or a status. And finding errors gets harder, because the cause and the effect are in two programs, and some minutes apart. Take a queue where nobody has to wait for the result. And only there.
:::

::: mistakes
- **Waiting for the answer after putting in a message.** Then it is a phone call with a detour.
- **Nobody watches how long the queue is.** If it grows all day, it will never get empty again.
- **Large things in the letter.** Put in the number of the order, and not the whole PDF.
:::

## Quick check

{{ask ch28-5}}

## Explain it yourself

{{tell ch28-5}}
