---
chapter: 27
lesson: 5
needs:
  - "27.2 several copies"
  - "27.3 a cache"
---

# Where does the note hang?

On your desk: you see it at once, but nobody else does. On the fridge: the whole family sees it, but you have to walk to the kitchen. On a poster in front of the house: everybody can read it, and you never get it back.

## From near to far

| Place | How quick | Who sees it | Good for |
|---|---|---|---|
| **The memory of the program** | Almost at once | Only this copy | Small things that may be a little old |
| **A common store**, such as *Redis* | One short journey (26.6) | All copies | What all must agree on: counters, limits |
| **The browser** | Immediately, and no request reaches you at all | One person | Pictures, styles |
| **Servers all over the world** (*CDN*) | Near to the user | Everybody | The same files for everybody |

::: rule As near as possible, as common as necessary
The nearer, the quicker. The further away, the more people share it. Choose the nearest place at which it can still be **right**.
:::

{{sim wherenote}}

## What a common store costs

Redis is a small server that does almost nothing other than keep notes, in memory, and very quickly. For several copies, it is often the right answer. But it is also:

- one more program that has to run, be updated and be protected with a password
- a journey over the network for each note
- a new question: what do we do if **it** is not there?

The last one is important. If the cache fails, the program should become *slower*, and not fall over. So: no answer from the cache? Then ask the original.

::: example What you hand out, you cannot take back
If you tell the browser “Keep this for a year”, it does so. If there is a mistake in the file, and its name does not change, then your users have the mistake for a year. You cannot get into their browsers. So give long times only to files whose name changes with the content (27.4). For everything else: short, or “ask me each time whether it is still valid”.
:::

::: why
And what about personal pages? Between you and the user, there may be other servers that also like to keep things. If such a server remembers Ana’s list, and gives it to Ben, this is a data leak, and it has happened to large companies. ASP.NET Core therefore says “do not store” for pages with forms and sign-in. Do not switch this off because a tool complains about it.
:::

::: mistakes
- **Redis for a single copy.** The memory of the program is quicker and is there already.
- **Each copy for itself, although all must agree.**
- **Treating the cache as a database.** It may be empty at any time, and this must not be a loss.
:::

## Quick check

{{ask ch27-5}}

## Explain it yourself

{{tell ch27-5}}
