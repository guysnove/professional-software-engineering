---
chapter: 24
lesson: 6
needs:
  - "20.8 packages with holes"
  - "24.5 the same files"
---

# Exactly this one

You order “a blue shirt, about size M”. Each time, a slightly different one comes. It usually fits. One day, it does not, and you wonder what you have changed. Nothing. Somebody else has changed what “about M” means.

## Three things that you did not write

Your program is made of more than your code:

| | If you do not watch out | Exactly |
|---|---|---|
| The SDK, which builds it | “10.0.x”: whatever is newest today | `global.json` says which one |
| The packages | At least 10.0.16 | `packages.lock.json`: this version, with this checksum |
| The ready-made steps of the workflow | `@v7`: a **name** that somebody can move | The full id of a commit. Nobody can move it |

::: rule Write down the exact version
What has been tested together is written down exactly, **with a checksum**. If anything is different, the build stops.
:::

An entry of the second kind looks like this:

{{code taskflow-ch24/TaskFlow/packages.lock.json 5-9}}

“Requested” is at least 10.0.16. “Resolved” is what we really got. And the `contentHash` is the fingerprint. If somebody exchanged the package on the server, it would not match any more. With `dotnet restore --locked-mode`, the build server takes exactly this, or nothing.

And in the workflow:

{{code taskflow-ch24/.github/workflows/ci.yml 21-22}}

The long number is the commit. Behind it, as a comment for people, the name.

{{sim pinned24}}

## And who updates it?

What is written down exactly also stays **old**, including all holes that are found in it. So you need the opposite, too. A robot named *Dependabot* looks each week whether there is something newer, and opens a pull request. Then everything happens as with any other change: the tests run, somebody looks at it, merge.

::: idea Stand still, and move on purpose
Nothing changes **by itself**. And it changes **often**, in small steps, where you can see it.
:::

::: example A rule that did not hold for everybody
In its settings, you can tell Dependabot: “No large steps, please. We decide about them ourselves.” In our file, this rule is under `nuget`. Under `github-actions`, it is not. So there, large steps are suggested, too. Is this right? For us, yes: these steps are small, and the tests show at once whether they work. But you only notice it if you read the file slowly. Rules often hold for fewer things than we think.
:::

::: why
Is this not exaggerated for a small project? Without it, the following happens at some point: on Monday, the build is green. On Tuesday, it is red. Nobody has changed anything. You spend half a day looking at your own code. With exact versions, one thing is certain: if something is different, **we** changed it, and it is in the history.
:::

::: mistakes
- **Ignoring the lock file in Git.** It belongs in there.
- **Exact, and then forgotten for three years.**
- **Approving the pull requests of the robot without tests**, because “it is only a robot”.
:::

## Quick check

{{ask ch24-6}}

## Explain it yourself

{{tell ch24-6}}
