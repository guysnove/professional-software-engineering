---
chapter: 8
lesson: 1
needs:
  - "7.5 keep things apart, and the hidden clock"
  - "C# 13 classes and constructors"
---

# Glued together

In some old radios, the battery was soldered to the board. When it was empty, you needed a workshop, and testing the radio with another power supply was not possible. Today you open a small door and put in a new battery. The radio does the same as before. Only the joint between the parts is different.

## The order processor

{{code 08/Tangled/Program.cs 4-28}}

{{output tangled}}

Read it as the owner of the shop. How can you see the Black Friday price today? Not at all. Line 18 asks the computer for the date. How can you test it without moving money? Not at all. Line 22 makes a real card gateway, *inside* the method.

## Two words for this

::: rule Cohesion
**Cohesion** says how well the parts of a class belong together. High is good.
:::

This class checks the stock, knows the discounts, charges cards and sends mail. These things have little to do with each other. If you had to give the class an honest name, it would be long. So its cohesion is low.

::: rule Coupling
**Coupling** says how much a class depends on others. Low is good.
:::

This class is tied to a certain gateway, a certain mailer, the real clock and one stock that the whole program shares. So its coupling is high.

{{sim coupling}}

## Kinds of coupling, from bad to good

| The class… | Example |
|---|---|
| shares something that all can change | `static Dictionary stock` |
| makes a helper itself | `new CardGateway()` |
| looks at the surroundings | `DateTime.Now`, a file, a setting |
| gets a certain class handed in | `Process(CardGateway gateway)` |
| gets anything that keeps a promise | `Process(IPaymentGateway gateway)` |
| gets only data and gives back a result | `PriceOf(order)` |

You cannot avoid coupling. An order *must* charge a card somehow. The question is whether the parts are soldered or plugged in.

::: example Two tests that disturb each other
Test A buys two mugs and expects that 8 of 10 are left. Test B buys three and expects 7. Each of them passes alone. Together, one of them fails, because both take mugs from the same `static` stock.

Such tests are poison. Sooner or later, people say “it is always red, just run it again”.
:::

::: idea If it is hard to test, look at the design
A test is the first user of your class. If the test needs a payment company, a mail server and the right day of the year, then so does everybody else who wants to use the class.
:::

::: why
Where does SOLID come from? The five principles were collected by Robert C. Martin. Some of them are older: one goes back to Bertrand Meyer, and one to Barbara Liskov. Michael Feathers noticed that their first letters make a word. They are advice from experience and not laws of nature.
:::

::: mistakes
- **Thinking that a private method removes a dependency.** `private DateTime Today() => DateTime.Now` still asks the real clock.
- **`static` for things that change.** The whole program shares them, and all tests too.
- **Zero coupling as a goal.** Parts that do not know each other at all cannot work together.
:::

## Quick check

{{ask ch8-1}}

## Explain it yourself

{{tell ch8-1}}
