---
chapter: 25
lesson: 8
needs:
  - "25.6 names in the network"
  - "25.7 volumes"
---

# One command for everything

An orchestra without a conductor. Everybody can play, but who begins? Somebody has to say: first the drums, then the strings, and the singer only when all others are ready.

## Everything in one file

Until now, we have typed a lot: create a network, a volume, start the app with four settings, wait, start the proxy with a file and a port. Nobody remembers this. *Docker Compose* has it all in one file:

{{code taskflow-ch25/compose.yaml 2-16}}

And the second service:

{{code taskflow-ch25/compose.yaml 18-25}}

Then:

```text
docker compose up --build        builds, starts, connects everything
docker compose logs -f app       what does the app say?
docker compose down              away with it. The volume stays
```

::: rule The system is in a file
Which parts there are, how they are connected, and in which order they start is written in **one file**, in the repository, next to the code.
:::

## Who waits for whom?

`depends_on` alone only means: start it *afterward*. But “started” is not “ready”. A database needs a few seconds until it answers. This is why `condition: service_healthy` is there: only when the app answers `Healthy` does the proxy begin.

{{sim orchestra}}

And still, each program should be able to bear it if another one is not there for a moment. Because it also happens in the middle of the day, and then no Compose is waiting (16.7).

::: example A strange health check
Look at the line with `test:` in the first box. It looks like a cat has walked over the keyboard. What does it do? It asks `/health` without `curl`, because `curl` is not in the image, and we did not want to put it in only for this. We had a choice between a strange line and one more program in each image. It is a compromise, with a comment next to it. You may decide differently.
:::

## And in the large world?

Compose takes care of **one** computer. If you have fifty containers on ten computers, and if one of them breaks down at night, somebody has to start its containers somewhere else. Programs like *Kubernetes* do this. They are powerful, and they are a full-time job. Take the smallest thing that solves your problem. For TaskFlow, this is one computer, and Compose.

::: why
Is this only good for starting quickly? It is also a **document**, and one that is right, because it is being run. In Chapter 23, we drew a picture: browser, proxy, app, database. This file says the same. If you come to a new project, look for `compose.yaml` first. In two minutes, you know which parts it has.
:::

::: mistakes
- **Passwords in `compose.yaml`.** Put them into a file `.env` that is not in Git, and an example next to it: `.env.example`.
- **`down --volumes` on the wrong computer.**
- **A Compose file for trying out, and something completely different on the server**, which nobody has ever compared.
:::

## Quick check

{{ask ch25-8}}

## Explain it yourself

{{tell ch25-8}}
