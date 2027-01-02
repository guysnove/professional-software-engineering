---
chapter: 25
lesson: 0
---

# 25. Containers and Deployment Environments

Our script from the last chapter copies TaskFlow to a server and starts it. But who has installed .NET there? Which version? Who created the folder for the data, and whom does it belong to? All of this is written nowhere. It is in the head of somebody who did it once, on a Tuesday in spring.
{ .lead }

In this chapter, we pack not only the cake, but the whole kitchen. A *container image* contains the program **and** everything around it, built from a recipe, the same on each computer. And when we built the recipe of TaskFlow for the first time, we found out that it had never worked.

## What you will be able to do

- Explain what a container is, and what it is not
- Write a recipe that is small, quick and safe
- Connect several containers, and understand why `localhost` is a trap
- Keep data when the container is thrown away
- Start a whole system with one command
- Find out what is hidden in the layers of an image

## What you need

Settings from outside (20.7), “build once” (24.5), and a little courage in the terminal. To try it out, you need [Docker](https://docs.docker.com/get-started/get-docker/). You can also read along without it: all results here are real.

{{lessons}}
