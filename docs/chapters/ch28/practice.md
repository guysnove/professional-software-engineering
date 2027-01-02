---
chapter: 28
---

# Practice for chapter 28

Four small tools against silence, and three things to think through.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise again-or-stop}}

{{exercise growing-pause}}

{{exercise only-once}}

{{exercise blow-the-fuse}}

## The button { #button }

A customer clicks on “Order”. Your server saves the order, and then asks the payment service to take the money. After ten seconds, there is no answer. What do you save, what do you show the customer, and what happens next?

<details class="answer" markdown="1">
<summary>Show a possible way</summary>

- Save: the order with the status “payment unknown”, and the key that you have sent along (the number of the order).
- Show: “We have received your order. We are still waiting for the confirmation of the payment, and will send you an e-mail. You do **not** have to order again.”
- Afterward: a job in the background asks again with the **same** key, with growing pauses. The payment service answers either “done already” or takes the money now. Then the status is changed, and the e-mail goes out.
- After an hour without an answer: a person looks at it.

What you do not do: show “Failed”, and let the customer order again.
</details>

## Call or letter? { #callorletter }

Would you use a call or a queue? (a) Is this seat still free? (b) Make a small picture out of a large one. (c) Write the change into the statistics. (d) Check the password when signing in. (e) Tell the warehouse that something has been ordered.

<details class="answer" markdown="1">
<summary>Show our answers</summary>

(a) and (d) are calls: without the answer, it cannot go on. (b), (c) and (e) are letters: the person does not have to wait for it. With (b), the page needs a placeholder until the picture is ready. And (e) must not get lost, so use an outbox.
</details>

## Draw the gaps { #gaps }

Take a process in a program of yours that does two or more things one after the other: saving, sending, telling somebody. Write the steps below each other, and draw an arrow into each space in between: “The plug is pulled here.” What is the state then, and who notices it?

<details class="answer" markdown="1">
<summary>Show what people often find</summary>

- At least one arrow after which nobody would ever notice anything.
- Often, it is enough to change the order: first what can be repeated without harm, and last what cannot be taken back.
- Two steps in the same database can be put into one transaction. This takes an hour.
- For a step with a foreign service, the outbox is left. Is it worth it? Ask what a lost one costs.
</details>
