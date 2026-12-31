---
chapter: 3
lesson: 5
needs:
  - "3.3 adding and removing at the end of a list is quick"
---

# Stacks

You type “Hello”, make it bold, and type “world”. Then you press Undo. What should disappear? “world”, of course: the last thing you did. Press Undo again, and the bold is gone. Undo always takes the *newest* action. There is a structure that can do exactly this and nothing else.

## Last in, first out

::: rule Stack
A **stack** lets you do two things: put an item on top (**push**) and take the top item off (**pop**). The last item that went in is the first one that comes out.
:::

Think of a stack of plates. You put a clean plate on top, and you take the next one from the top. Both are O(1), because nothing else moves.

{{sim undo}}

Most programs with Undo and Redo use two stacks. Undo moves an action from the first stack to the second, and Redo moves it back. If you do something new after an Undo, the second stack is emptied. The old future does not fit any more.

## Are the brackets right?

In `(a[b]{c})` every bracket is closed correctly. In `(a[b)]` it is not: the round one closes while the square one inside is still open. Counting is not enough here, since both have the same number of opening and closing brackets.

A stack solves it. Push each opening bracket. For each closing one, pop the top and check that the two fit together.

{{code 03/Brackets/Program.cs 7-26}}

::: example Trace the text (a[b)]
| Character | What happens | Stack |
|---|---|---|
| `(` | push | `(` |
| `a` | not a bracket | `(` |
| `[` | push | `( [` |
| `b` | not a bracket | `( [` |
| `)` | pop gives `[`, but `)` needs `(` | **wrong, stop** |
:::

There are three ways to fail, and the code has one line for each: nothing is open (line 18), the wrong kind (line 20), and something is still open at the end (line 23).

{{code 03/Brackets/Program.cs 1-5}}

{{output brackets}}

## Stacks are all around you

- **The Back button** of a browser goes to the page that you visited last.
- **The call stack** of a program: when a method calls another one, the new one goes on top. When it ends, it is taken off. The *stack trace* of an exception prints this stack, with the newest call first.
- **Editors and compilers** check brackets and tags in this way.

In .NET, `Stack<T>` has `Push`, `Pop`, `Peek` (look at the top without taking it) and `TryPop`. `Pop` on an empty stack throws an exception, and `TryPop` gives back `false`.

::: why
Why use a structure that can do *less* than a list? Because the limit protects you. With a list, somebody can remove an item from the middle by mistake. With a stack, the code can only do what Undo needs, and everyone who reads it understands the plan.
:::

::: mistakes
- **Popping from an empty stack.** Check `Count`, or use `TryPop`.
- **Forgetting what is left at the end.** `((` has no wrong closing bracket, but it is not right either.
- **Keeping the Redo stack after a new action.** Then Redo brings back something that no longer fits.
:::

## Quick check

{{ask ch3-5}}

## Explain it yourself

{{tell ch3-5}}
