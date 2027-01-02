---
chapter: 24
---

# Practice for chapter 24

Four small parts of a delivery, and three things to think through.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise skipped-jobs}}

{{exercise which-runs}}

{{exercise canary-step}}

{{exercise way-back}}

## Your first workflow { #first }

Take a small project of yours on GitHub. Create a file `.github/workflows/ci.yml` that builds and tests it at each push. Then break something on purpose, on a branch. Does it turn red? Where do you see why?

<details class="answer" markdown="1">
<summary>Show a small one that works</summary>

```yaml
name: test
on:
  push:
  pull_request:
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1       # v7.0.1
      - uses: actions/setup-dotnet@0f4a354dd5547a28c70b7853dbd95d5b67886e73   # v6.1.0
        with:
          dotnet-version: 10.0.x
      - run: dotnet build -warnaserror
      - run: dotnet test --no-build
```

Under “Actions” on the page of your project, you see each run. Click on the red one, then on the first red step.
</details>

## A new type { #type }

In your shop, `Price` is a text in the database, such as “12.50 USD”. You want two columns: an amount, and a currency. The shop must not stand still, and you want to be able to go back at any time. Write down the steps.

<details class="answer" markdown="1">
<summary>Show a possible way</summary>

1. Add the two new columns, which may be empty. The program writes all three, and still reads the old one.
2. Fill the new ones for all old rows, in small portions. Count: for how many could the text not be understood? Look at these by hand.
3. The program reads the new ones, and still writes the old one, too.
4. The program no longer writes the old one.
5. Some weeks later, remove it.

After each step, the program before it still works. Between 2 and 3, it is worth comparing for a while whether both say the same.
</details>

## Who may press the button? { #button }

Your team of four wants to deliver by itself after each merge, without a person. Which four questions do you ask before you say yes?

<details class="answer" markdown="1">
<summary>Show some good questions</summary>

- If a serious mistake gets to `main`, would our tests find it? Look at the last five mistakes: how many would have been found?
- How many minutes pass until we notice that something is wrong? Who notices it, we or the users?
- Does the way back work by itself, and when did we last try it out?
- Do our migrations allow going back?

If the answer to one of them is no, a button is not a shame. Work on this answer first.
</details>
