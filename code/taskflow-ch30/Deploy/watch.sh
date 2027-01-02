#!/bin/sh
# The guard. Let it run on ANOTHER computer: whoever lies in the same bed does not notice that the house is burning.
#   KEY=... ALARM="mail -s TaskFlow somebody@example.com" sh Deploy/watch.sh https://taskflow.example.com
# It reports only if something CHANGES. So nobody gets 120 messages in an hour, and learns to ignore them.
url=$1; every=${EVERY:-30}; alarm=${ALARM:-cat}; bad=0; was=Healthy; mails=Healthy; rounds=0
say() { echo "$(date +%H:%M:%S) $1" | $alarm; }
while :; do
  if [ "$(curl -s -m 10 "$url/health")" = Healthy ]; then
    [ "$was" = Healthy ] || say "over: TaskFlow answers again"
    bad=0; was=Healthy
    now=$(curl -s -m 10 -H "X-Monitoring-Key: $KEY" "$url/health/details")
    case $now in
      '{"status":"Healthy"'*)  [ "$mails" = Healthy ]  || say "over: the e-mails get out again"; mails=Healthy ;;
      '{"status":"Degraded"'*) [ "$mails" = Degraded ] || say "A-4, tomorrow: e-mails are stuck: $(echo "$now" | grep -o '[0-9]* waiting[^"]*')"; mails=Degraded ;;
      *)                       [ "$mails" = unknown ]  || say "A-4, tomorrow: no details. Is the key right?"; mails=unknown ;;
    esac
  else
    bad=$((bad + 1))                                         # once can be chance: a restart, or a cable
    [ "$bad" -eq 2 ] && { was=down; say "A-1, NOW: TaskFlow does not answer. What to do: docs/operations.md"; }
  fi
  rounds=$((rounds + 1))
  [ -n "$ALIVE" ] && [ $((rounds % 10)) -eq 1 ] && curl -s -m 10 "$ALIVE" > /dev/null     # “I am still here”, for a service that misses it (A-5)
  [ -n "$ROUNDS" ] && [ "$rounds" -ge "$ROUNDS" ] && exit 0
  sleep "$every"
done
