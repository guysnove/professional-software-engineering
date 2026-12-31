---
chapter: 8
lesson: 10
needs:
  - "8.4 keep the promise"
  - "8.8 is a, or has a?"
---

# Case study: promises to millions of strangers

If you make a mistake in the design of your own program, you repair it on Monday. If you make it in a library that millions of programs use, it stays. Two of the best-known class libraries in the world, those of Java and of .NET, have such places. You can try one of them right here.

## Java: a stack that is too open

A stack lets you add and take only at the top. Since its first version, Java has a class `Stack`. It *inherits* from `Vector`, a list that can grow.

So a `Stack` in Java can do everything that a `Vector` can. You can insert something into the middle. You can take something from the bottom. The class cannot prevent it, because it has inherited these methods.

Joshua Bloch, who designed much of Java’s later collections, uses this class in his book *Effective Java* as a warning. A stack is not a vector, so it should not have inherited from it. Today, Java’s own documentation recommends another type, `Deque`.

But `Stack` is still there, and it cannot be repaired. If somebody took these methods away, all programs that use them would stop working.

{{sim openstack}}

## .NET: a list that does not grow

In .NET, an array can be used as an `IList<int>`. This interface promises `Add`. But you know from Chapter 3 that an array cannot grow. So what happens?

{{code 08/FixedList/Program.cs 1-6}}

{{output fixedlist}}

Changing a value works, although `IsReadOnly` says `True`. And `Add` stops with an exception. Does this remind you of something? It is the gift card.

::: example What did .NET do about it?
In 2012, .NET got smaller interfaces, among them `IReadOnlyList<T>`. It promises only reading, and an array can keep this promise honestly.

The old `IList<T>` stayed as it was. Changing it would have broken countless programs.
:::

## What to learn from it

1. **“Is a” in daily language is no reason to inherit.** Ask for the promises.
2. **What you show, you keep.** Everything that is `public` will be used by somebody.
3. **If a class cannot keep a promise, make the promise smaller.**
4. **In your own program, repair it now.** You know all callers. In a library, you do not.

::: rule Public means promised
Each `public` method of a library is a **promise to strangers**. You can add new ones later. Taking one away breaks programs that you have never seen.
:::

::: why
Were these people careless? No. In the first years, nobody knew how these classes would be used, and there was little experience with such libraries. Design mistakes are normal. What matters is how expensive they are to undo. So look longest at the parts that others will build on.
:::

::: mistakes
- **Making everything `public`, “it might be useful”.** Start with `private` or `internal`, and open what is needed.
- **`IList<T>` as a parameter when you only read.** Ask for `IReadOnlyList<T>` or `IEnumerable<T>`.
- **Inheriting from a collection class** to save some typing.
:::

## Quick check

{{ask ch8-10}}

## Explain it yourself

{{tell ch8-10}}

## Sources

- Joshua Bloch, *Effective Java*, third edition, Addison-Wesley, 2018, “Favor composition over inheritance”.
- Oracle, [the documentation of the class `Stack`](https://docs.oracle.com/javase/8/docs/api/java/util/Stack.html), Java 8.
- Microsoft, [`IReadOnlyList<T>`](https://learn.microsoft.com/dotnet/api/system.collections.generic.ireadonlylist-1), .NET API documentation.
