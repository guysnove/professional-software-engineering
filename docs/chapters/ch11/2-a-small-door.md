---
chapter: 11
lesson: 2
needs:
  - "11.1 design is who knows what"
  - "8.5 ask for little"
---

# A small door to a large room

A coffee machine has one button. Behind it, water is heated, beans are ground, and pressure is measured. You press, and you get coffee. Now imagine a machine with twelve buttons that you must press in the right order. It contains less, and it asks more of you.

## Module

::: rule Module
A **module** is a part of a program with one purpose, a small door for the others, and everything else kept inside.
:::

How large is it? That depends. It can be a class, a folder with its own namespace, a whole project, or a program that runs by itself. In TaskFlow, each folder is a module.

Five questions show whether it is a good one:

1. **One purpose?** Can you say it in one sentence, without “and”?
2. **Small door?** How many of its classes do the others really need?
3. **Does it hide a decision?** What could you change inside without anybody noticing?
4. **Few connections?** Which other modules does it use, and why?
5. **Can you test it alone?**

If the answer to the third question is “nothing”, then it is only a folder.

## Deep and shallow

John Ousterhout suggests a picture: the width is the door, and the depth is what the module does for you.

{{sim deep}}

- **Shallow:** open the file, set the mode, write, flush, close. Five calls, in the right order, and each caller must know it.
- **Deep:** `File.WriteAllText(path, text)`. One call, and all of this happens.

Try to build modules with a small door and much behind it.

::: example How deep is our `Notifier`?
One method: `NotifyAsync(message)`. Behind it are the check for news that was already sent, the wishes of the user, all channels, and errors. Nobody outside has to know about these.

This is quite deep. Whoever wants to send something learns one method.
:::

::: why
Does this not contradict Chapter 7, which asked for *small* methods? No. Inside, the module may consist of many small classes and methods. It is the **door** that should be small. A hundred small classes that all stand open are not a module but a pile.
:::

::: mistakes
- **Folders by kind:** `Interfaces`, `Helpers`, `Enums`. Nothing in there has a purpose in common.
- **Everything is `public`**, because the tool writes it like that. Then there is no door.
- **One class for each tiny thing, each with a door of its own.** The work is then moved to the callers.
:::

## Quick check

{{ask ch11-2}}

## Explain it yourself

{{tell ch11-2}}
