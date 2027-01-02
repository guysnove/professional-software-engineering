---
chapter: 12
lesson: 1
needs:
  - "11.1 architecture is expensive to change"
  - "6.4 how well it does it"
---

# What must it endure?

A tent and a castle both give you a roof. Nobody asks which one is better. The question is: for one night in the forest, or for three hundred years? For wind, or for cannons? An architect first asks what the building must endure. Only then does he draw.

## The features do not decide

You can build TaskFlow in one single file with 3,000 lines. All features would work. So what is architecture for? For the demands that are *not* features:

| Demand | The question | For TaskFlow |
|---|---|---|
| Easy to change | How expensive is the next wish? | **Very important.** It has grown for twelve chapters |
| Easy to test | Can I check a rule in a second? | **Very important** |
| Fast | How long do people wait? | Good enough is good enough |
| Safe | Who may see what? | Important |
| Can grow | What happens with 100 times as many users? | Later (Chapter 27) |

::: rule Architecture follows the demands
First say which two or three demands matter most. Then choose the structure that helps with them. There is no structure that is best for all.
:::

{{sim endure}}

## The common shapes

- **Layers:** floors on top of each other. Most business programs look like this. → lesson 2
- **Clean architecture:** the rules are in the middle, and everything else is around them. → lessons 3 to 8
- **Modular monolith:** one program, but with strong walls inside. → lesson 10
- **Microservices:** many small programs that talk through the network. → Chapters 27 and 28

They can be combined.

::: example Where the code stands, and where it runs
Dividing the *code* into four projects does not make four programs. TaskFlow will still be one process on one computer, and its parts will call each other as before.

People sometimes say *layer* for a part of the code, and *tier* for a computer on which something runs.
:::

::: why
Is this not the job of an architect? In some companies, there is a person with this title. But everybody who decides where a new class goes makes a small architectural decision, several times a week. And the true architecture is the code, not the picture on the wall. In the last chapter, we measured the difference.
:::

::: mistakes
- **Choosing the structure because it is modern.** For what must it be good?
- **Everything is “very important”.** Then nothing decides. Name the two or three.
- **Drawing it once, at the beginning.** It changes with the program. Write down the reasons.
:::

## Quick check

{{ask ch12-1}}

## Explain it yourself

{{tell ch12-1}}
