---
chapter: 2
lesson: 3
needs:
  - "2.2 an algorithm needs an exact input and output"
---

# Understand before you solve

Back to the customers who are in the list twice. The first idea is to write a loop. Wait one moment. What does “the same customer” really mean? If two people in your team would answer differently, the loop will be wrong for one of them.

## Four phases

In 1945, the mathematician George Pólya described how to solve problems in his book *How to Solve It*. His four phases work well for software too:

1. **Understand** the problem. What do you have, and what do you need?
2. **Make a plan.** Divide it, look for a pattern, choose an abstraction.
3. **Carry it out.** For us, that means pseudocode, then a trace by hand, then C# with tests.
4. **Look back.** Is it right for all inputs? Is there a simpler or a faster way?

Beginners often skip the first and the last one. This lesson is about the first two.

## Work with examples

Write down some examples, and choose awkward ones on purpose. If you cannot solve an example by hand, you are not ready to write the program.

| No. | Name | E-mail | What a person would say |
|---|---|---|---|
| 1 | Ana Silva | `ana@example.com` | |
| 2 | Ben Okafor | `ben@example.com` | |
| 3 | ANA SILVA | ` Ana@Example.com ` | The same as 1: other capitals, and spaces at the ends |
| 4 | Chloe Martin | `chloe@example.com` | |
| 5 | Ben O. | `BEN@example.com` | Very likely the same as 2: another name, but the same address |
| 6 | No E-mail | (nothing) | We do not know |

Customer 6 is the useful one. Before you wrote this line, nobody had thought about a missing address. Now somebody must decide.

## Find the definition

There are several ways to say what “the same customer” means. Try them.

{{sim same}}

Comparing names is dangerous. Many people share a name. If you join two different people into one, one of them may see the orders of the other. A missed duplicate costs a second e-mail. A wrong match can cost much more. So here, a careful definition is better:

> Two records are the same customer if their e-mail addresses are equal, without spaces at the ends and ignoring capitals. A record without an address matches nobody.

::: note A small print about e-mail addresses
The rules for e-mail let a server treat `Ana@` and `ana@` as two different mailboxes. In practice, most services do not. So ignoring capitals is a sensible choice for BrightCart, but it is a choice, and it belongs in the definition.
:::

The definition does not find everything. If Ben uses two addresses, he stays two customers. That is fine, as long as you say so.

## Write it on five lines

::: example The problem on five lines
**Input:** a list of customers with a number, a name and an e-mail address. The list may be empty. An address may be missing.

**Output:** the pairs of duplicates. Each pair comes once.

**Definition:** the one above.

**Not included:** similar names, one person with two addresses, and joining the records.

**Examples:** the table above. The answer is 1 and 3, and 2 and 5.
:::

This takes a few minutes. If a colleague reads it and says “but the shop wants to match by phone number”, you have saved a day.

## Make a plan

**Divide it.** Three small parts: tidy one address, compare two customers, go through the whole list.

**Look for a pattern.** Two come to mind. You can compare everybody with everybody, as when you ask whether two people in a class share a birthday. Or you can sort them into pigeonholes, as in a post office. You will build both.

**Leave things out.** For this question, a customer is just one short text: the tidy address.

::: rule Key
A **key** is a short value that stands for a record when you compare it or look for it. Here, the key of a customer is the tidy e-mail address. If two keys are equal, it is the same customer.
:::

::: why
Why is a key so helpful? Because “are these two records alike?” is a hard question, and “are these two texts equal?” is an easy one for a computer. The hard thinking happens once, when you decide how to make the key.
:::

::: mistakes
- **Choosing only examples that work.** Look for the missing value, the double value and the strange one.
- **Keeping the definition in your head.** Write it down. It becomes a comment and a test.
- **Leaving out the part “not included”.** Then the task grows quietly while you work on it.
:::

## Quick check

{{ask ch2-3}}

## Explain it yourself

{{tell ch2-3}}

## Sources

- George Pólya, *How to Solve It* (Princeton University Press, 1945).
- The rule about capitals in e-mail addresses is in [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321), section 2.4.
