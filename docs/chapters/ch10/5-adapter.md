---
chapter: 10
lesson: 5
needs:
  - "8.6 details fit what you need"
---

# Adapter: make it fit

You are on a journey, and your plug does not fit into the wall. You do not cut the cable, and you do not open the wall. You buy a small piece that fits into the wall on one side and holds your plug on the other. Neither of the two had to change.

## The shape

::: rule Adapter
**Adapter:** a small class wraps something that you cannot change, and translates it into the interface that your code expects.
:::

{{code 10/Adapter/Program.cs 3-16}}

{{output adapter}}

The sensor of the vendor gives a *text*, in *Fahrenheit*. Our program wants a *number*, in *Celsius*. Both translations stand in one line, and no other place knows about them.

You remember the Mars probe from Chapter 6, lost because two programs used different units. An adapter is the place where units are translated, once and visibly.

{{sim plug10}}

## What belongs inside

- other names and other types
- other units, time zones, and ways to write a number
- other ways to report an error: the vendor gives back `-1`, and we throw an exception

What does **not** belong inside: rules of your business. “Above 30 degrees, ring the bell” is not a translation.

::: example `InvariantCulture`
Why does line 15 not simply say `double.Parse(sensor.ReadF())`? In many countries, the decimal sign is a comma. On a computer with such settings, “71.6” would be read as 716, or not at all. The vendor writes a point, no matter where the computer stands, and the adapter says so.
:::

::: why
Is it not easier to call the vendor’s class directly? Today, yes. But then its names, its units and its strange error codes spread into thirty places. If the vendor changes, or you change the vendor, you must visit all thirty. With the adapter, you visit one.
:::

::: mistakes
- **An adapter for a class that is your own.** Then simply change the class.
- **The vendor’s types show through:** the interface gives back a `VendorReading`. Then everybody depends on the vendor again.
- **Hiding too much.** If the vendor can fail, your interface must say so in some way.
:::

## Quick check

{{ask ch10-5}}

## Explain it yourself

{{tell ch10-5}}
