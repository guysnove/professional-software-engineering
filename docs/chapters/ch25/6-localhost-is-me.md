---
chapter: 25
lesson: 6
needs:
  - "25.2 ports"
  - "20.2 borders"
---

# “Here” is somewhere else

Two people are on the phone. “The key is **here** on the table”, says one. The other one looks at **his** table. Nothing there. “Here” is always where the speaker is standing. For computers, this word is `localhost`.

## The trap

Your program runs on your computer, and so does the database. You connect to `localhost`, and it works. Then you put both into containers. “Connection refused.” Nothing has changed, has it?

::: rule `localhost` means: myself
Inside a container, `localhost` is **this container**, and not your computer, and not the one next to it.
:::

## They know each other by name

Containers on a common network find each other by their **names**. Docker keeps a small telephone book. In TaskFlow, one is called `app` and the other one `proxy`. We looked at it from inside `app`:

```text
> getent hosts proxy app
172.31.25.3     proxy
172.31.25.2     app

> (connect to localhost, port 80, where the proxy should be)
Connection refused
```

So in the settings of the proxy, it says `http://app:8080`, and not `http://localhost:8080`.

{{fig ch25-net | The browser reaches the proxy through an open port. The proxy reaches the app by its name. There is no way from outside to the app | One open door, at the proxy. Everything behind it is reachable only from inside.}}

## Who may come in?

A port that you do not open with `-p` cannot be reached from outside. This is not a disadvantage, but a gift: the database, or the app behind the proxy, is simply **not there** for the rest of the world.

{{sim names25}}

::: example Open for whom?
`-p 8080:80` opens the door for **everybody** in the network: also for the others in the café whose Wi-Fi you are using. With `-p 127.0.0.1:8080:80`, it is open only for your own computer. In our `compose.yaml`, it is written like this. And be careful: Docker sets its own rules in the firewall of Linux. A port that you believed to be blocked may be open.
:::

::: why
Why do the containers have names, and not simply fixed addresses? Because they come and go. If `app` is thrown away and started anew, it perhaps gets another address. The name stays. You know the idea: ask for a **role**, and not for a certain object (10.3). Whoever is called `app` today gets the calls.
:::

::: mistakes
- **`localhost` in the connection to the database**, and then searching for two hours.
- **Opening the port of the database**, “so that I can look into it”. Everybody else can, too.
- **Mixing up the two numbers** in `-p 8080:80`. Outside first, then inside.
:::

## Quick check

{{ask ch25-6}}

## Explain it yourself

{{tell ch25-6}}
