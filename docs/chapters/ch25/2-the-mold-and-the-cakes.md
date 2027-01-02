---
chapter: 25
lesson: 2
needs:
  - "25.1 what a container is"
  - "24.6 a name can be moved"
---

# The mold and the cakes

You have a cookie cutter in the shape of a star. With it, you make twenty cookies. You can decorate one of them, break it, eat it. The cutter does not change. And if you need another star, it looks exactly like the first one did at the beginning.

## The words

| Word | What it is | You know it as |
|---|---|---|
| *Image* | The files, and how to start them. Never changes | A class |
| *Container* | An image that is running, or has run | An object |
| *Dockerfile* | The recipe for an image | The source code |
| *Registry* | A place from which images can be fetched | NuGet |
| *Volume* | A place for data, **outside** of all containers | A file on the disk |

::: rule One image, many containers
The image stays as it is. What a container writes is in **its own** thin layer, and disappears together with it.
:::

## The most important commands

```text
docker build -t taskflow .             makes an image from a recipe, and calls it “taskflow”
docker run -d -p 8080:8080 taskflow    starts a container from it, in the background
docker ps                              what is running? (-a: also what has ended)
docker logs 3f2a                       what has it said?
docker exec -it 3f2a bash              look around inside
docker rm -f 3f2a                      away with it
```

`3f2a` is the beginning of its number. And `-p 8080:8080` opens a door: the first number is on **your** computer, the second one is **inside**.

{{sim cookies}}

## Names and numbers

`mcr.microsoft.com/dotnet/aspnet:10.0` is the name of an image. First where it is, then what it is called, then the *tag* after the colon. You know the trouble with names (24.6): `10.0` means something else today than next month, because Microsoft repairs holes in it. This is useful, and a little dangerous.

If you have to know exactly which one it is, there is its fingerprint, the *digest*:

```text
mcr.microsoft.com/dotnet/aspnet@sha256:482bca7e7729e4a3231f67968b91a9ae…
```

It belongs to exactly one image, forever. So: **build** with the name, so that you get the repairs, and **deliver** with the fingerprint, so that what was tested is what runs.

::: example “But it was running a moment ago!”
You start a container, and `docker ps` shows nothing. It has ended already. A container lives as long as its main process. So look with `docker ps -a`, and then ask it: `docker logs`. In nine of ten cases, the answer is there: a setting is missing, or a folder does not exist.
:::

::: why
Why can you not simply change something in a running container? You can. And it even works, until somebody starts a new one. Then the change is gone, and nobody knows that there ever was one. It is the “I quickly changed it on the server” of the old days. If something has to be different, change the **recipe**, build a new image, and throw the old container away.
:::

::: mistakes
- **Mixing up image and container.** “I deleted the container. Why is the image still there?”
- **The tag `latest`.** It does not mean “the newest”. It only means “nobody wrote anything”.
- **A hundred ended containers.** Start with `--rm`, then they clean up after themselves.
:::

## Quick check

{{ask ch25-2}}

## Explain it yourself

{{tell ch25-2}}
