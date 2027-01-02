---
chapter: 24
lesson: 9
needs:
  - "24.8 the way back"
  - "23.9 the exercise"
---

# TaskFlow: it turns around by itself

In the last chapter, we started TaskFlow with a wrong setting, as an exercise. It was gone until a person noticed it. In the report, it said: “Go back by ourselves if it is not healthy. Chapter 24.” Here we are.

## Each version has a folder

`Deploy/deploy.sh` is a script of about 55 lines. Its idea is in the folders:

```text
taskflow/
  releases/1.1.0/     each version, with its own copy of the settings
  releases/1.2.0/
  current             a sign that points to the one that is running
  data/               the database. It belongs to no version
```

“Delivering” means: copy a folder, move the sign, start, ask. “Going back” means: move the sign back.

{{code taskflow-ch24/Deploy/deploy.sh 47-55}}

Look at the last line. Going back has worked, and the script still reports an **error**. Why? Version 1.3.0 is *not* there. Somebody has to find out the reason. If it were green, nobody would notice.

## Try it out

First 1.1.0, then 1.2.0, and then a 1.3.0 with the wrong setting from the exercise. This is what happened:

```text
> sh Deploy/deploy.sh 1.2.0 …
Running now: 1.1.0
1.2.0 is healthy

> sh Deploy/deploy.sh 1.3.0 …
Running now: 1.2.0
1.3.0 is NOT healthy: Unhandled exception. System.InvalidOperationException:
  The folder for the database does not exist: …/dta. Create it, or correct the setting …
1.2.0 is back, and healthy
```

The whole thing took six seconds.

{{sim deliver}}

## Healthy is not enough

`/health` says that the program is alive and reaches its database. But remember the missing styles (18.10): TaskFlow was perfectly healthy, and looked terrible. So `Deploy/smoke.sh` asks five more questions:

```text
ok       it is alive, and reaches the database
ok       the page for signing in is there
ok       the styles are there
ok       nobody gets in without signing in
ok       the API says no in its own way
```

This is called a *smoke test*. Switch on the new device. Does smoke come out? No? Then we can go on.

::: rule Settings belong to the version
Each version keeps a copy of its settings. So going back also takes back a **wrong setting**, and not only wrong code.
:::

::: example What we found while building it
In the first attempt, the script used the settings from outside. It went back to the old version, with the *new, wrong* setting, and that one did not start, either. In the second attempt, somebody could go back by hand, and the script deleted the folder first that it was just about to copy. We found both because we tried out **going back**, and not only going forward. Practice the way back on a quiet day.
:::

::: why
Does this workflow really run on GitHub? The file is there, checked, and each command in it was tried out here. But TaskFlow lies in this book in many versions, as folders, and GitHub starts only what is in the main folder of a repository. If you copy `taskflow-ch24` into a repository of your own, it starts with your first push. It delivers to a trial computer that is thrown away. A real server comes in the next chapter.
:::

::: mistakes
- **Checking only “does the process run?”.** It can be running and answering nothing.
- **Putting the database into the folder of the version.** Then each delivery begins with an empty one.
- **Green after going back.**
:::

## Quick check

{{ask ch24-9}}

## Explain it yourself

{{tell ch24-9}}
