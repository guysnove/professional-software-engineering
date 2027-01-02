---
chapter: 25
---

# Practice for chapter 25

Four small parts of Docker, and three things to try out.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise built-again}}

{{exercise settings-from-outside}}

{{exercise who-reaches-whom}}

{{exercise start-order}}

## Look inside { #inside }

If you have Docker: start TaskFlow with `docker compose up --build` in the folder `code/taskflow-ch25`. Then find out, without looking into the files: which user does it run as? Where is the database? Is there a compiler in the image? Can you reach the app from your computer without the proxy?

<details class="answer" markdown="1">
<summary>Show the way</summary>

```text
docker compose exec app id                     uid=1654(app)
docker compose exec app ls /data               keys, taskflow.db …
docker compose exec app dotnet --list-sdks     (empty)
curl http://localhost:8080                     the proxy answers, and behind it the app
docker compose ps                              at “app”, there is no open port
```

So no: there is only the way through the proxy.
</details>

## A recipe with four mistakes { #recipe }

```text
FROM mcr.microsoft.com/dotnet/sdk:latest
ENV SHOP__PASSWORD=sunshine11
COPY . .
RUN dotnet restore
RUN dotnet publish -o /out
ENTRYPOINT ["dotnet", "/out/Shop.dll"]
```

Find at least four things that you would change.

<details class="answer" markdown="1">
<summary>Show what we found</summary>

1. The password is in the image. It has to come from outside, and has to be exchanged now.
2. `COPY . .` comes before `restore`. So all packages are fetched again after each change. And without `.dockerignore`, everything gets in.
3. There is only one stage. The compiler and the source code are delivered, too.
4. There is no `USER`, so it runs as administrator.
5. `latest`: which version is this? Next year, it is a different one.
6. And `restore` without `--locked-mode`.
</details>

## What would be gone? { #gone }

Think of a program that you use or that you have built. Imagine that its server burns down tonight. Which three things could you not simply install again? Where are they, and when did somebody last check whether you can put them back?

<details class="answer" markdown="1">
<summary>Show what people often forget</summary>

- The database. Most people think of it.
- Files that users have uploaded. They are often next to it, and not in the backup.
- The settings of the server, and the keys. They are in the head of somebody, or on the server that has just burned down.
- The backup itself, if it was on the same disk.
</details>
