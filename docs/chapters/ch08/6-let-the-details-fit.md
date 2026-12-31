---
chapter: 8
lesson: 6
needs:
  - "8.5 small interfaces from the view of the user"
  - "8.1 a class that makes its helpers itself"
---

# D: let the details fit you

A country has one shape of socket in the wall. Thousands of companies make devices, and all of them build a plug that fits the wall. It would be strange the other way round: rebuilding the wall for each new toaster. In a program, your business rules are the wall. A payment company is a toaster.

## The principle

::: rule Dependency inversion
The important code, your **business rules**, should not depend on **details** such as a payment company or a mail server. Both depend on an interface, and this interface is written in the words of the business.
:::

{{fig 08-inversion | On the left: OrderProcessor points to CardGateway. On the right: OrderService points to IPaymentGateway. RealGateway and FakeGateway also point up to IPaymentGateway. | Before, the business code pointed at the detail. After, the details point at what the business needs.}}

Look at the arrows on the right. The real gateway now depends on the interface, not the other way round. That is the *inversion*.

## Hand it in

`OrderService` lists in its first line what it needs. It makes nothing itself:

{{code 08/Shop/Program.cs 26-26}}

::: rule Dependency injection
**Dependency injection** means that a class does not make its helpers. It gets them from outside, usually in the constructor.
:::

It is only a long word for “hand it in”. There are other ways, but they hide something:

| Way | Can you see it? | Can you exchange it? |
|---|---|---|
| `new CardGateway()` inside | no | no |
| Asking a global register: `Services.Get<...>()` | no | yes |
| A parameter of the constructor | **yes** | **yes** |

{{sim plug}}

## Is each `new` bad?

No. `new Order(...)` or `new List<int>()` is fine. They are only data and tools. Be careful with `new` for things that touch the **world outside**: the network, the database, files, the clock, chance.

::: example Four lines, one problem
1. `var lines = new List<string>();` – fine
2. `return new Result("not enough mugs", 0);` – fine, this is data
3. `var client = new SmtpClient("mail.example.com");` – hand it in
4. `private readonly IStock _stock;` – this is the cure, not the problem
:::

::: why
Why should the interface use the words of the *business*? A payment company may offer `CreatePaymentIntentV3(…)` with 14 parameters. If you copy this into your interface, your order service speaks the language of this company, and changing to another one hurts again. `Charge(card, amount)` will fit the next company too. A small class between the two translates.
:::

::: mistakes
- **An interface for each class “because of SOLID”.** `PriceCalculator` has none here. It is quick, needs nothing from outside, and nobody wants to exchange it.
- **Handing in ten things.** Then the class probably has several jobs. Look at lesson 2 again.
- **Reading the clock in the constructor.** It is still hidden.
:::

## Quick check

{{ask ch8-6}}

## Explain it yourself

{{tell ch8-6}}
