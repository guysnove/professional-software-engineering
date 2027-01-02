---
chapter: 27
lesson: 0
---

# 27. Scalability and Caching

One server manages 200 lists in a second. What if we need 800? “Then we start four.” It sounds so simple. But if four copies of TaskFlow are running, and Ana adds a task, which of them knows about it? And who counts how many times somebody has typed a wrong password?
{ .lead }

Two ideas are in this chapter. The first one: several computers do the work together. The second one: you remember an answer, so that you do not have to work it out again. Both are easy to begin with. And with both, the difficult part is the same: there is suddenly more than one version of the truth.

## What you will be able to do

- Decide between a larger computer and several ones
- Recognize what ties a program to a single copy
- Remember answers, and above all: forget them in time
- Prevent everybody from asking at once when a note is gone
- Work out roughly how many copies you need
- Say with good reason: “We do not need this yet”

## What you need

Measuring from Chapter 26, containers from Chapter 25, and the wrapper (decorator) from Chapter 10.

{{lessons}}
