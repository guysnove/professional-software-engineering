---
chapter: 15
---

# Practice for chapter 15

Small pieces of an API, without the web around them.
{ .lead }

Your work is saved in this browser.

## Four programs { #programs }

{{exercise status-for}}

{{exercise page-of}}

{{exercise pay-once}}

{{exercise what-breaks}}

## Repair these addresses { #addresses }

1. `GET /deleteUser?id=7`
2. `POST /getAllOrdersOfCustomer` with the customer in the body
3. `GET /order/12/order_lines/3`
4. `POST /cancelOrder/12`

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

1. `DELETE /users/7`. Something that deletes must never be a `GET`.
2. `GET /customers/7/orders`, or `GET /orders?customer=7`. In pages, of course.
3. `GET /orders/12/lines/3`. Plural, and small letters with hyphens.
4. `POST /orders/12/cancellation`, or `PUT /orders/12/status`. If you want to know later who canceled it and why, a cancellation is a thing of its own.
</details>

## Breaking or harmless? { #breaking }

1. The answer gets a new field `createdBy`.
2. The field `price` was a number, and now it is a text with the currency: `"12.50 USD"`.
3. A title may have 120 characters now, and no longer only 80.
4. Without `pageSize`, 50 entries come now, and no longer 20.
5. An error that was 500 is now 400.

<details class="answer" markdown="1">
<summary>Show the answer</summary>

1. Harmless, for programs that ignore unknown fields.
2. Breaking. Whoever calculates with it fails. Better: a new field `currency` next to it.
3. Harmless for those who send. But whoever *reads* and has reserved 80 characters may be surprised.
4. Breaking. Somebody has relied on 20 and calculates the number of pages from it.
5. A repair, and still something changes: programs that tried again at 500 now give up. This is probably what you want. Announce it.
</details>

## The night script { #night }

A script sends 5,000 orders to a partner each night, one after the other. Sometimes, it stops in the middle, and somebody starts it again in the morning. Then some orders are there twice. What do you suggest?

<details class="answer" markdown="1">
<summary>Show one possible answer</summary>

Give each order a key that is stored **with the order**, before the first try. Send it along as `Idempotency-Key`. Then the script may simply start from the beginning. Also: mark each order as sent after the answer 201, set a time limit for each call, wait longer after each 429 or 5xx, and write down at the end which ones did not work.
</details>
