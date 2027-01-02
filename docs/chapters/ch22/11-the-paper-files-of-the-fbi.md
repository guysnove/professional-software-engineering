---
chapter: 22
lesson: 11
needs:
  - "22.1 small steps"
  - "22.8 what done means"
---

# Case study: the paper files of the FBI

After the attacks of September 11, 2001, everybody wanted to know: why did nobody put the clues together? One of the reasons was simple. The FBI kept its cases on paper. Whoever wanted to know what a colleague in another city had written down had to call him. A new program was needed, quickly.

## The first attempt

It was called *Virtual Case File*. The requirements filled more than 800 pages. They were to be built all at once, and one weekend, everybody was to change over from the old system to the new one.

| | |
|---|---|
| Dec. 2002 to Dec. 2003 | About 400 changes to the requirements |
| Dec. 2003 | The program is delivered. The FBI finds 17 serious gaps and does not accept it |
| 2004 | Another test finds about 400 more problems |
| April 2005 | The end. 170 million dollars have been spent |

Only one small part of it had ever been tried out: early in 2005, a few hundred people, most of them in one field office, tested for three months how documents are passed on and approved. Everybody else had never worked with it.

## The second attempt

The next one was called *Sentinel*. Again with a large company, this time in four large parts. In 2010, it was late, more expensive than planned, and only half was there.

Then the FBI took the work into its own hands. A **small** team. Sprints of two weeks, each with something that could be shown. One list, in one order. On July 1, 2012, Sentinel was open to all employees.

{{sim twoways}}

::: rule The problem did not become easier
Small steps did not make the task smaller. They made the mistakes **visible**, every two weeks, as long as they were still cheap.
:::

## Look closely

It would be a nice fairy tale: waterfall bad, sprints good, the end. But look at what the inspectors wrote.

- **It was late again.** The team had believed it would be finished in one year. It took almost two. In October 2011, 700 people tried it out all over the country, and the servers were too weak.
- **This was noticed before the start**, and not after it. New servers came in the spring, and then it was opened. The test did what it was there for.
- **The costs look better than they are.** 441 million dollars were reported, 10 million below the limit. The inspectors pointed out that the salaries of the FBI’s own people, and about 60 million for two years of operation, were not in it.

::: example The question for your project
Think of something that you are building at the moment. When has somebody who will use it last touched it? If the answer is “not yet”, which small part could you show next week? Do not wait for the nice one. Show the one about which you are the most unsure.
:::

::: why
Could the first attempt have been saved with sprints? Nobody knows. Other things went wrong there as well: the people in charge changed again and again, and the requirements described how buttons should look, instead of what agents need. But with a program that somebody uses after two weeks, one thing is hard: not noticing for three years that it does not fit.
:::

::: mistakes
- **“They used Scrum, and so it worked.”** They also had a smaller team, experienced people, and the lessons of ten years.
- **Changing over on one weekend, without a way back.** More about this in Chapter 24.
:::

## Quick check

{{ask ch22-11}}

## Explain it yourself

{{tell ch22-11}}

## Sources

- Harry Goldstein, [Who Killed the Virtual Case File?](https://spectrum.ieee.org/who-killed-the-virtual-case-file), IEEE Spectrum, 2005.
- Robert S. Mueller, [FBI’s Virtual Case File System](https://www.fbi.gov/news/testimony/fbis-virtual-case-file-system), testimony, February 2005 (for the trial).
- U.S. Department of Justice, Office of the Inspector General, [Interim Report on the FBI’s Implementation of the Sentinel Project](https://www.oversight.gov/sites/default/files/oig-reports/a1238.pdf), 2012.
