---
chapter: 3
lesson: 10
needs:
  - "3.7 collisions, and what a bad hash code does"
---

# Case study: when everything collides

In lesson 7, a bad hash code made a table slow. That was our own mistake. In December 2011, two researchers showed that a stranger could do the same to a web server, from far away, with a single request.

## The talk in Berlin

On December 28, 2011, Alexander Klink and Julian Wälde spoke at a conference in Berlin. Their attack worked against PHP, Java, Python, Ruby and ASP.NET.

When a browser sends a form, the server puts the names of all fields into a hash table. Then your code can ask for the field “email”. Usually the names are spread over many buckets.

But at that time, the calculation of the hash code was fixed, and everybody could know it. So an attacker could prepare many field names that all have **the same** hash code and send them in one request. They all land in one bucket.

::: rule Denial of service
A **denial of service** attack does not steal anything. It keeps a server so busy that other people cannot use it.
:::

{{sim flood}}

## The arithmetic of the attack

For `n` colliding names, the table makes about `n × n ÷ 2` comparisons.

| Fields in one request | Normal names | Colliding names |
|---|---|---|
| 1,000 | about 1,000 steps | 499,500 comparisons |
| 100,000 | about 100,000 steps | about 5 billion comparisons |

The attacker sends little, and the server works a lot. That difference is what makes the attack cheap.

## Three repairs

1. **Set a limit.** On December 29, 2011, Microsoft published an update for ASP.NET. By default, it accepted at most 1,000 fields in a form. With so few, even colliding names do no harm.
2. **Make the hash code hard to predict.** Mix a secret random number into the calculation, and choose a new one each time the program starts. Then nobody can prepare colliding names.
3. **Make the worst case less bad.** Since version 8, Java turns a very full bucket into a tree, so that searching in it stays quick.

.NET today uses random numbers for the hash codes of strings. This is the result of the same program, started twice:

```text
"login".GetHashCode() = 1886479428   42.GetHashCode() = 42
"login".GetHashCode() = 608454033    42.GetHashCode() = 42
```

ASP.NET Core also has limits. By default, a form may have at most 1,024 values.

::: why
“O(1) on average” is a promise about *ordinary* data. An attacker does not send ordinary data. He looks for the worst case and sends exactly that. So for everything that comes from outside, ask about the worst case, not only about the average.
:::

::: example Limits in your own program
A page accepts a list of task numbers to delete. What if somebody sends 5 million numbers?

Set a limit, such as 200, and refuse longer lists with a clear message. For ordinary users nothing changes.
:::

::: mistakes
- **“Nobody would send that.”** A normal user would not. The program must be ready for the others.
- **Writing your own hash function for strings.** The built-in one has a protection that yours will probably not have.
- **Leaving old versions running.** The update from 2011 helped only the servers that installed it. Chapter 20 comes back to this.
:::

## Quick check

{{ask ch3-10}}

## Explain it yourself

{{tell ch3-10}}

## Sources

- Qualys, [New DOS Attack on PHP, ASP, Java Disclosed at CCC Congress](https://blog.qualys.com/vulnerabilities-research/2011/12/28/new-dos-attack-on-php-asp-java-disclosed-at-ccc-congress-updated), December 28, 2011, and [Microsoft Releases MS11-100](https://blog.qualys.com/laws-of-vulnerabilities/2011/12/29/microsoft-releases-ms11-100-for-aspnet-dos-attack), December 29, 2011.
- CERT Coordination Center, [Vulnerability Note VU#903934](https://kb.cert.org/vuls/id/903934).
