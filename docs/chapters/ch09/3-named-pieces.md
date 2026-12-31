---
chapter: 9
lesson: 3
needs:
  - "9.2 a golden master"
  - "7.3 one job for each method"
---

# Cut it into named pieces

You open a moving box, and everything is in it: cables, spoons, letters, one shoe. You do not begin by polishing the spoons. First, you take small boxes and write on each one what is inside. The things are as they were. But now you know where to look.

## Extract Method

::: rule Extract Method
**Extract Method** means: take some lines that do one job, put them into a method of their own, and give it a name that says what they do.
:::

1. Find lines that do one job. An empty line or a comment often marks the border.
2. Make a new method with a good name, and **copy** the lines into it.
3. What the lines read becomes a parameter. What they change and what is needed later becomes the result.
4. Put a call where the lines were.
5. Run the tests.

{{sim extract}}

After this step, the long method looks like this:

{{code 09/Extract/Program.cs 3-13}}

It reads like a list of the business rules. And the pieces?

{{code 09/Extract/Program.cs 24-38}}

It still says `member == true`. The numbers still have no names. This is **on purpose**.

::: idea One kind of change for each step
First only cut. Then only tidy up inside the pieces. If the test fails, you know at once which kind of change it was.
:::

The golden master says: 11,520 the same, 0 different.

## Your editor can do it

In VS Code with the C# extension, select the lines and press Ctrl and the period key. The menu offers “Extract method”. F2 gives a new name everywhere. These tools are very reliable. Still, run the tests, because a tool does not know what you *meant*.

## Other moves

| Move | When |
|---|---|
| **Rename** | You have understood what it really is |
| **Inline**, the opposite of Extract | The name says less than the line itself |
| **Explaining variable** | `bool isHeavy = weight > 20;` makes a long condition readable |
| **Move** | A method uses mostly the data of another class. It belongs there |

::: example When extracting is wrong
A method `Calc3()` has two lines and is called once. To understand the caller, you must jump there and back. The name does not help you.

Then put the two lines back. Refactoring goes in both directions.
:::

::: why
Why do we cut first, while everything inside is still ugly? Because each ugly part is now in a small box with a label. You can clean box after box, on different days. If you have to stop, everything still works, and it is already easier to read than before.
:::

::: mistakes
- **Cutting and improving in the same step.** Tempting, and the most common cause of trouble.
- **Names that describe the way:** `LoopOverRates`. Say the purpose: `FindRate`.
- **Seven parameters in the new method.** Perhaps you cut at the wrong place, or the values belong together in a record.
:::

## Quick check

{{ask ch9-3}}

## Explain it yourself

{{tell ch9-3}}
