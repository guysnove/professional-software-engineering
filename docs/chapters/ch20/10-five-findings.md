---
chapter: 20
lesson: 10
needs:
  - "20.2 a threat model"
  - "14.9 look and write as one unit"
---

# TaskFlow: five findings

We drew TaskFlow with its borders, and went through the six kinds of dangers. For each one, we wrote a test in which somebody tries it. Thirteen of these tests were green at once: TaskFlow was already protected, and now it stays like this. The others were red.

## F-1: Two administrators

“The first account becomes the administrator.” This rule is from the first book. Now ask like an attacker: what if **two** people are the first ones, in the same moment?

```text
RED   TwoFirstUsers_AtOnce_OnlyOneIsTheAdministrator
      Expected: 1     Actual: 2
```

`AccountService` *looked* whether there is an account, then calculated the slow password hash, and then *wrote*. In between lies almost an eternity. You know this pattern since Chapter 14: look, wait, write. Only this time, it is not a counter that is wrong. It is a stranger who sees all accounts.

Who could do this? Somebody who watches when new programs are switched on, and is there in the same second. This is unlikely. But it costs him nothing to try.

The repair: looking and writing are one unit.

{{code taskflow-ch20/TaskFlow.Infrastructure/Data/EfAccountStore.cs 11-31}}

## The others

| | Finding | Repair |
|---|---|---|
| F-2 | Titles, names and searches stood in the log | Only numbers |
| F-3 | A title could forge lines in the log | A rule for all texts from outside |
| F-4 | The check for packages never failed | It stops the build now |
| F-5 | There was no safe place for the password of a mail server | User secrets, a file on the server, and a test |

The rule for F-3 is small, and stands on each text that comes from outside:

{{code taskflow-ch20/TaskFlow.Application/Models/PlainTextAttribute.cs 7-16}}

And F-5? TaskFlow had no password yet. But one day, somebody will need one, will be in a hurry, and will write it into `appsettings.json`. So we built the right way *before*, and a small test that searches the settings for it. We tried it out with `hunter2`, and it was red.

::: rule A finding becomes a test
Each danger from your list gets a test that tries it. Green: it stays protected. Red: a finding. Then repair it, and the test stays as a guard.
:::

{{sim review}}

## And the neighbors

While we were working on the texts from outside, we remembered Chapter 18: “  a  ” as a title. We had repaired it for tasks. And for the names of projects? And for steps? The same mistake, still there. Now it is gone there, too. After each finding, look left and right.

::: example What we have accepted
The document `docs/security/threat-model.md` also contains three things that we did **not** repair: registering tells whether an address is taken, Ana can be locked out by others for five minutes, and there is no second factor. For each, it says why, and when we will look at it again.
:::

::: why
Is TaskFlow secure now? Nobody can say this. We can say: these dangers we have thought of, these tests watch over them, and these three we know about. It is the same as with other mistakes: a test shows what was asked. Somebody with other eyes will find more. So there is now a file `SECURITY.md` that says where such a person can turn to.
:::

::: mistakes
- **Doing it once.** With each new border, the list begins anew.
- **Talking about a hole in public** before it has been repaired.
- **Being offended** if somebody finds something. He has done you a favor.
:::

## Quick check

{{ask ch20-10}}

## Explain it yourself

{{tell ch20-10}}
