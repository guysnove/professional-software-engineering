---
chapter: 25
lesson: 4
needs:
  - "25.3 the steps of a recipe"
---

# What rarely changes comes first

You are making a cake with three layers. The top one has not turned out well. No problem: you take it off and make a new one. But if something is wrong with the **bottom** one, you have to do everything again that is on top of it.

## Each step is a layer

An image consists of layers, one for each step of the recipe. Docker keeps them. When you build again, it asks at each step: “Has anything changed that goes in here?” If not, it takes the old layer. But from the **first** changed one on, everything above it is done anew.

Here are two recipes for the same image:

{{code 25/Layers/Program.cs 1-9}}

{{output layers}}

In the clumsy one, all files are copied first, and then the packages are fetched. So if you change a single letter in your code, all packages are fetched again. Each time.

::: rule From rare to often
At the top of the recipe is what **rarely** changes, and at the bottom what changes **often**.
:::

{{sim cakelayers}}

## In TaskFlow

This is why this strange list is in our recipe, before the code is copied:

{{code taskflow-ch25/Deploy/Dockerfile 6-13}}

It copies only the files that say **which packages** we need. These change once a week, when the robot comes (24.6). The code changes ten times a day.

We measured it. The first build: 34 seconds. Then one line of code was changed, and we built again: 17 seconds. The package step said `CACHED`.

::: example And `--locked-mode`?
Together with the project files, we copy the lists with the exact versions, and the image is built with exactly these. In the recipe from the first book, they were missing. Docker built without complaint, with “at least this version”. So in the image, there could have been other packages than in the tests. Nobody would have noticed it. Two places that must fit together, and nobody who compares them: you know this by now (7.4).
:::

::: why
Is there a danger in it? Yes. `RUN apt-get update` is also a step. Docker sees: the text has not changed, so it takes the layer from March. With all the holes that have been repaired since. So now and then, build everything anew, with `--no-cache --pull`. On a fresh build server, this happens by itself.
:::

::: mistakes
- **`COPY . .` as the first line.** It is in many examples on the Internet.
- **Forgetting a new project in the list.** TaskFlow has a test for it now. Otherwise, only `docker build` would notice it.
- **Twenty single steps** for what belongs together.
:::

## Quick check

{{ask ch25-4}}

## Explain it yourself

{{tell ch25-4}}
