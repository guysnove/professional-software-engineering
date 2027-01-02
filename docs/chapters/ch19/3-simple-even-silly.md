---
chapter: 19
lesson: 3
needs:
  - "19.2 one example at a time"
---

# Simple, even silly

You are crossing a river on stones. You could jump far and be over in three jumps. Or you take every stone, and are over in ten steps. If the stones are dry, jump. If they are wet, step. What counts is that you feel how wet they are.

## Three ways to green

| Way | What you do | When |
|---|---|---|
| **Pretend** | Give back exactly what the one test wants: `return 0;` | You want to see first whether everything is connected |
| **Two points** | Add a second example that the pretended answer cannot satisfy | You do not see the rule yet |
| **Just write it** | Write the right code at once | It is small, and you are sure |

Two points make a line. With the example “30 minutes: 0” alone, `return 0;` is right. Only “31 minutes: 2” forces a decision.

::: rule As big as you can oversee
Take steps that are as big as you can oversee. If it does not turn green **at once**, go back, and take a smaller step.
:::

{{sim stones}}

## Red, for the right reason

If a test is red, look at **why**:

```text
error CS0103: The name 'Fee' does not exist          ← the compiler
RED   one minute more: expected 2, but got 0         ← the rule
```

The first one says only: there is nothing yet. The second one shows that the test really checks the rule. If you have seen only the first one, write a silly answer, and look again.

And if a new test is green **at once**? Then either the code can do it already, or the test checks nothing. Find out which one of the two it is.

::: example Small steps save time
Somebody writes forty lines, and then three tests are red. He searches for half an hour. Another one writes four lines, and one test is red. The mistake is in these four lines. He does not search. He looks.

If he does not see it after two minutes, he throws the four lines away. This hurts little.
:::

::: why
Is it not a waste of time to write `return 0;`, if everybody can see that it is wrong? It takes ten seconds. In return, you know that the test runs, that it can be green, and that from now on, only the rule is missing. People who have practiced it for a while often skip this step, and go back to it if they get stuck.
:::

::: mistakes
- **Stopping at the silly answer**, because everything is green. Is the list empty?
- **Writing more than the test demands:** “I will surely need this later.” Perhaps (7.10). And it has no test.
- **Changing the test** so that it gets green.
:::

## Quick check

{{ask ch19-3}}

## Explain it yourself

{{tell ch19-3}}
