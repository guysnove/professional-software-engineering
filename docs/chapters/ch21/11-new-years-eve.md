---
chapter: 21
lesson: 11
needs:
  - "21.8 four eyes"
  - "20.1 never trust what comes in"
---

# Case study: New Year’s Eve

On December 31, 2011, one hour before midnight, somebody took a change into OpenSSL. This library encrypts the traffic of a large part of the Internet: shops, banks, mail. The change had been sent in two weeks before. Somebody else had read it. It was a proper, normal review. And in it was a mistake that frightened half the world two years later.

## “Repeat my word”

The change was called *heartbeat*. One side says: “Are you still there? Repeat my word. It is ‘bird’, and has 4 letters.” The other one answers: “bird”.

Now somebody says: “Repeat my word. It is ‘bird’, and has **64,000** letters.”

The server believed it. It took the 4 letters, and the next 63,996 that happened to lie behind them in its memory: names, passwords, secret keys. And it sent them back politely. As often as you liked. In the log, nothing could be seen.

A single question was missing: is the word really as long as he says? *Never trust what comes in* (20.1).

{{sim heartbeat}}

## It was reviewed

| | |
|---|---|
| Dec. 2011 | The change is sent in, read by **one** person, and taken over |
| March 2012 | It is delivered with version 1.0.1, switched on by default |
| April 2014 | Two teams find it, independently of each other. Version 1.0.1g repairs it on April 7 |

It was named *Heartbleed*. For weeks, people around the world replaced keys and passwords.

::: rule A review is one net of many
A review finds some things. It does not replace a **test** that lies, or a **tool** that tries out strange things. The more dangerous the place, the more nets you need.
:::

## Which nets were missing?

- **A test that says something false:** “4 letters, and I claim 64,000.” You know the idea from Chapter 17: test that it says no.
- **A program that tries out nonsense.** Such tools send thousands of random, broken messages (*fuzzing*). They are very good at finding just this.
- **A second pair of eyes** for a place on which so much depends. With `CODEOWNERS`, this can be demanded.
- **Switched off by default.** Hardly anybody needed this new ability. Everybody had it.
- **More people.** Very few took care of OpenSSL, mostly without money, and almost everybody relied on them. Afterward, large companies began to pay for such projects together.

::: example In your team
Which three files in your project would do the most damage if something were wrong in them? Write them down. For these, two people read, there are tests with false input, and nobody merges at 11 p.m. For all others, the normal way is enough.
:::

::: why
Both, the author and the reader, were experts. How can two experts overlook it? When reading, you follow the thoughts of the author. If he has not thought of something, the code does not remind you of it, either. What is **missing** has no line in which you could stumble over it. This is why a list of questions helps: “Where does this number come from? What if it is a lie?”
:::

::: mistakes
- **“It was reviewed, so it is safe.”**
- **Looking for a guilty person.** The author and the reader had volunteered to do work that others used for free.
:::

## Quick check

{{ask ch21-11}}

## Explain it yourself

{{tell ch21-11}}

## Sources

- OpenSSL, [Security Advisory of April 7, 2014](https://wiki.openssl.org/index.php/SECADV_20140407).
- Nathan Willis, [Heartbleed bug exposes OpenSSL installations](https://lwn.net/Articles/593809/), LWN, 2014.
- The Register, [Anatomy of OpenSSL’s Heartbleed](https://www.theregister.com/Print/2014/04/09/heartbleed_explained/), 2014.
