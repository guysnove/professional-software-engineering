---
chapter: 4
lesson: 11
needs:
  - "4.5 which nodes can be reached?"
---

# Case study: eleven lines of code

On March 22, 2016, builds of software projects around the world suddenly failed. Nobody had changed them. The reason was a package with eleven lines of code, and many of the people with a broken build had never heard of it.

## What happened

JavaScript programmers get ready-made packages from a public collection called npm. After an argument about the name of one of his packages, the programmer Azer Koçulu took all of his packages out of npm. There were 273.

One of them was `left-pad`. It adds spaces at the left of a text until the text is long enough. That is all it did.

But thousands of projects needed it, among them well-known ones such as Babel and React Native. Most of them did not use it directly. They used a package that used a package that used `left-pad`.

## It is a graph

::: rule Transitive dependency
A **dependency** is something that your program needs. A **transitive** dependency is one that you need indirectly, because one of your dependencies needs it.
:::

The nodes are packages, and an arrow says “needs”. If a package disappears, everything breaks from which you can walk to it. It is the question from lesson 5: what can be reached?

{{sim leftpad}}

::: example TaskFlow has them too
TaskFlow’s project file names four packages. This command shows the rest:

```text
dotnet list package --include-transitive
```

When we ran it for the first version of this chapter, there were 30 more, so 34 packages in total. Each one is code that runs in TaskFlow, and we wrote none of it.
:::

## How it ended

The people at npm did something unusual. They put the old version of `left-pad` back, and the builds worked again within hours. Later, npm changed its rules, so that a package that others need cannot simply be removed.

NuGet, the collection for .NET, does not normally let authors delete a published version. They can *unlist* it. Then new users do not find it in the search, but old projects can still get it.

## What to learn from it

1. **Know your graph.** Look at the indirect dependencies too, not only at your own list.
2. **Each package is a gift and a risk.** It saves work. But it can disappear, break, or be attacked.
3. **For very small things, write it yourself.** In C#, `text.PadLeft(10)` is built in.

::: why
Should you avoid packages then? No. For most projects, it would be a mistake to write a database driver or an encryption library themselves. The question is whether the package does something that is hard enough. Eleven simple lines are not. An encryption library is.
:::

Chapter 20 comes back to this, with attacks that came through packages.

::: mistakes
- **Counting only the packages in your project file.** Most of the code comes in indirectly.
- **Adding a package for one small method.** You also take on its updates and its problems.
- **Never updating.** Old versions have known weak points.
:::

## Quick check

{{ask ch4-11}}

## Explain it yourself

{{tell ch4-11}}

## Sources

- npm, [kik, left-pad, and npm](https://blog.npmjs.org/post/141577284765/kik-left-pad-and-npm), March 2016.
- The Register, [How one developer just broke Node, Babel and thousands of projects in 11 lines of JavaScript](https://www.theregister.com/2016/03/23/npm_left_pad_chaos), March 23, 2016.
- Joshua Bloch, [Nearly All Binary Searches and Mergesorts are Broken](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/), June 2, 2006 (for lesson 7).
