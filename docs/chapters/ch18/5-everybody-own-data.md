---
chapter: 18
lesson: 5
needs:
  - "18.4 a database for each class"
---

# Everybody brings their own data

In a shared kitchen, somebody has left half an onion on the board. The next person cuts an apple, and the cake tastes strange. He checks his recipe, and it is right. He tries again at home, and it is delicious. Only in the shared kitchen, and only on Tuesdays, does it taste of onion.

## The order decides

Two tests share one database. Look at what happens if we run them twice, and then the other way around:

{{code 18/Shared/Program.cs 1-22}}

{{output shared}}

Nobody has changed a line, and still: green, red, red. Both tests are right. What is wrong is that they live in the same kitchen.

::: rule Own data
Each test creates what it needs, **itself**, with names that nobody else has. And it looks only at **its own** data.
:::

With a random name for each user, the order does not matter any more. Nobody even has to clean up in between.

{{sim kitchentest}}

## Five habits

1. A new user for each test: `ana-7f3c…@example.com`.
2. Count “the tasks of this user”, and not “all tasks”.
3. Do not expect a number: “the first task has number 1” is true only once.
4. Do not rely on another test having run before.
5. If something is created outside (a file, a folder), then with a name of its own, and delete it at the end.

## Side by side

xUnit runs different test **classes** at the same time, and the tests **within** a class one after the other. This is why each class of TaskFlow has its own app with its own file. Then nobody can disturb anybody.

::: example Make the good way the easy way
```csharp
var (ana, email) = await app.NewUserAsync();
```

One line, and you have somebody who is registered, signed in, and unique. If it is this easy, nobody is tempted to share “the test user Ana”.

This helper also checks whether registering has **worked**. If not, the test ends right there. Otherwise, you would get a strange message three lines later, and search in the wrong place.
:::

::: why
Why not simply empty the database before each test? You can do it, and there are tools for it. But then tests cannot run side by side any more, because one would sweep away the data of the other. And it hides the real question: does your program work if other data is there, too? In production, there is always other data.
:::

::: mistakes
- **A `static` variable** in the tests that somebody changes. This is a shared kitchen, too.
- **Switching off running side by side** because “it only works that way”. The mistake is still there, it only sleeps.
:::

## Quick check

{{ask ch18-5}}

## Explain it yourself

{{tell ch18-5}}
