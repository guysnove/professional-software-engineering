---
chapter: 25
lesson: 3
needs:
  - "25.2 image and recipe"
---

# The workshop stays behind

Somebody builds a chair for you. What is delivered is the chair. Not the saw, not the glue, not the sawdust, and not the drawing with all the notes. You would be surprised if all of this were standing in your living room.

## A recipe with two stages

The recipe of TaskFlow has two parts. In the first one is the SDK: the compiler, and everything that is needed for building.

{{code taskflow-ch25/Deploy/Dockerfile 3-5}}

Then come the packages and the code, and at the end:

{{code taskflow-ch25/Deploy/Dockerfile 18-19}}

Now the second part begins **anew**, from a much smaller image that can only *run* programs:

{{code taskflow-ch25/Deploy/Dockerfile 21-24}}

`COPY --from=build` fetches only the finished files. The rest of the first part is thrown away.

| Word | What it does |
|---|---|
| `FROM` | Which image do we begin with? |
| `WORKDIR` | In which folder do we work from now on? |
| `COPY` | Take files from outside into the image |
| `RUN` | Run a command **while building** |
| `ENV` | A setting that holds if nobody says anything else |
| `USER` | Who runs the program? |
| `ENTRYPOINT` | What is started **when the container starts** |

::: rule Two stages
Build in a large image, and deliver in a small one. What you do not need for running does not belong into the box.
:::

## What is the difference?

We built TaskFlow both ways:

| | In one stage | In two |
|---|---|---|
| Size on the disk | 2 GB | 404 MB |
| Our source code is in it | Yes | No |
| The compiler is in it | Yes | No |
| Who runs it | The administrator | The user `app` |

If somebody breaks into the left one, he finds tools, our code, and has all rights. In the right one, he finds very little.

{{sim suitcase}}

::: example What is not sent along at all
When building, Docker first takes your whole folder: also `.git`, old builds, the database of your experiments, and the file `.env` with your passwords. In a file named `.dockerignore`, you write down what should stay out. It works like `.gitignore`. Look into it before you build for the first time. A `COPY . .` takes everything that is there.
:::

::: why
Does the size matter? Disks are cheap. But the image is sent over the network, to each server, at each delivery. Four hundred megabytes are there quickly, and two gigabytes are not. More important is the second reason: each program in the image is one that can have a hole, and that somebody has to keep an eye on. What is not there does not have to be repaired.
:::

::: mistakes
- **`RUN` and `ENTRYPOINT` mixed up.** One happens while building, the other when starting.
- **Installing tools “for later, if something happens”.** You can look at the logs without them.
- **Starting with a small image at any price.** There are some that do not even contain a shell. Good for the professional, unpleasant for the first time.
:::

## Quick check

{{ask ch25-3}}

## Explain it yourself

{{tell ch25-3}}
