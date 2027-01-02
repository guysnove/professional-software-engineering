---
chapter: 10
---

# Practice for chapter 10

For some of these you build a pattern. For others, the right answer is to leave it out.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise shipping-ways}}

{{exercise station-event}}

{{exercise retry-wrapper}}

{{exercise oven-adapter}}

## Name that pattern { #name }

1. A class has the same interface as the real search, writes down each searched word, and then calls the real one.
2. `DateOnly.FromDateTime(...)` in place of a constructor.
3. The library for maps wants miles and gives back a text. A small class turns it into kilometers and a number.
4. When the temperature changes, the display, the alarm and the recorder are told.
5. A tax rule for each country, chosen by the country of the customer.

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. Decorator: the same interface, and a little more.
2. A named method that creates something, from the family of factories.
3. Adapter: it translates.
4. Observer.
5. Strategy, if the rules really behave differently. If only the rate differs, a table is enough.
</details>

## Too much? { #too-much }

A friend shows you his program for a shopping list. It has `IShoppingItemFactory`, `ShoppingItemFactory`, `IShoppingItemSortStrategy` with one class `SortByName`, and an observer that nobody has registered for. The list can add, show and delete items. What do you say?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

Praise first: he can build the patterns. Then ask for each of them: which problem does it solve *today*? The factory creates one class, so `new` is enough. There is one way to sort, so `OrderBy` is enough. Nobody listens to the observer. Without all this, the program is half as long and does the same. If he wants to sort by shop next month, he can add it in five minutes.
</details>

## The order of the wrappers { #order }

A class asks a slow weather service. You have three wrappers: one that remembers answers, one that tries again after an error, and one that writes a log for each *real* call to the service. In which order do you put them, from the outside to the inside?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

Remember → try again → log → service. The memory is outside, so that known answers cost nothing. The log is inside, next to the service, so that it also shows the second and third attempts. If the log stood outside, it would show what the callers asked, and not what the service had to do. This would be right for another question.
</details>
