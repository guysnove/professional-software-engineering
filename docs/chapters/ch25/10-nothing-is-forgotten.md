---
chapter: 25
lesson: 10
needs:
  - "25.4 layers"
  - "20.7 secrets"
---

# Case study: nothing is forgotten

You write something on a sheet of paper, and then put a second, empty one on top. Nobody can see it any more. Gone? You only have to lift the sheet. And whoever gets the whole pile from you gets the lower one as well. An image is such a pile, and some people have hidden their most important keys in it.

## We tried it out

Three lines of a recipe:

```text
FROM …
COPY . /app/
RUN rm /app/.env
```

In the folder, there was a file `.env` with a password. It slipped in with `COPY . .`. Somebody noticed it and deleted it in the next step. We started the image and looked: the file is not there. Everything fine?

Then we saved the image as a file, unpacked it, and looked at the layers one by one:

```text
PASSWORD=sunshine11
```

It took five lines in the terminal. Each step is a layer, and each layer stays as it was. The third one only says: “Do not show this file.”

{{sim peel}}

::: rule What was in a layer stays in it
A secret that was in the image **for one step** is in the image. Deleting it later only hides it.
:::

## It happens all the time

In 2023, researchers at RWTH Aachen University looked at 337,171 images, most of them from a large public registry. In **8.5 percent**, about one in twelve, they found secrets: 52,107 private keys, and 3,158 keys for services. And these were no old, forgotten ones. They found a large number of servers on the Internet whose protection rested on keys that anybody could download.

Nobody had done this on purpose. Most of them had probably just written `COPY . .`.

## What helps

| | |
|---|---|
| `.dockerignore` | What is not sent along cannot slip in |
| Copy **single** folders | And not “everything that is there” |
| Two stages | The first one is thrown away. Only what you fetch out of it gets into the image |
| Secrets when **starting** | And not when building |
| If one is needed for building | `RUN --mount=type=secret`: visible for one step, and in no layer |
| A search program | There are tools that look through images for secrets and holes. Put one into the build |

And if it has happened? **Exchange the secret at once** (20.7). Deleting the image does not help. You do not know who has fetched it already.

::: example And the rest of the image?
The same holds for holes in foreign parts. Our image contains Ubuntu, .NET, and our packages. If a hole is found in one of them, our image still has it, even if we have not changed a line. So it is built anew regularly, also if there is nothing new in TaskFlow. An image is not like wine. It does not get better with age.
:::

::: why
Why does Docker keep the layers at all, if this is dangerous? Because everything else rests on it: the quick building (25.4), and that ten images with the same beginning need the space only once. And because an image can only be the *same* everywhere if nobody can change it afterward. It is the same as with Git, by the way. There, a deleted password is also still in the history.
:::

::: mistakes
- **“It is only an internal registry.”** Internal is what 200 people can read.
- **Secrets as `ARG`.** They are in `docker history`.
- **Searching only the last layer.**
:::

## Quick check

{{ask ch25-10}}

## Explain it yourself

{{tell ch25-10}}

## Source

- M. Dahlmanns and others, [Secrets Revealed in Container Images](https://arxiv.org/abs/2307.03958), RWTH Aachen University, 2023.
