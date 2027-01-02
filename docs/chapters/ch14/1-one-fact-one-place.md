---
chapter: 14
lesson: 1
needs:
  - "7.4 say it once"
  - "C# 22 tables, rows and columns"
---

# One fact, one place

You move to a new house. You tell your bank, your doctor and your friends. Three weeks later, a letter goes to the old address. You had forgotten the library. Your address is *one* fact, but it was written down in many places. Each of them must be told, and one of them will be forgotten.

## Ana has moved

{{code 14/TwoTables/Program.cs 1-10}}

{{output twotables}}

In the first version, Ana’s e-mail address stands in each of her orders. Somebody corrected the order that he was just looking at. Now the data gives **two answers** to one question, and it cannot tell you which one is right.

In the second version, the address stands once, in the table of customers. An order only says *which* customer it belongs to.

::: rule Each fact once
Store each fact in **one** place, and point to it from the others. This is called *normalization*.
:::

Three things go wrong if you do not:

| | In the single table |
|---|---|
| **Changing** | One fact must be changed in many rows, and one is forgotten |
| **Adding** | You cannot store a new customer before he has ordered something |
| **Deleting** | Ben’s only order is deleted, and his address is gone with it |

{{sim moving}}

## How you notice it

- The same text stands in many rows.
- A column contains a list: `urgent,home,phone`.
- There are columns with numbers: `Phone1`, `Phone2`, `Phone3`. Somebody will have four.
- Something is stored that can be calculated, such as the sum of an order. It can contradict the rows one day.

::: example The price in an order
An order stores the price of the pen, although the pen has a price in the table of products. Is this a mistake?

No. These are two facts: what the pen costs *today*, and what the customer *paid*. If the price goes up tomorrow, old bills must not change.
:::

::: why
Must you put the tables together again each time you read? Yes, with a `JOIN`. Databases are very good at this. Sometimes people store something twice on purpose, because reading is so frequent. Then write down which place is the true one, and how the copy is refreshed.
:::

::: mistakes
- **One huge table**, because it is easy to read.
- **Going too far:** a table of its own for each first name. A name is no thing that changes for everybody at once.
- **Telling the program to be careful.** It is, until the next program reads the same data.
:::

## Quick check

{{ask ch14-1}}

## Explain it yourself

{{tell ch14-1}}
