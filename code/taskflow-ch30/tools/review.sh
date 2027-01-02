#!/bin/sh
# Everything about a version that a machine can check, in one run. One line of evidence for each claim (book 2, chapter 30).
#   sh tools/review.sh                 takes some minutes. Then read docs/review.md: the other half is for people
url=http://127.0.0.1:5077; t=$(mktemp -d); bad=0
claim() { # the claim, and a command whose last line is the evidence
  what=$1; shift
  if "$@" > "$t/out" 2>&1; then mark="ok      "; else mark="NOT OK  "; bad=1; fi
  printf '%s %-34s %s\n' "$mark" "$what" "$(grep -v '^ *$' "$t/out" | tail -1 | cut -c1-130)"
}
build()   { dotnet build TaskFlow.slnx -warnaserror --nologo > "$t/b" 2>&1; r=$?; grep -o '[0-9]* Warning(s)' "$t/b"; return $r; }
format()  { dotnet format TaskFlow.slnx --verify-no-changes > "$t/f" 2>&1 && echo "nothing to change"; }
tests()   { dotnet test TaskFlow.slnx --no-build --nologo --filter "$1" > "$t/t" 2>&1; r=$?; grep -o 'Failed: *[0-9]*, Passed: *[0-9]*' "$t/t" | tr -s ' '; return $r; }
holes()   { dotnet list TaskFlow.slnx package --vulnerable --include-transitive > "$t/v" 2>&1; [ "$(grep -c 'has no vulnerable packages' "$t/v")" = 5 ] && echo "5 of 5 projects have no package with a known hole today"; }      # wait for the good news: without a network, there is none
traced()  { # a plan may have no test yet, but what is in current.md is built
  dotnet run tools/trace.cs > "$t/r"; r=0
  for id in $(grep 'NO TEST YET' "$t/r" | cut -d' ' -f1); do grep -q "^| $id |" docs/requirements/current.md && { echo "no test: $id"; r=1; }; done
  [ $r = 1 ] || echo "$(grep 'have a test' "$t/r") The others are not built yet"; return $r; }
deliver() { URL=$url WAIT=10 sh Deploy/deploy.sh "$1" "$t/app" "$t/srv" > "$t/d" 2>&1; }
first()   { dotnet publish TaskFlow -c Release -o "$t/app" --nologo -v quiet > /dev/null && deliver 1.1.0 && tail -1 "$t/d"; }
asks()    { sh "$1" $url > "$t/s"; r=$?; echo "$(grep -c '^ok' "$t/s") of $(wc -l < "$t/s") are right"; return $r; }
back()    { echo 'ConnectionStrings__TaskFlow="Data Source=/no/such/folder/taskflow.db"' > "$t/srv/settings.env"; deliver 1.1.1; rm "$t/srv/settings.env"; grep "is back" "$t/d" && sh Deploy/smoke.sh $url > /dev/null && grep "is back" "$t/d"; }
backup()  { sh Deploy/backup.sh "$t/srv" "$t/elsewhere"; }
restore() { # destroy everything, bring it back, and somebody from before can still be found
  before=$(people); kill "$(cat "$t/srv/pid")"; sleep 2; rm -rf "$t/srv/data"; mkdir "$t/srv/data"
  cp -r "$t"/elsewhere/taskflow-*/* "$t/srv/data"; deliver 1.1.0 || return 1
  [ "$before" -gt 0 ] && [ "$before" = "$(people)" ] && sh Deploy/smoke.sh $url > /dev/null && echo "destroyed, and $before account(s) brought back"
}
people()  { strings "$t/srv/data/taskflow.db" 2>/dev/null | grep -o 'try-[0-9-]*@example.com' | sort -u | wc -l; }

claim "builds without a warning"         build
claim "has one style"                    format
claim "does what the tests say"          tests "Category!=E2E&Category!=Growth"
claim "works in a real browser"          tests "Category=E2E"
claim "the rules are tested"             dotnet run tools/coverage.cs --floor 75
claim "what is built has a test"         traced
claim "the documents lead somewhere"     dotnet run tools/links.cs
claim "no known holes"                   holes
claim "can be delivered"                 first
claim "answers after the delivery"       asks Deploy/smoke.sh
claim "a new user gets through"          asks Deploy/first-user.sh
claim "a bad version takes itself back"  back
claim "a backup can be made"             backup
claim "and brought back"                 restore
[ -f "$t/srv/pid" ] && kill "$(cat "$t/srv/pid")"
rm -rf "$t"
exit $bad
