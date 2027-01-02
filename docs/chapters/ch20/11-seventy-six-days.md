---
chapter: 20
lesson: 11
needs:
  - "20.8 a gate for packages"
  - "20.7 secrets"
---

# Case study: seventy-six days

Equifax collects data about the payments of almost all Americans: names, birth dates, addresses, social security numbers. Banks ask there before they grant a loan. In 2017, strangers took the data of about 145 million people. They had not needed any secret trick. The hole had been known, and the repair was there.

## What happened

| 2017 | |
|---|---|
| Beginning of March | A serious hole in *Apache Struts* becomes known, a library for web programs in Java. A repaired version is there |
| Two days later | Strangers try out the computers of Equifax and find one with the hole |
| At the same time | Equifax sends a message to the people in charge: update! |
| Mid-May | The strangers come back and go in |
| 76 days | They find passwords, reach about 50 databases with them, and send about 9,000 queries |
| July 29 | Somebody renews a certificate. At once, he sees strange traffic |

## Four walls, four holes

**The message** went to a list of addresses that was out of date. Those who would have had to install the update did not get it.

**The search:** they also let a program look for the hole. It did not find it.

**The passwords** for further databases lay in a file, in plain text. So one open door became fifty.

**The guard was asleep.** There was a device that checked the traffic. But its certificate had expired, many months before: about ten, says one report, and nineteen, says another. Since then, it had let everything through, without checking. Nobody had noticed that it did *not* say anything any more.

::: rule A guard who is silent
A protection that does not report anything is either content or **broken**. Make sure that you can tell the two apart.
:::

{{sim walls}}

## What do we do differently?

| Equifax | TaskFlow |
|---|---|
| An e-mail to a list | The build fails (20.8). Nobody has to read anything |
| “Where do we use Struts?” | The list of packages is part of the project |
| Passwords in a file | Outside the project, and a test that looks for them |
| One account reached everything | As few rights as possible |
| The guard was silent | Each gate was red once, on purpose |

::: example Who was to blame?
In a first statement, a single employee was named who was supposed to have passed on the message. The reports of the authorities see it differently: if the safety of 145 million people depends on **one** person forwarding an e-mail, then the process is the mistake, and not the person.
:::

::: why
Why did it take 76 days until somebody noticed it? Because nobody was looking. The queries looked like normal ones, only there were many more of them. Somebody who asks “How many queries does this program usually send?” would have been surprised on the first day. This is a question for Chapter 29.
:::

::: mistakes
- **“We have sent a message.”** Did somebody do something?
- **Renewing certificates by hand**, when somebody thinks of it.
- **Believing that this happens only to careless people.** Equifax had a department for security, guidelines, and tools. What was missing was somebody who checks whether they work.
:::

## Quick check

{{ask ch20-11}}

## Explain it yourself

{{tell ch20-11}}

## Sources

- U.S. Government Accountability Office, [Actions Taken by Equifax and Federal Agencies in Response to the 2017 Breach](https://www.gao.gov/products/GAO-18-559), 2018.
- U.S. House of Representatives, [The Equifax Data Breach](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf), 2018.
