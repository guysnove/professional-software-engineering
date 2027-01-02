# 5. What TaskFlow says about itself

Status: accepted (book 2, chapter 29)

## Situation

Nobody was told when TaskFlow was down. And nobody was told that e-mails had been given up: one line among thousands.

## Decision

- **Numbers** with the classes that .NET brings along (`Meter`). They are counted always, and cost almost nothing.
- **OpenTelemetry** sends them, and the traces, if an address is set. It is a standard, so we are free to choose the collector later.
- **Two pages for health.** `/health` is for machines that restart TaskFlow or go back to an older version. It only says what a restart can repair. `/health/details` is for people and the guard.
- **The guard** is a small script on another computer.

## What follows

- The names of the numbers are a promise now. Whoever renames one breaks an alarm.
- Three more packages have to be kept up to date.
- The alarms for errors and slow pages (A-2, A-3) need a collector. Until then, we look into the log each week.

## What we did not choose

- **The package of one particular vendor.** Changing later would mean changing the code.
- **Only the log.** To find out how slow the list is for everybody, one would have to add up thousands of lines.
- **E-mails that are stuck make `/health` unhealthy.** Then a healthy version would be taken back, because of a mail server.
