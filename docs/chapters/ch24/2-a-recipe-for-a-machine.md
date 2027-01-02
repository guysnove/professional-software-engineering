---
chapter: 24
lesson: 2
needs:
  - "24.1 a machine checks each change"
  - "23.4 word for word"
---

# A recipe for a machine

In Chapter 23, the father followed the instructions for the sandwich word for word. Now imagine that he does it each time anybody changes the recipe. In a fresh kitchen, in which there is nothing. He never gets tired, never skips a step, and writes down what he has done. This is a build server.

## The words

With GitHub, this is called *GitHub Actions*. A recipe is a text file in the folder `.github/workflows`.

| Word | In the kitchen |
|---|---|
| *Workflow* | The whole recipe |
| *Trigger* (`on:`) | When does he start? At each push, each night, at the press of a button |
| *Job* | A part of it, in a kitchen of its own |
| *Runner* | The kitchen: a fresh computer, which is thrown away afterward |
| *Step* | A single action: a command (`run:`), or something ready-made by others (`uses:`) |
| *Artifact* | What he puts in the fridge for later: files that are kept |

## The beginning of ours

{{code taskflow-ch24/.github/workflows/ci.yml 1-11}}

It can be read almost like a sentence. At each push to `main`, at each pull request, and if somebody presses the button. The last two lines are about safety: the jobs may **read** the code, and nothing else. If a job is ever taken over by a stranger, he cannot change much.

Then the first job:

{{code taskflow-ch24/.github/workflows/ci.yml 17-31}}

You know each of these commands. You can type each one on your own computer, and this is important: there is no magic that exists only there.

::: rule One job, one fresh computer
Each job begins with **nothing**. What it needs, it must fetch. So nothing that was left over from yesterday can hide a mistake.
:::

{{sim freshkitchen}}

::: example Spaces matter
The language is called *YAML*. It shows by **indenting** what belongs to what, with two spaces for each level. One space too few, and the step belongs to something else, or the file is not valid. A tab is not allowed at all. If something strange happens, look there first. Your editor can help: for VS Code, there is an extension from GitHub that marks such places.
:::

::: why
Why is the recipe in the same repository as the code? So it changes together with it, in the same pull request, and is read by somebody. If you go back to a version of last year, you also get the recipe of last year. There are older tools in which somebody clicked everything together in a web page. Nobody knew why there was a check mark, and nobody dared to remove it.
:::

::: mistakes
- **Commands that exist only in the workflow.** Then you can find out only by pushing whether they work.
- **More rights than necessary.** Begin with `contents: read`.
- **One huge job.** If you want to repeat only the last part, you cannot.
:::

## Quick check

{{ask ch24-2}}

## Explain it yourself

{{tell ch24-2}}
