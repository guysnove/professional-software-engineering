---
chapter: 18
lesson: 11
needs:
  - "18.1 each part is right"
  - "17.5 tests that lie"
---

# Case study: the perfect mirror

In April 1990, a space shuttle carried the Hubble Space Telescope into orbit. Its mirror, 2.4 meters wide, was one of the most carefully polished ones ever made. Two months later, it was clear that something was wrong with the pictures: the stars had blurred halos. The mirror was perfectly polished, into the wrong shape.

## The tool that lied

To polish such a mirror, you measure it again and again with an optical instrument, and take away tiny amounts until the instrument says: perfect. This instrument had been put together wrongly. A lens was 1.3 millimeters away from its place.

So the mirror was polished until it fitted a wrong instrument. And the instrument said: perfect.

You know this from lesson 17.5: the test contained the same mistake as the thing it was supposed to check.

## Two others had said no

A board of investigation led by Lew Allen found out something that is more important than the 1.3 millimeters. There had been **other** measurements. An auxiliary instrument, and a second, simpler one, had both shown that something was wrong.

Both were set aside, because they were considered to be less exact than the main instrument, and so to be faulty themselves.

::: rule If two tests disagree
If one test says yes and another one says no, then at least one of them is wrong. Find out **which one**, and do not choose the one that you like better.
:::

{{sim instruments}}

## And a test of the whole

An independent test of the finished mirror had not been planned. Some simple ones that would have been enough to find a large error had been considered, and rejected. Time and money were short.

In December 1993, astronauts installed correcting optics, in a mission with five spacewalks. Since then, Hubble has sent the pictures that you know.

## What you can take with you

| Hubble | Your program |
|---|---|
| All measurements with one instrument | All tests written by the same person, with the same idea in mind |
| The instrument was never checked itself | A test that nobody has ever seen in red |
| The other measurements were set aside | “Oh, this test. It is red now and then.” |
| No test of the whole | All parts are green, and nobody has ever clicked through it |

::: example An independent question
In TaskFlow, the API had said: notes are an empty text, and it gave back an empty text. It agreed with itself. Only the question to the *database*, past the API, showed the difference to the form. Independent means: on **another way**.
:::

::: why
Why did experienced people set aside two warnings? It was not stupidity. The main instrument *was* the more exact one, and everybody knew it. But “more exact” does not mean “right”. An exact ruler that begins at the wrong place measures wrongly, with many digits after the point. This trap is open for all who have a very good tool.
:::

::: mistakes
- **Looking at a red test as a disturbance.** First, it is a piece of news.
- **Saving the test of the whole because time is short.** Just then, there are the most gaps.
:::

## Quick check

{{ask ch18-11}}

## Explain it yourself

{{tell ch18-11}}

## Sources

- L. Allen and others, [The Hubble Space Telescope Optical Systems Failure Report](https://ntrs.nasa.gov/citations/19910003124), NASA, 1990.
- NASA, [Hubble’s Mirror Flaw](https://www.nasa.gov/content/hubbles-mirror-flaw).
- For lesson 8: John Micco, [Flaky Tests at Google and How We Mitigate Them](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html), 2016.
