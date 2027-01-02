---
chapter: 14
lesson: 3
needs:
  - "12.5 checks in four places"
  - "14.2 foreign keys"
---

# The last guard

A museum has a guard at the main entrance. He is friendly and careful. But there is also a door for deliveries, one for the cleaners, and a window in the cellar. So the most precious painting has its own alarm. It rings no matter which way somebody came in.

## More than one door

The checks in your C# code guard one door. Data comes in through others too: an import, a second program, somebody who “quickly repairs something by hand”, and two requests at the same time.

::: rule Constraint
A **constraint** is a rule that the database itself checks at each change, no matter who makes it.
:::

There are four important kinds. We tried to break each one:

```text
NOT NULL     a customer without a name      NOT NULL constraint failed: Customers.Name
UNIQUE       a second “ana@example.com”     UNIQUE constraint failed: Customers.Email
CHECK        an order of 0 pens             CHECK constraint failed: Qty > 0
FOREIGN KEY  an order for customer 99       FOREIGN KEY constraint failed
```

(These are real messages of SQLite. The left side was added by us.)

{{sim guard}}

## Both, please

| | Check in the program | Constraint |
|---|---|---|
| Message | Friendly, next to the field | For developers |
| Can look at the clock, the user, other systems | Yes | Hardly |
| Guards each way in | No | **Yes** |
| Two at the same moment | Misses it | **Catches it** |

Use the program for the friendly message, and the database for the truth.

::: example Two people, one address
Ana and Anna register at the same millisecond with the same address. The program asks twice: “Is it free?” Twice, the answer is yes. Then it writes twice.

With `UNIQUE`, the second write fails. TaskFlow catches the error and says: “This address is taken.” Nobody notices how close it was.
:::

::: why
Does a database check everything that you declare? Not each one. TaskFlow declares that a title has at most 80 characters. SQLite writes this down and does **not** check it, while other databases do. So we tested it instead of believing it, and the form checks the length. Know what your guard really does.
:::

::: mistakes
- **Constraints only, without a check in the program.** Then users read “CHECK constraint failed”.
- **Rules that change often, as constraints.** “At most five tasks a day” may be different next month.
- **Ignoring the error.** An empty `catch` around the save swallows each broken rule.
:::

## Quick check

{{ask ch14-3}}

## Explain it yourself

{{tell ch14-3}}
