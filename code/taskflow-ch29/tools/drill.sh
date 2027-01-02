#!/bin/sh
# An exercise, like a fire drill: a wrong setting, as it could happen on a server. Nothing real is touched.
#   sh tools/drill.sh          the report of the first time: docs/incidents/2027-01-02-wrong-setting.md
cd "$(dirname "$0")/.." || exit 1
here=$(mktemp -d); url=http://127.0.0.1:5199
say() { echo "$(date +%H:%M:%S)  $*"; }
health() { curl -s -m 2 "$url/health" || echo "no answer"; }
start() {
  (cd "$here" && ASPNETCORE_ENVIRONMENT=Production ASPNETCORE_URLS=$url ConnectionStrings__TaskFlow="Data Source=$1" exec dotnet app/TaskFlow.dll) > "$here/log.txt" 2>&1 &
  app=$!
  for _ in 1 2 3 4 5 6 7 8 9 10; do sleep 1; [ "$(health)" = Healthy ] && break; kill -0 $app 2>/dev/null || break; done
}

dotnet publish TaskFlow -o "$here/app" -v quiet --nologo || exit 1
start "$here/taskflow.db";            say "TaskFlow is running. Health: $(health)"
kill $app; wait $app 2>/dev/null
start "$here/dta/taskflow.db";        say "Somebody has changed the folder of the database. Health: $(health)"
kill -0 $app 2>/dev/null && say "The process is running" || say "The process has ended"
say "The log: $(grep -o "The folder for the database[^\"\\]*" "$here/log.txt" | head -1 | sed "s#$here/##")"
start "$here/taskflow.db";            say "The old setting is back. Health: $(health)"
kill $app; wait $app 2>/dev/null; rm -rf "$here"
