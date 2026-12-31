---
chapter: 8
lesson: 4
needs:
  - "8.3 classes with a common interface"
  - "C# 14 inheritance and `override`"
---

# L: keep the promise

You rent a car. The contract says “a car with five seats”. At the counter, you get one with two seats. “It *is* a car”, says the man. He is right, and you still cannot use it. You had relied on what was promised. In programs, a class makes promises too, and other code relies on them.

## The principle

::: rule Liskov substitution
If a class says that it is a kind of `X`, it must **keep all promises of `X`**. Code that works with `X` must work with it, without knowing the difference.
:::

It is named after Barbara Liskov, who described the idea in 1987.

## A promise that is too large

In the shop, each payment method can pay and refund. Then gift cards arrive. You can pay with them, but the shop does not pay money back to them.

{{code 08/Promise/Program.cs 17-31}}

It compiles. It even looks reasonable. But somewhere, there is a loop that gives money back for a list of payments. It was written long before gift cards existed, and it was right:

{{code 08/Promise/Program.cs 1-15}}

{{output promise}}

The first part stops in the middle. If ten payments had followed, none of them would have been refunded.

## A smaller promise

The repair is not a better error message. The repair is that a gift card does not promise what it cannot do:

{{code 08/Promise/Program.cs 33-43}}

If somebody now writes a method that takes `IRefundable` and passes a gift card, the program **does not compile**. A crash at the customer has become a red line in your editor.

{{sim promises}}

## The square

In geometry, each square is a rectangle. So should `Square` inherit from `Rectangle`?

{{code 08/Square/Program.cs 4-21}}

{{output square}}

A rectangle promises: if you set the height, the width stays as it is. A square cannot keep this promise.

::: idea The right question
Do not ask “*is* a square a rectangle?”. Ask “can it keep **all promises** of the rectangle?”.
:::

::: example Signs that a promise is broken
- An `override` that throws `NotSupportedException`.
- An `override` that does nothing. This is worse, because the caller believes that the money was sent.
- Code such as `if (payment is GiftCardPayment) continue;` in many places.
:::

::: why
The formal rules say it more exactly. A subtype must not **ask for more** (the parent refunds any amount, the child at most 100). It must not **deliver less** (`Save` returns, but did not save). And it must not surprise the caller with **new kinds of exceptions**.
:::

::: mistakes
- **Inheriting in order to save some lines.** You also inherit all promises.
- **Writing the exception into the documentation.** The loop that was written years ago does not read it.
- **Testing the subclass only with its own tests.** Run the tests of the parent on it. If they fail, it is not a real subtype.
:::

## Quick check

{{ask ch8-4}}

## Explain it yourself

{{tell ch8-4}}
