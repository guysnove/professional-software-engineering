---
chapter: 9
lesson: 4
needs:
  - "9.3 cut first, tidy up later"
  - "7.6 magic numbers"
---

# One hat at a time

While we simplified the coupons, a thought came up: customers type `half` with small letters, and get nothing. That is silly. One more word in the code, and it works for them too. It was so obviously an improvement that we hardly noticed that we had made a decision for the shop.

## Simplify the conditions

Now we tidy up inside the boxes:

| Before | After |
|---|---|
| `if (member == true)` | `if (member)` |
| `country == "US" || country == "CA"` | `country is "US" or "CA"` |
| `if … else` that only chooses a value | `total > 50 ? 0.85 : 0.9` |
| A chain of `if` for the same value | A `switch` |
| `20` | `HeavyParcelKg` |

The coupons became this:

{{code 09/Clean/Program.cs 41-46}}

The check for “is there a coupon at all?” is gone. The last line, `_ => total`, takes care of it.

## The slip

In our first version, one more thing stood there: `coupon?.ToUpperInvariant() switch`. It looked good. Then we ran the comparison:

```text
coupons ignore capitals: 9,960 the same, 1,560 different
    first: US -1 kg, coupon half, 0 items: Total: 3.80 (3-5 days) -> Total: 1.90 (3-5 days)
```

In 1,560 of the 11,520 cases, the price was different now.

Perhaps the owner wants this. Perhaps not: the small letters may come from an old partner with another agreement. In any case, it is **her** decision, and not a side effect of a clean-up.

::: rule Two hats
You wear one of two hats. With the **refactoring hat**, you change only the structure. With the **feature hat**, you change what the program does, and write a test for it. You may change hats often, but you wear only **one at a time**.
:::

The picture of the two hats comes from Kent Beck.

{{sim hats}}

::: example What to do with a good idea
1. Write it down: “`half` with small letters. Ask the owner.”
2. Finish the clean-up without it. The comparison shows 0 differences.
3. Ask. If she says yes, put on the other hat: a new test, a change of one line, and a new golden master.
4. In the history, two clear entries: “Simplify the coupons” and “Coupons ignore capitals”.
:::

::: why
Would a normal set of tests have found the slip? We had eight handwritten examples, and one of them even said that `half` does nothing. But it tested only the *old* code. The golden master compares each new version with the old answers. That is why it found it at once, in 1,560 places.
:::

::: mistakes
- **“While I am here, I will just…”.** This is the sentence with which hats get mixed up.
- **Changing the code and its tests in one step.** If both change, a passing test proves nothing.
- **A clever condition in one line.** Three `?:` in one line are not simpler than an `if`.
:::

## Quick check

{{ask ch9-4}}

## Explain it yourself

{{tell ch9-4}}
