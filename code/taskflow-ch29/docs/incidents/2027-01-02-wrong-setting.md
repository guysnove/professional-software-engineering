# Exercise: a wrong setting, and TaskFlow does not start

**This was an exercise** (`sh tools/drill.sh`), on our own computer. Nobody was affected.

**In short:** A typing mistake in the folder of the database, and TaskFlow ended at once when it was started. On a real server, nobody could have used it until the old setting was back. No data was lost.

## What people would have noticed

Everybody: no page at all. On our server, `Restart=always` would have started TaskFlow again every few seconds, and it would have ended again each time.

## The course of events

| Time | What happened |
|---|---|
| 10:46:45 | TaskFlow is running. `/health` answers `Healthy` |
| 10:46:46 | It is started with the folder `dta` instead of `data`. `/health` does not answer. The process has ended |
| 10:46:46 | In the log, among 17 lines: `SQLite Error 14: 'unable to open database file'` |
| 10:46:48 | It is started with the old setting. `Healthy` |

## Why?

- TaskFlow ended, because it could not open its database. This is right. Without a database, it cannot do anything.
- It could not open it, because the folder did not exist.
- The folder did not exist, because a setting was changed, and **nothing tried it out** before it went to the server.
- And **nobody would have been told**. We only saw it because we were looking.

## What went well, and what did not

- Well: it stopped at once and aloud, and did not create an empty database somewhere else.
- Well: the way back took two seconds.
- Not well: you have to know what “unable to open database file” means. The log does not say **which** file.

## What we change

| What | Who | Until |
|---|---|---|
| Say in the log which folder is missing | we | Done on the same day |
| Try out a new version before all users get it, and go back by ourselves if it is not healthy | we | Done in Chapter 24: `Deploy/deploy.sh` |
| An alarm if `/health` does not answer | we | Done in Chapter 29: `Deploy/watch.sh` |
