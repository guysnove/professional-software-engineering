---
chapter: 25
lesson: 1
needs:
  - "24.5 build once"
  - "23.4 word for word"
---

# The kitchen in a box

A food truck comes to a party. It brings everything along: stove, knives, water, spices. The host only needs a parking space and a power socket. It does not matter to him what is cooked. And the cook does not care whether there is a whisk in the host’s drawer.

## Three ways to deliver

| | You deliver | What must be right at the other end |
|---|---|---|
| Files (24.9) | The cake | The .NET version, the folders, the users, the settings of the system … |
| A *virtual machine* | A whole house with a kitchen | Almost nothing. But it is large and slow to move |
| A **container** | The food truck | Something that can start containers |

::: rule Container
A **container** is a normal process that is fenced in: it sees its **own** files, its **own** network and its **own** processes. It shares the core of the operating system with the computer.
:::

A virtual machine pretends to be a whole computer, with an operating system of its own. It takes a while until it has started, and has a size of several gigabytes. A container does not have to start any system, because it is already running. TaskFlow is ready about three seconds after `docker run`, and most of that time is its own first start.

{{sim truck}}

## What you get out of it

- **The same everywhere.** What ran on the build server runs on the real one, with the same libraries.
- **Side by side.** One program needs .NET 8, the other one .NET 10. They do not notice each other.
- **Gone without a trace.** You want to try out a database? Start it, play, throw it away. Your computer is as clean as before.
- **A new colleague** types one command and not thirty.

::: example Linux inside
Containers of this kind contain Linux. Then how does it work on Windows or on a Mac? *Docker Desktop* quietly starts a small virtual machine with Linux, and the containers run in there. You hardly notice it. But now you know why it says so if it does not start: “virtualization is not enabled”.
:::

::: why
Is a container a safe wall? It is a good fence, and not a wall. All containers use the same core of the system. If there is a hole in it, somebody may get out. So people who do not trust each other at all should not put their programs onto the same computer in containers only. For your own programs next to each other, the fence is fine, above all if nobody inside is the administrator (25.9).
:::

::: mistakes
- **Treating a container like a small server:** logging in, installing something, changing a file. At the next start, all of it is gone.
- **Everything in one container:** program, database and mail. One container, one job.
- **Containers because everybody has them.** Copying files and starting them is fine for many programs.
:::

## Quick check

{{ask ch25-1}}

## Explain it yourself

{{tell ch25-1}}
