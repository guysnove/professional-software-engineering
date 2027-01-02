---
chapter: 20
lesson: 8
needs:
  - "4.11 packages of others"
  - "19.7 gates"
---

# The code of others

You bake bread and sell it. The flour comes from a mill, which buys its grain from twenty farmers. One day, the newspaper says: the grain of one farm is contaminated. Is it in your bread? If you have to start searching now, you have a bad week ahead of you. If you have a list, you have the answer in a minute.

## More than you think

TaskFlow names about fifteen packages. Each of them brings along others. Together, they are many times as many. Each one is code from strangers that runs with all the rights of your program.

And holes are found in them, again and again. This is normal. The question is how quickly **you** learn about it.

::: rule A gate for packages
Let the build compare your packages with the list of known holes, **each time**, also those that others have brought along. And let it **fail** if there is a hit.
:::

## The gate that never closed

TaskFlow had had such a check since the first book: `dotnet list package --vulnerable`. In Chapter 12, we had a package with a serious hole for a short time. Now we tried it out again with the old version:

```text
> Microsoft.Extensions.Identity.Core   10.0.14   High
Exit code: 0
```

It **reports** the hole. And then it says “all is well”. The automatic build looks only at the last line. So our gate would have reported each hole in a place where nobody reads, and then opened.

The repair is three lines in `Directory.Build.props`:

```xml
<NuGetAudit>true</NuGetAudit>
<NuGetAuditMode>all</NuGetAuditMode>
<WarningsAsErrors>$(WarningsAsErrors);NU1901;NU1902;NU1903;NU1904</WarningsAsErrors>
```

```text
error NU1903: Package 'Microsoft.Extensions.Identity.Core' 10.0.14 has a known high severity vulnerability
```

Now nothing is built any more, on no computer, until the package is replaced.

{{sim bakery}}

## Everyday care

- **Update often, in small steps.** Jumping over three years is an adventure. Your tests tell you whether something breaks. This is one more reason to have them.
- Let a program suggest updates (Dependabot, for example).
- **Use less.** Each package that you do not need is a worry less (4.11).
- Look at a new one before you take it: who takes care of it? When was the last version?

::: example December 2021
In *Log4j*, a library for log files in Java, a hole became known. Whoever could bring a certain text into the log could take over the computer. And everything gets into the log: names, searches, the type of the browser.

The worst thing for many companies was not the repair. It was the question: “Where do we use this at all?” Often, another library had brought it along, and nobody knew.
:::

::: why
What if there is no repaired version yet? Then you have to think for yourself: do we use the dangerous part at all? Can we switch it off? Can somebody reach it from outside? You can also allow a single warning on purpose, in the project file, with a comment and a date. This is honest. Switching off the whole check is not.
:::

::: mistakes
- **A check that only reports.** Have you ever seen it in red?
- **Packages with a name that is almost right.** Somebody is counting on your typing mistake.
- **“Never change a running system.”** The holes become known anyway.
:::

## Quick check

{{ask ch20-8}}

## Explain it yourself

{{tell ch20-8}}
