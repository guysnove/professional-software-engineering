---
chapter: 17
---

# Practice for chapter 17

This time, your tests are tested, too.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise catch-them}}

{{exercise opening-hours}}

{{exercise write-a-spy}}

{{exercise free-the-rule}}

## Which cases? { #cases }

A parcel up to 2 kilograms costs 5 euros, up to 10 kilograms 9 euros, and heavier ones are not accepted. Which weights do you test?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

Edges: 2.0 and 2.01 (or 2.001, if the scale is that exact), 10.0 and 10.01. One from each group: 1, 5, 20. Special: 0, and a negative weight. And questions that the rule does not answer: does “up to 2” include exactly 2? What does a parcel of 0 kilograms mean?
</details>

## What is wrong with these tests? { #smells }

```csharp
[Fact]
public void Test1()
{
    var cart = new Cart();
    cart.Add("Pen", 2, 1.50m);
    Assert.True(cart.Total == 2 * 1.50m);
    cart.Remove("Pen");
    Assert.NotNull(cart);
    Assert.True(cart.CreatedOn.Date == DateTime.Now.Date);
}
```

<details class="answer" markdown="1">
<summary>Show what we found</summary>

1. The name says nothing.
2. Three rules in one test: adding, removing, and the date.
3. `Assert.True(a == b)` only says “expected True”. Use `Assert.Equal(3.00m, cart.Total)`.
4. `2 * 1.50m` calculates like the code. Write 3.00.
5. `Assert.NotNull(cart)` checks nothing: `cart` was created a moment ago. What should the total be after removing?
6. `DateTime.Now` in the test and in the code: at midnight, this is red.
</details>

## Stand-in or the real thing? { #real }

Your class calculates a route. It uses: a list of cities in a file (2 MB), a class `Distance` with two numbers, a map service on the Internet, and the clock. What do you replace in a unit test?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

`Distance` stays real: quick, and without connections. The list: hand in a few cities directly. The map service: a stub with fixed answers, and one that fails. The clock: a fixed time. And one larger test, run rarely, asks the real map service whether it still answers in the way that you think.
</details>
