---
chapter: 25
lesson: 7
needs:
  - "25.2 a container disappears with its layer"
  - "24.9 the data belongs to no version"
---

# What stays when the box is gone

You are staying in a hotel room. You may move the chairs and scatter your things all over. The next morning, after you have left, everything is back in its place, and what you forgot is gone. What is important to you does not belong into the room. It belongs into the safe at the reception.

## The hotel room

What a container writes is in its own layer. If it is removed, the layer is gone. And containers are removed **all the time**: at each new version.

::: rule Volume
Data that has to stay goes into a **volume**: a place that lives outside of all containers, and is hung into one of them.
:::

We tried it out with TaskFlow. Register, sign in, and then throw the container away and start a new one:

| | Afterward |
|---|---|
| New container, **same volume** | Still signed in. All there |
| New container, **volume deleted** | Please sign in. Nobody knows Ana |

Notice the first row. Ana did not even have to sign in again. In the volume is not only the database, but also the folder with the **keys** for the sign-in. If you forget those, all data is still there, but after each delivery, everybody is signed out.

{{sim room25}}

## A database in a container?

| Where | Does it make sense? |
|---|---|
| On your computer | Yes! Exactly the version that you need, and a fresh one at any time |
| For tests on the build server | Yes. It is thrown away afterward anyway |
| For real data | Possible, if you take care of it: reliable disks, backups, updates. Many teams prefer to pay somebody who does nothing else |

This is also the answer to a question from Chapter 18. There, we wanted to test with the **same kind** of database as the real one. With SQLite, this is easy, it is only a file. With a large database server, a container is the way: start it before the tests, throw it away afterward. For .NET, there is a library for this, *Testcontainers*.

::: example A backup is something else
A volume survives the container. It does not survive a broken disk, and not the command `docker compose down --volumes`. So you also need copies, in another place. And here comes the question that embarrasses many teams: when did you last **put one back**? A backup that nobody has ever put back is a hope.
:::

::: why
Why does a container forget on purpose? It sounds like a flaw. But this is the reason why everything is so simple: each start is like the first one. Nothing collects over the months. If a container behaves strangely, you throw it away and take a new one. This works only if nothing important is in it. So the forgetting forces you to answer a good question early: *what* is our data, really, and where is it?
:::

::: mistakes
- **Noticing at the first update** that the database was in the container.
- **The same volume for trying out and for real.**
- **Two containers that write into the same SQLite file.** It is not made for this (Chapter 27).
:::

## Quick check

{{ask ch25-7}}

## Explain it yourself

{{tell ch25-7}}
