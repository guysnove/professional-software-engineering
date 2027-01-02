---
chapter: 24
lesson: 5
needs:
  - "24.2 artifacts"
  - "23.11 settings"
---

# Build it once

A baker lets you taste a piece of cake. Delicious. You order it for the wedding. On Saturday, the baker brings a cake. “The same recipe”, he says. “Baked fresh today.” Is it the one that you tasted? The flour was different, the oven was hotter, and his assistant was ill. You would have preferred the one from which you had eaten.

## The same files for everybody

::: rule Build once, deliver many times
The program is built **one** time. Exactly these files are tried out, and exactly these files go to the users. Only the **settings** are different.
:::

Whoever builds it a second time for the users delivers something that nobody has tried out. In between, a package may have been updated, or the compiler.

{{fig ch24-once | One package goes to the trial server and then, unchanged, to the real one. Each gets its own settings | One package. Two places. Two sets of settings.}}

## Is it really the same one?

Files can be damaged on the way, or exchanged. So we calculate a *checksum*: a fingerprint of the content. If a single character changes, everything about it changes:

{{code 24/Checksum/Program.cs 4-11}}

{{output checksum}}

When building, we write it down. Before putting it on a server, we calculate it again. If the two do not match, nothing is delivered.

{{sim seal}}

## Places

| Place | What for | Whose data? |
|---|---|---|
| Your computer | Building | Invented |
| The build server | Checking. Is thrown away afterward | Invented |
| *Staging* (the trial server) | As similar to the real one as possible: the same files, the same kind of server | Invented. **No** copy of real data |
| *Production* (the real one) | The users | Real |

## And the settings?

What differs from place to place does not belong into the package, but into the environment (20.7). GitHub can store settings for each place, and secrets separately, encrypted. A job gets them only if it names the place. And for the real one, you can demand that **a person says yes** first.

::: example “But it did work on staging”
On the trial server, there were 20 tasks. On the real one, 200,000. On the trial server, the mail server was a folder. So staging is never completely the same. The question is: *where* is it different, and do we know it? Write it down. And then use the next lessons, so that a mistake hits few people and is gone quickly.
:::

::: why
Why no real data on the trial server? It would be so practical: real names, real amounts. But there, the rules are looser. Everybody has the password, old versions are running with known holes, and sometimes, e-mails are sent “just to try it out”. To real people. Many embarrassing stories begin exactly like this.
:::

::: mistakes
- **Building again for each place.**
- **`if (server == "production")` in the code.** Then the interesting branch runs for the first time at the users’.
- **A trial server that nobody looks after**, and that has been running with the version of spring.
:::

## Quick check

{{ask ch24-5}}

## Explain it yourself

{{tell ch24-5}}
