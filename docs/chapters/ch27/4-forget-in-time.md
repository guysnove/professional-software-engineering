---
chapter: 27
lesson: 4
needs:
  - "27.3 a note can be old"
---

# Forget in time

Grandmother has moved. She has told everybody: you, your parents, her friends. Only on the emergency card in your wallet, there is still the old address. You have not thought of it. It will be exactly this card that somebody needs one day.

## The difficult part

Remembering is three lines of code. The art is to know **when a note is no longer right**. There are four ways:

| Way | How | The price |
|---|---|---|
| **Let it run out** | After 30 seconds, it is thrown away | For up to 30 seconds, it may be wrong |
| **Throw it away when something changes** | Whoever changes the price also removes the note | You have to think of **all** places that change it |
| **Put the version into the name** | The note is called `price-v7`. After the change, everybody asks for `price-v8` | You have to know the version |
| **No note at all** | Always ask | Slower, but right |

::: rule Both, and never only one
Throw the note away when something changes, **and** let it run out. The second one catches what the first one has forgotten.
:::

{{sim forget}}

## First change, then forget

The order matters. If you throw the note away *first* and change the price *afterward*, then somebody may come in between. He finds no note, asks, gets the **old** price, and writes it on a new note. Then the price changes. Now the note is wrong, and nobody is going to remove it any more.

The other way around, a tiny gap remains, too: somebody asked just before the change, and writes his note just after you have thrown away the old one. It happens rarely. And this is why the note also has to run out.

## How old may it be?

This is not a question for programmers. Ask those who use it:

- “The number of visitors”: a minute does not matter.
- “Three seats are still free”: a few seconds, and check it **again** when somebody buys.
- “You may see this document”: if somebody is locked out, this should hold at once. Better no note at all.
- “Your balance”: none.

::: example The address of pictures
Look at the source of a modern page. The file for the styles is called `site.k3x9f2.css`. This is the third way: the strange part is a fingerprint of the content. The browser may keep the file for a **year**. If the content changes, the file gets a new name, and the browser fetches it, because it has never seen this name before. Never old, and never asked twice. TaskFlow does this, too.
:::

::: why
There is an old joke among programmers: there are only two hard things, and one of them is throwing notes away at the right time. (The other one is finding good names.) Why is it so hard? When writing the code that **changes** something, you are not thinking of the cache. It is in another file, and somebody else wrote it. So keep both close together, in the same class, if possible. Lesson 9 shows how.
:::

::: mistakes
- **Notes that never run out**, because “we throw them away anyway”.
- **One user, one note, and forgetting the user in the name.** Then Ben sees Ana’s numbers. This is the worst mistake that you can make with a cache.
- **Running out at midnight, all at once.** More about this in lesson 6.
:::

## Quick check

{{ask ch27-4}}

## Explain it yourself

{{tell ch27-4}}
