---
chapter: 4
---

# Practice for chapter 4

Write your code in the box and select “Check my answer”. The page runs your program with several tests and shows you what works and what does not yet.
{ .lead }

Your work is saved in this browser.

## Five programs { #programs }

{{exercise recursive-sum}}

{{exercise first-at-least}}

{{exercise top-three}}

{{exercise affected}}

{{exercise fewest-coins}}

## Draw the graph { #draw }

You plan a party. You must buy food before you cook. You must cook before the guests eat. You must send the invitations before you buy food, because you need to know how many people come. The room must be decorated before the guests eat.

Draw the tasks and the arrows on paper. Then answer: Which tasks can start at once? Write down two different orders that work. What would go wrong if somebody adds “send the invitations after cooking”?

<details class="answer" markdown="1">
<summary>Show the answer</summary>

The arrows: invite → buy, buy → cook, cook → eat, decorate → eat.

**At once:** invite and decorate. Nothing must come before them.

**Two orders:** invite, buy, cook, decorate, eat. Or: decorate, invite, buy, cook, eat.

**The new rule** is the arrow cook → invite. It closes a circle: invite → buy → cook → invite. None of the three could start.
</details>

## Which plan is it? { #plan }

Name the plan behind each one: try everything, divide and conquer, greedy, or keep the small answers.

1. A lock has three wheels with the digits 0 to 9. You try 000, 001, 002, and so on.
2. A travel program always goes to the nearest city that was not visited yet.
3. To count the votes of a country, each town counts its own, and the results are added.
4. A program finds the number of ways to climb 30 stairs. It writes down the answer for 1, 2, 3, … stairs, and uses the last two answers for the next one.

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. Try everything. There are 1,000 possibilities.
2. Greedy. It is quick, but the whole trip can be longer than necessary.
3. Divide and conquer: cut, solve the parts, and join the answers.
4. Keep the small answers, so dynamic programming.
</details>

## Depth without recursion { #stack }

This method adds up the sizes of all folders. For ordinary folders it is fine. Write a version that uses a `Stack<Folder>` in place of recursion, so that even a million levels are no problem.

```csharp
static int Size(Folder folder)
{
    int size = folder.Files.Sum();
    foreach (Folder inner in folder.Folders) size += Size(inner);
    return size;
}
```

<details class="answer" markdown="1">
<summary>Show the answer</summary>

```csharp
static int Size(Folder folder)
{
    int size = 0;
    var open = new Stack<Folder>([folder]);
    while (open.Count > 0)
    {
        Folder next = open.Pop();
        size += next.Files.Sum();
        foreach (Folder inner in next.Folders) open.Push(inner);
    }
    return size;
}
```

The stack holds the folders that still have to be counted. It lives in the large part of the memory, so it can grow far beyond the call stack.
</details>
