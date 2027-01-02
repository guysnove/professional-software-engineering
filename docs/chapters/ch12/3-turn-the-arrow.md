---
chapter: 12
lesson: 3
needs:
  - "12.2 the four layers"
  - "8.6 let the details fit you"
---

# Turn the arrow around

A lamp is soldered to the cable in the wall. It works. If you want another lamp, you need an electrician, and the wall is opened. Somebody had a better idea: a socket in the wall, and a plug on each lamp. Now the lamp follows the socket, and not the house the lamp.

## The problem

{{code 12/Flip/Program.cs 8-15}}

The rule is: “remind three days before”. It will live for years. The mail program is a detail that may change next spring. But the rule **mentions** the detail by name. If the detail changes, the rule must be touched. And you cannot test the rule without sending real mail.

What matters most depends on what changes most often. The arrow points the wrong way.

## The socket

{{code 12/Flip/Program.cs 17-29}}

{{output flip}}

`IMessages` belongs to the **rule**. It says what the rule needs, in the words of the rule. `MailMessages` follows it. So does `Outbox`, which the test uses.

::: rule The dependency rule
Code for details may depend on code for rules. Code for rules **never** depends on code for details.
:::

“Depends on” means here: it **mentions the other by name**. Who *calls* whom is another question.

{{fig ch12-flip | Above: the rule points to the mail program. Below: the rule points to the interface that stands next to it, and the class for mail points to this interface from the right. | Before and after. The call still goes from left to right. But the arrow in the code now points to the left.}}

{{sim flip}}

::: example Calls go out, names point in
While the program runs, `Reminder` still calls the mail program. Nothing has changed there. But in the code, `Reminder` no longer knows that there is mail. You could delete `MailMessages`, and `Reminder` would still compile.
:::

::: why
Is this not a lot of effort for one call? For one call, yes. It pays off at **one** border: between the rules of your program and the world outside. There, you get three things for it: rules without technology, tests without technology, and details that can be exchanged. Inside a layer, classes may simply use each other.
:::

::: mistakes
- **The interface belongs to the detail:** `ISmtpClient` with `SetPort` and `EnableSsl`. Then the rule has to know about ports again. It must speak the language of the rule.
- **The interface lies in the project of the details.** Then the arrow still points there.
- **Turning all arrows around.** Only those that point from a rule to a detail.
:::

## Quick check

{{ask ch12-3}}

## Explain it yourself

{{tell ch12-3}}
