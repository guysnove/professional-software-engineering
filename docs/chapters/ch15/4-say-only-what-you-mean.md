---
chapter: 15
lesson: 4
needs:
  - "12.5 one thing, several shapes"
  - "15.1 each field is a promise"
---

# Say only what you mean

A friend asks: “How is your new apartment?” You could tell him about the rooms and the view. You would not send him the rental contract with your bank details. But this is what happens if a program simply hands out its own objects, with everything that is in them.

## What a class gives away

{{code 15/Leak/Program.cs 1-13}}

{{output leak}}

Look at the first line: the protected password travels around the world, because it is a property like all others. And look at the third one: somebody has sent `IsAdmin: true` along. Nobody had asked for it. It was taken over, and he is an administrator now.

::: rule A shape of its own
For answers and for requests, write small classes of their own that contain **exactly** what you want to say or accept. They are called **DTO**, *data transfer object*.
:::

{{code 15/Leak/Program.cs 30-31}}

## Four reasons

1. **Nothing leaks.** What is not in the shape cannot get out.
2. **Nothing slips in.** A field `IsAdmin` that does not exist cannot be filled.
3. **You stay free.** You rename a column, and the API does not notice.
4. **No endless chains.** A task has a project, the project has tasks, and they have a project…

{{sim shapes15}}

::: example TaskFlow
`TaskDto` has ten fields: number, title, priority, and so on. There is no `UserId` in it. Whoever asks knows who he is.

But our own list of debts says since this chapter: for *incoming* requests, the API uses the same class as the form. So it has a field `allowDuplicate` that only the form needs. Other programs wonder what it is for. Removing it now would break the promise. It stays, until there is a version 2.
:::

::: why
Is it not annoying to write nearly the same class three times? It is boring. A line for each field, and the compiler helps. Compare it with the alternative: each time somebody adds a property to the class, he has to remember that the whole world will see it. Nobody thinks of this each time.
:::

::: mistakes
- **Hiding single fields** with an attribute such as `[JsonIgnore]`. The next new field is not hidden. Say what goes out, and not what stays in.
- **One shape for reading and writing.** When reading, there is a number. When creating, nobody should send one.
- **Calculations in the DTO.** It carries, and it does not think.
:::

## Quick check

{{ask ch15-4}}

## Explain it yourself

{{tell ch15-4}}
