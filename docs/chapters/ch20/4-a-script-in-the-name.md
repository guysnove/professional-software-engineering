---
chapter: 20
lesson: 4
needs:
  - "20.3 value and command apart"
---

# A script in the name

At a wedding, the guests may write something on a board. Somebody does not write a wish, but hangs up a sign: “Gifts please into the car with the open trunk.” It hangs there, between all the friendly words. And because it hangs at *this* wedding, people believe it.

## A name that does something

Somebody registers and gives a strange name. Your page greets him:

{{code 20/Html/Program.cs 3-6}}

{{output html}}

In the first case, the browser does not see a name. It sees a script **from your site**, and runs it, with all rights that your site has. If others see this name, in a comment, for example, it runs in *their* browsers. This is called *cross-site scripting*, XSS for short.

::: rule Encode when it goes out
When you put a text into a page, translate its special characters: `<` becomes `&lt;`. Then the browser **shows** it, and does not run it.
:::

Razor does this by itself for everything with `@`. The only exception is called `@Html.Raw(…)`. Its name should make you suspicious.

{{sim board}}

## A second wall

What if somebody forgets it in one place? TaskFlow sends a header with each page:

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; …
```

With it, the page tells the browser: “Scripts may come only from files of this site. If there is one in the middle of the text, ignore it.” So even a forgotten place would remain harmless in most cases. Two walls.

::: example Why not clean it when it comes in?
We could throw away all `<` and `>` when somebody saves a title. But then nobody could have a task called “Check if a < b”. And a text that is harmless in a page may be dangerous elsewhere: in an e-mail, in a file for Excel, in a log.

What is dangerous depends on where the text **goes**. So encode it there. When it comes **in**, check only whether it makes sense: length, form, no control characters.
:::

::: why
What can a script do on a page? Everything that the user can do there: read tasks, delete them, change the address for e-mails, show a false field for the password. It cannot read the sign-in cookie if this is marked as *HttpOnly*, as ours is. But it does not need to: it is already inside.
:::

::: mistakes
- **`innerHTML = …`** in JavaScript with texts from outside. Use `textContent`.
- **`'unsafe-inline'`** in the header, “because otherwise something does not work”. Then the second wall is gone.
- **Encoding twice.** Then people read `Tom &amp;amp; Jerry`.
:::

## Quick check

{{ask ch20-4}}

## Explain it yourself

{{tell ch20-4}}
