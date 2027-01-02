---
chapter: 26
lesson: 10
needs:
  - "26.4 load test"
  - "24.7 a few people first"
---

# Case study: six people

On October 1, 2013, the government of the United States opened a new website: *HealthCare.gov*. On it, people were supposed to compare and buy health insurance. It had been a large political topic for years, everybody was talking about it, and it was on the news on all channels. Then the page opened. On the first day, 2.8 million people came. **Six** of them managed to sign up for insurance.

## The evening before

There had been a number. 50,000 to 60,000 people at once: this is what was expected. And there had been a test. In a report of September 30, **one day** before the opening, it says that about 1,100 users could be reached before the answers took too long.

| | |
|---|---|
| Expected | 50,000 to 60,000 at once |
| Managed in the test the day before | about 1,100 |
| Came | up to 250,000 |

In the same report, it says that the aim is 10,000 “in the next few days”. And the next morning, the page was opened for the whole country.

{{sim opening}}

::: rule A result must be able to stop something
A load test that nobody listens to is no test. Before you measure, decide: **below which number do we not open?**
:::

## Not only the numbers

Load was not the only problem. Parts from many different companies had been put together only at the very end. But look at what this chapter says about it:

- **Too late.** If you test for the first time the day before, you only find out *that* it does not work. There is no more time for the why. Measure from the first month, each week, with a small version.
- **Everybody at once.** One state first, or one in a hundred visitors: then it would have been 2,000 annoyed people, and not millions (24.7).
- **The estimate was wrong, too.** Four times as many came. So test **beyond** what you expect. Not in order to manage it, but to know *how* it breaks. Does a friendly page say “Please come back later”? Or does everything fall over?

Afterward, a small team worked on it day and night: measure, find the narrowest place, change, measure again. At the beginning, an answer took about eight seconds. Six weeks later, it was about one.

::: example Your opening
You do not have 250,000 visitors. But perhaps there is a newsletter with 5,000 addresses, and on Tuesday at 10, it goes out with a link to your new page. 500 people click within five minutes. Have you ever tried it out? With `load.cs`, it takes a quarter of an hour. Or you send the newsletter in ten parts.
:::

::: why
Why did nobody stop it? We do not know the conversations. But you can imagine it: the date had been fixed for years, it was even in a law. Everybody knew that it would be difficult. And for each single person, it was easier to hope than to be the one who says: “We cannot open tomorrow.” A number that was agreed upon **beforehand** helps exactly here. Then it is not a person who says no. It is the number.
:::

::: mistakes
- **Testing at the end.**
- **“It will be all right.”**
- **No plan for too many visitors.** A line with a friendly sign is better than a page that answers nobody.
:::

## Quick check

{{ask ch26-10}}

## Explain it yourself

{{tell ch26-10}}

## Sources

- TechCrunch, [Healthcare.gov Could Only Handle 1,100 Users On The Eve Of Launch](https://techcrunch.com/2013/11/07/healthcare-gov-could-only-handle-1100-users-on-the-eve-of-launch), November 7, 2013.
- NPR, [The Tech Stats We Now Know About HealthCare.gov](https://www.npr.org/sections/alltechconsidered/2013/11/13/245051262/the-tech-stats-we-now-know-about-healthcare-gov), November 13, 2013.
