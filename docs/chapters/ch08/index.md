---
chapter: 8
lesson: 0
---

# 8. SOLID Principles

A small shop sells mugs and caps. Its owner wants 20 percent off on Black Friday, and she wants to be sure that it works before the day comes. Writing the discount takes three lines. Testing it seems impossible: the program looks at the real date, charges a real card, and sends real mail.
{ .lead }

No single line of the program is wrong. The trouble is how its parts are joined. This chapter is about five principles for joining classes, so that you can change and test one part without shaking all the others. Their first letters make the word SOLID.

## What you will be able to do

- See whether the parts of a class belong together, and how much it depends on others
- Use the five principles, each for the problem that it solves
- Replace the real world by simple stand-ins in a test
- Choose between “is a” and “has a”
- Recognize when it is too much
- Give two entrances of TaskFlow the same rules

## What you need

You should know classes, inheritance and interfaces from the C# book. Chapter 7 showed the same ideas for single methods: one job each, and no hidden clock.

{{lessons}}
