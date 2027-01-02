# Look after TaskFlow

For whoever is on duty. If something is wrong **right now**, go straight to [what to do](#what-to-do).

## What TaskFlow tells us

| Signal | Where | Good for |
|---|---|---|
| Log | Standard output. In production, one JSON line for each event, with a `TraceId` | What happened with **this** request? |
| Numbers | `dotnet-counters monitor -n TaskFlow --counters TaskFlow`, or a collector | How is it going for **everybody**? |
| Health | `/health`, and `/health/details` with the key | Is somebody needed? |

With `OTEL_EXPORTER_OTLP_ENDPOINT`, numbers and traces go to a collector that understands OpenTelemetry. Without it, nothing is sent.

## The numbers

| Name | What it counts | Usual | Have a look if |
|---|---|---|---|
| `taskflow.tasks.completed` | Tasks that were marked as done | More by day than by night | It is 0 on a whole working day |
| `taskflow.emails` | Tries to send an e-mail, by `outcome`: `sent`, `failed`, `given_up` | Almost all `sent` | `given_up` appears |
| `taskflow.email.duration` | How long one try took | Below 2 seconds | It gets close to 30 |
| `taskflow.request.queries` | How many queries one request needed | At most 10 | A page needs many more than last week |
| `http.server.request.duration` | How long a request took. ASP.NET Core counts this by itself, by page and status | 95 of 100 below 100 ms | See A-2 and A-3 |

No number carries a name, an address or a title.

## What we aim at

In 28 days:

| What people notice | Aim | So we may have |
|---|---|---|
| TaskFlow answers | 99.5 % | About 3 hours and 20 minutes without an answer |
| The list comes within one second | 99 % of the requests | 1 slow one in 100 |
| An e-mail is out within 10 minutes | 99 % | 1 late one in 100, but none that is given up without somebody knowing it |

If it is used up, we first make TaskFlow more reliable, and build new things afterward.

## The alarms

`Deploy/watch.sh` runs on **another** computer.

| Alarm | When | How loud |
|---|---|---|
| A-1 | `/health` is not `Healthy` twice in a row, 30 seconds apart | Wake somebody |
| A-2 | More than 2 of 100 requests fail with a 500, for 5 minutes | Wake somebody |
| A-3 | More than 5 of 100 lists take longer than a second, for 15 minutes | Tomorrow |
| A-4 | `/health/details` says `Degraded`: e-mails are stuck | Tomorrow |
| A-5 | The guard itself has not reported for an hour | Tomorrow |

`watch.sh` sends A-1 and A-4. A-2 and A-3 need a collector that adds up the numbers. We do not have one yet.

## What to do

### A-1: TaskFlow does not answer

1. Was something delivered in the last hour? **Go back first**, and understand later: [Deliver, and go back](delivery.md).
2. Is the process running? If not, the last lines of the log say why.
3. Is the disk full? `df -h`
4. If it is still down after 15 minutes, call the second person on the list.

### A-2: many errors

1. Was something delivered? Go back first.
2. Which page? Look for `"Status":500` in the log.
3. Take one `TraceId`, and search for it. All lines of this request have it.

### A-3: slow

1. Which page? All of them, or only one?
2. Does it need more queries than usual? The number is at the end of each line: `12 queries`.
3. Then as in [How fast is TaskFlow?](performance.md): measure, and do not guess.

### A-4: e-mails are stuck

1. `given up`: open `/admin/emails`. The reason is there.
2. Repair the reason. Most of the time, it is a setting (`Email:Server`, `Email:Port`, a password that has expired).
3. Then click on “Try all again”. Nothing has been lost.
4. `overdue`, but none given up: nobody is sending at all. Look for `Looking into the outbox failed` in the log.

### A-5: the guard is silent

Is its computer running? Until it is back, look at `/health` yourself now and then.

## On quiet days

| How often | What |
|---|---|
| Each week | Look through the new kinds of errors in the log. Merge the updates of the packages |
| Each night | The [backup](#the-backup). By itself |
| Each month | Bring back a backup on another computer, and sign in there. Only then is it a backup |
| Each quarter | Do an exercise: break something on purpose, and use this page. Look at the [debts](tech-debt.md) |
| After each incident | A [report](incidents/template.md), without looking for somebody to blame |

## The backup

`Deploy/backup.sh` makes one while TaskFlow is running. Let `cron` start it each night, with a folder on **another** disk or computer:

```text
15 2 * * *  ALIVE=https://a-service-that-misses-it sh /srv/taskflow/current/Deploy/backup.sh /srv/taskflow /mnt/other/taskflow
```

Each backup is a folder: the database, and the keys for the sign-in. The newest 14 stay. At the end, the script reports to the address in `ALIVE`. If this message does not come, the service there raises the alarm.

**Bring it back:** stop TaskFlow, put `taskflow.db` and `keys` from the folder into `/srv/taskflow/data`, and start it. What was entered after the backup is gone. This is up to one day, and we have decided that this is acceptable.

`sh tools/review.sh` tries all of this out: backup, destroy, bring back, sign in.
