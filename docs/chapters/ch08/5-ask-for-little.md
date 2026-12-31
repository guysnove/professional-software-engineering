---
chapter: 8
lesson: 5
needs:
  - "8.4 small promises"
  - "3.8 which type do you give back?"
---

# I: ask for little

You lend your neighbor the key to the garden shed, because she waters the plants. You do not give her the whole ring with the keys for the house, the car and the safe. She does not need them, and she does not want to be responsible for them. An interface can be a single key or the whole ring.

## The principle

::: rule Interface segregation
Code should not have to depend on methods that it **does not use**. Several small interfaces are better than one large one.
:::

The shop could have done this:

```csharp
interface IShopBackend
{
    bool Charge(string card, decimal amount);
    void Refund(string card, decimal amount);
    int StockOf(string product);
    void Restock(string product, int count);
    void SendMail(string to, string text);
    void SendTextMessage(string phone, string text);
    Report MonthlyReport(int month);
}
```

`OrderService` needs one method to charge and one to tell the customer. But with this interface, a stand-in for a test must have all seven. And if the monthly report gets a second parameter, each stand-in must be changed, although it has nothing to do with reports.

This is what the shop really asks for:

{{code 08/Shop/Program.cs 72-74}}

Two interfaces with one method each. They were not made small for their own sake. They were written **from the view of the one who uses them**, and `OrderService` needs very little.

{{sim keyring}}

## You use this every day

.NET’s collections have small and large promises:

| Interface | It promises |
|---|---|
| `IEnumerable<T>` | You can go through the items |
| `IReadOnlyCollection<T>` | … and ask how many there are |
| `IReadOnlyList<T>` | … and read number 5 |
| `IList<T>` | … and add, remove and replace |

::: example Which parameter type?
A method counts the overdue tasks. It only goes through them.

`int CountOverdue(IEnumerable<TaskItem> tasks)` takes a list, an array or the result of a `Where`. And everybody can see at the first glance: this method will not change my list.
:::

::: why
There is one trap with `IEnumerable<T>`. If it comes from a database or a `Where`, the work may be done again each time you go through it. If your method goes through the items twice, ask for `IReadOnlyCollection<T>`. Then the items are already there.
:::

::: mistakes
- **One interface for each class, with all its methods.** Such an interface is only a copy. Ask who uses it and what they need.
- **Ten interfaces with half a method each.** If two methods are always used together, keep them together.
- **`List<T>` as a parameter out of habit.** Then the caller must copy an array into a list first.
:::

## Quick check

{{ask ch8-5}}

## Explain it yourself

{{tell ch8-5}}
