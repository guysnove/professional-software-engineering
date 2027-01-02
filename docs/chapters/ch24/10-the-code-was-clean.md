---
chapter: 24
lesson: 10
needs:
  - "24.6 exact versions"
  - "20.2 threat model"
---

# Case study: the code was clean

In December 2020, it became known that thousands of companies and several U.S. government departments had installed a program with a back door. It came from *SolarWinds*, a respected manufacturer, as a normal update, correctly signed. The experts looked at the source code. There was nothing in it.

## The thief at the oven

The attackers had not touched the recipe. They were sitting in the **bakery**.

On the server on which the program was built, they had installed a small helper, later called *Sunspot*. Each second, it looked whether the build was running. If so, it quickly exchanged **one single file**, just before the compiler read it. Afterward, it put the original back.

| | |
|---|---|
| Autumn 2019 | They are in, and practice with a harmless change |
| February 2020 | The back door is built in |
| Spring 2020 | The updates go out to as many as 18,000 customers |
| December 2020 | It is discovered |

Reviews? They showed the clean code. Tests? Green. The signature? Genuine. It only says **who** sent it, and not **what** went into it.

{{sim oven}}

## The moved sign

March 2025, another way. Many projects on GitHub use a small ready-made step that lists the changed files. More than 23,000 had it in their workflow, usually with the name of a version. Somebody took over the project and **moved the names**: all of them suddenly pointed to a new, malicious commit. At the next run, it read the secret keys from the memory of the build server and wrote them into the log. With public projects, anybody could read them there.

Whoever had written down the long number of the commit was not affected, as long as this number had not been changed in these days. A name can be moved. A number cannot.

::: rule The way belongs to the program
Whoever controls your **build** controls your program. So it deserves the same care as the code: few rights, exact versions, fresh computers, and somebody who reads each change to it.
:::

## What helps

- **Fresh computers for each run.** Nobody can hide for months on a computer that is thrown away after ten minutes.
- **Few rights.** A key that can only read is a small loss.
- **Exact versions**, with a checksum.
- **A proof of origin** (*provenance*): a signed note saying *this* file was built from *that* commit by *this* workflow.
- **Building it twice**, in two different places. If the results are not the same, somebody has had his fingers in it.

::: example And this book?
When we had written this lesson, we looked at the workflow that publishes this book. What did it say there? `actions/checkout@v4`. A name. So we have changed it: the long numbers are there now. Read the file `.github/workflows` of your own project this evening. It takes five minutes.
:::

::: why
Can you protect yourself against such attackers at all? Not completely. They had time, money and patience. But most attackers do not. They take the door that is open. And each of the measures above also helps against much more ordinary things: a package with an error, a leftover file on the build server, a colleague who has typed something by hand.
:::

::: mistakes
- **“It is signed, so it is safe.”**
- **A build server that has been running for five years**, and that everybody has the password for.
- **Giving a ready-made step from a stranger your keys.** Read what it does, or do it yourself in two lines.
:::

## Quick check

{{ask ch24-10}}

## Explain it yourself

{{tell ch24-10}}

## Sources

- CrowdStrike, [SUNSPOT: An Implant in the Build Process](https://www.crowdstrike.com/blog/sunspot-malware-technical-analysis/), 2021.
- SecurityWeek, [“Sunspot” Malware Used to Insert Backdoor Into SolarWinds Product](https://www.securityweek.com/sunspot-malware-used-insert-backdoor-solarwinds-product-supply-chain-attack/), 2021.
- CISA, [Supply Chain Compromise of Third-Party tj-actions/changed-files](https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-github-action-cve-2025-30066), 2025.
