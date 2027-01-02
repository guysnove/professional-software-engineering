---
chapter: 15
lesson: 9
needs:
  - "15.7 repeating is safe with a key"
  - "10.6 a wrapper that tries again"
---

# A polite caller

You call a friend, and the line is busy. You do not press “redial” a hundred times in a minute. You wait a little, and then a little longer. If a voice says “this number does not exist”, you do not call again at all. Programs have to learn these manners first.

## The other side will fail

So far, we have *offered* an API. Mostly, you will *use* some: for the weather, for payments, for maps. Three things are certain:

1. It will be slow some day.
2. It will not answer some day.
3. It will change some day.

::: rule Three things for each call
Each call to another system needs: a **limit for the time**, a rule for **trying again**, and a plan for the case that it **does not work at all**.
:::

## Trying again, but politely

{{code 15/Client/Program.cs 9-20}}

{{output client}}

- Wait, and **twice as long** each time: 1 second, 2, 4. If a service is overloaded, a storm of repeated calls only makes it worse.
- Add a bit of chance, so that a thousand callers do not all come back in the same second.
- Only for mistakes that may pass: 429 and 5xx, or no answer. A 400 stays a 400.
- Only if it is **safe** to repeat: `GET`, `PUT`, `DELETE`, or `POST` with a key.

{{sim backoff}}

## And if nothing helps?

| Service | A plan |
|---|---|
| Weather | Show the last one, with the time |
| Maps | Show the address as a text |
| Payment | Say honestly that it does not work now, and keep the order |

What you cannot do: wait for a minute while the user looks at an empty page. In .NET, a call waits for up to 100 seconds if you say nothing else. Say something else.

::: example Ask, or be told?
Your program wants to know when a payment has arrived. It could ask each minute: “Is it there? Is it there?” Or the payment service calls *you*: `POST https://your-shop.example/payments`. This is called a **webhook**.

Then you are the one who offers an API. So everything from this chapter holds for you: the same message may come twice, and anybody could send it. Check where it comes from.
:::

::: why
Where does all this belong in your code? Into an adapter (10.5). Your program knows `IWeather`. How often it is tried, how long it waits, and what the fields of the other side are called is known by one class. .NET has ready-made building blocks for it: `AddHttpClient` with *resilience handlers*.
:::

::: mistakes
- **No limit for the time.** One slow service, and all your pages are slow.
- **Trying again on three floors:** the page three times, the service three times, the adapter three times. That makes 27 calls.
- **Believing everything.** A foreign API may send nonsense. Check it like the input of a user.
:::

## Quick check

{{ask ch15-9}}

## Explain it yourself

{{tell ch15-9}}
