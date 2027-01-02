---
chapter: 25
lesson: 9
needs:
  - "25.3 the recipe"
  - "25.7 the volume"
  - "20.6 a limit for signing in"
---

# TaskFlow: a recipe that nobody had ever cooked

TaskFlow has had a Dockerfile since the first book. At the top, there was an honest note: “Not built for this book. Try it out.” For many chapters, it was lying there and looked good. Two stages, a volume, not as administrator. All correct. Today, we built it for the first time.

## First finding: it starts, and is gone

Building: no error. Starting: also no error. And then `docker ps` shows nothing. `docker logs` says:

```text
SQLite Error 14: 'unable to open database file'.
```

Our old friend from the exercise (23.9). But this time, the folder is there! We looked:

```text
> id                         uid=1654(app)
> ls -ld /data               drwxr-xr-x  root root  /data
```

TaskFlow runs as the user `app`. The folder belongs to `root`. So `app` may look into it, but not write. Two good decisions, which did not fit together: “do not run as administrator”, and “put the data into a volume”. One line was missing between them:

{{code taskflow-ch25/Deploy/Dockerfile 25-28}}

## Second finding: one for all

Then TaskFlow was running behind the proxy. Everything green, all five questions of the smoke test ok. And then we typed the wrong password a few times, on purpose:

```text
200 200 200 200 200 429 429
```

After five tries, it says “too many”. Very good, exactly as it should be (20.6). Then we tried it **from another computer**:

```text
429 429
```

Blocked at once. Somebody who had not done anything! Why? TaskFlow counts for each address. But behind the proxy, *all* visitors come from the same address: that of the proxy. The proxy tells it who is really asking, in a header. TaskFlow did not believe it, because it trusts only a proxy on the **same computer**. In a container, the proxy is a different one.

So a single person who mistypes five times each minute could have locked out **everybody**. The repair is a setting: this network may be believed.

{{code taskflow-ch25/compose.yaml 9-9}}

{{sim lockedout}}

And why not simply believe everybody? Because then an attacker writes a new invented address into the header each time, and has as many tries as he wants. The test checks both: our proxy is believed, a stranger is not.

::: rule What has never run does not work
Each file that describes how something runs is a **guess** until somebody has run it: recipes, backups, the way back, instructions.
:::

247 tests, and a new job in the build that starts everything together and asks the five questions, each time.

::: example Who would have thought of it?
Not one of 243 tests had found these two. They all run without a container, without a proxy. They were not bad tests. They simply looked at another world. So ask now and then: “In which world do my tests live, and how is the real one different?”
:::

::: why
Is it not embarrassing to write this down? A little. But the note “not built” was the most valuable line of the whole file. It said openly: this is a guess. Without it, somebody would have relied on it on a Friday evening. If you have not tried something out, **say so**. This is not a weakness. It saves somebody else half a night.
:::

::: mistakes
- **Running as administrator, because then it works.** Yes. For the burglar, too.
- **Believing all headers from outside.**
- **Testing only the parts**, and never everything together.
:::

## Quick check

{{ask ch25-9}}

## Explain it yourself

{{tell ch25-9}}
