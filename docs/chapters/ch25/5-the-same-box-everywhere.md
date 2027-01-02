---
chapter: 25
lesson: 5
needs:
  - "24.5 only the settings differ"
  - "23.11 the page about the settings"
---

# The same box everywhere

A rented apartment with furniture. In each city, it is the same model: bed, table, lamp. What is different is the name on the door, the key, and the Wi-Fi password. Nobody builds a new house because somebody with another name moves in.

## Settings come when it starts

::: rule One image, and settings from outside
The image contains **no** setting that holds only for a certain place. They are passed in when the container starts.
:::

```text
docker run -e TaskFlow__SiteName="TaskFlow (trial)" taskflow
docker run -e TaskFlow__SiteName="TaskFlow"         taskflow
```

The same image, two places. `-e` sets a variable of the environment. The two underscores stand for the colon: `TaskFlow__SiteName` is the setting `TaskFlow:SiteName` from `appsettings.json`. What comes from outside wins.

## Who wins?

| From weak to strong | Good for |
|---|---|
| The default in the code | What is almost always right |
| `appsettings.json` | What we want for TaskFlow |
| `ENV` in the recipe | What is right **in the container**: the port, the folder `/data` |
| `-e`, or `environment:` in the next lessons | What is different from place to place |
| A secret store of the server | Passwords |

{{sim whowins}}

## If something is missing

What should a program do if an important setting is missing? It should **stop, at once and aloud**, and say which one. Not guess. In Chapter 23, we taught TaskFlow to say: “The folder for the database does not exist: … Create it, or correct the setting.” With containers, this is worth even more. You cannot quickly look inside, because it has ended already. All you have is its last sentence.

::: example `ENV PASSWORD=…`
Never put a secret into the recipe. Not with `ENV`, and not with `ARG` either. Both are written down in the image, and whoever has the image can read them, with one command: `docker history`. More about this in lesson 10.
:::

::: why
Why not one image for each place: `taskflow-trial`, `taskflow-real`? Then you have tested one, and delivered another one. Somewhere in between is the difference that nobody has looked at. With one image and a list of settings, the difference is *exactly* this list. You can print it, put it side by side, and read it.
:::

::: mistakes
- **Building again to change a setting.**
- **Different behavior through the back door:** `if (Environment.MachineName == "server2")`.
- **A setting that has no effect, because it is misspelled.** `TaskFlow_SiteName` with one underscore is not wrong for anybody. It is simply not read by anybody.
:::

## Quick check

{{ask ch25-5}}

## Explain it yourself

{{tell ch25-5}}
