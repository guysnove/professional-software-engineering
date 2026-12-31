---
chapter: 8
lesson: 8
needs:
  - "8.4 inheriting also means inheriting promises"
  - "8.6 hand in the parts"
---

# Wrap it, do not inherit it

It is raining, and you want a waterproof coat. You could breed a sheep with waterproof wool. Or you put a raincoat over the one that you have. The raincoat works over any pullover, and when the sun comes out, you take it off. Many programmers breed sheep.

## Is a, or has a?

The shop sends mails and text messages. Now it wants to write each message into a log. With inheritance, you get `LoggingMailNotifier`, which *is a* mail notifier. For text messages you need `LoggingSmsNotifier`, with the same code again. Then somebody wants both, with a log…

::: rule Composition over inheritance
**Inheritance:** a class *is a* kind of another one. **Composition:** a class *has* another one and uses it. If both are possible, composition is usually the better choice.
:::

With composition, two small classes are enough:

{{code 08/Wrap/Program.cs 5-27}}

`Logged` has another notifier inside, no matter which one. It writes a line and passes the call on. `All` has several inside and looks like one. Now combine them as you like:

{{code 08/Wrap/Program.cs 1-3}}

{{output wrap}}

{{sim wrap}}

## Count the classes

Three kinds of message, each with or without a log, each with or without a quiet time at night.

- **Inheritance:** 3 × 2 × 2 = 12 classes. A fourth kind makes 16.
- **Composition:** 3 kinds + 2 wrappers = 5 classes. A fourth kind makes 6.

## When inheritance is right

- A **framework** asks for it: each controller in TaskFlow inherits from `Controller`.
- It really *is a* special kind and can keep all promises, such as your own exception class.
- One class describes the steps, and a subclass fills in one small part.

Keep it flat. One level is normal. Three levels are a reason to stop and think.

::: example What do you choose?
A `CountingList` should count how often something was added. Inherit from `List<T>`? Then it also has `Insert`, `AddRange` and `Clear`, and you must count in all of them, or your number is wrong.

With composition, your class *has* a list and offers only `Add`. There is one place to count.
:::

::: why
What is so risky about inheritance? The subclass depends on how the parent works *inside*. In the example, does `AddRange` call `Add` for each item? If the parent changes this one day, your count is wrong, although you did not touch your class. With composition, you use only what the other class shows to everybody.
:::

::: mistakes
- **“I need three methods of this class, so I inherit from it.”** Put it into a field.
- **A base class called `BaseService`** with everything that somebody may need one day.
- **Wrapping five times** what could be written in one line. This can be too much as well.
:::

## Quick check

{{ask ch8-8}}

## Explain it yourself

{{tell ch8-8}}
