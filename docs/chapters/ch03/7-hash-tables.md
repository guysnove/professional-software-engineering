---
chapter: 3
lesson: 7
needs:
  - "3.2 an array finds a place by calculating"
  - "2.6 pigeonholes for customers"
---

# Hash tables

An array finds place 4217 at once, because it can calculate the address. It would be wonderful to do the same with a name: calculate the place of “ana@example.com”. That is what a dictionary does, and it is the reason why it is so quick.

## From a key to a place

::: rule Hash table
A **hash table** is an array of **buckets**. A calculation turns the key into a number, the **hash code**. The hash code decides the bucket.
:::

1. Turn the key into a number. In .NET, each object has the method `GetHashCode` for this.
2. Fold the number into the range of the buckets, with the remainder of a division. With 8 buckets, the hash code 1203459 gives 1203459 % 8 = 3.
3. Go to bucket 3.

To find the key again, do the same calculation. The same key gives the same bucket. There is no search through all entries.

{{sim buckets}}

## Two keys in one bucket

There are 8 buckets and very many possible keys. So sooner or later, two keys land in the same bucket. This is a **collision**, and it is normal. The bucket then holds two entries, and the table compares the keys with `Equals` until it finds the right one.

As long as the buckets hold few entries, this is quick. So when the table gets full, it takes about twice as many buckets and puts all entries into their new places. Like a list, it does this only now and then. That is why adding and finding are O(1) **on average**.

## A bad hash code

What if every key gives the same number? This program counts how often two keys are compared.

{{code 03/Keys/Program.cs 1-11}}

{{code 03/Keys/Program.cs 15-25}}

{{output keys}}

The bad table still gives right answers. But all 2,000 entries are in one bucket, and each new key is compared with all the others. That is 2,000 × 1,999 ÷ 2 comparisons, the pattern from Chapter 2.

With 20,000 keys and no counting, we measured 23 milliseconds for good hash codes and 1,169 milliseconds for the bad ones.

## Rules for keys

1. **Equal keys must have equal hash codes.** Otherwise the table looks in the wrong bucket and does not find the entry, although it is there. If you write your own `Equals`, write `GetHashCode` too.
2. **Hash codes should be spread widely.** Do not invent your own arithmetic. Use `HashCode.Combine(...)`.
3. **A key must not change while it is in the table.** Its bucket was chosen with the old value.

The easy way: use strings, numbers or **records** as keys. They follow the rules already, as long as you do not change them.

::: example Two shops, the same customer number
BrightCart opens a second shop, and both shops have a customer 17. What is a good key?

`record CustomerKey(string Shop, int Number);`

Two keys are equal when both parts are equal, and the hash code uses both parts. You do not have to write any of this yourself.
:::

## Using a dictionary

```csharp
var prices = new Dictionary<string, decimal> { ["BOOK"] = 12.99m, ["MUG"] = 8.50m };
prices["PEN"] = 1.20m;                              // add or replace

if (prices.TryGetValue("BOOK", out decimal price))  // one look
    Console.WriteLine(price);
```

`prices["LAMP"]` for a missing key throws a `KeyNotFoundException`. And do not count on the order when you go through a dictionary with `foreach`. If you need an order, sort the result.

::: why
Why is it “O(1) on average” and not simply O(1)? Two things can go wrong. Now and then, the table grows and moves everything. And if many keys collide, a bucket becomes a long list. With good hash codes, long buckets are very unlikely. Lesson 10 shows what happened when somebody made them collide on purpose.
:::

::: mistakes
- **`ContainsKey` and then `[...]`.** That looks twice. `TryGetValue` looks once.
- **`Equals` without `GetHashCode`.** The compiler warns you. Do not ignore it.
- **Saving a hash code of a string in a file.** .NET mixes a new random number into it each time a program starts. Tomorrow it will be different.
:::

## Quick check

{{ask ch3-7}}

## Explain it yourself

{{tell ch3-7}}
