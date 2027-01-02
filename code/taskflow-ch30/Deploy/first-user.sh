#!/bin/sh
# Walks the way of a new user through a running TaskFlow:   sh Deploy/first-user.sh http://127.0.0.1:5000
# It creates an account. So only for a trial server, and never for the real one.
url=$1; bad=0; who="try-$(date +%s)-$$@example.com"; jar=$(mktemp); trap 'rm -f "$jar"' EXIT
token() { curl -s -m 10 -b "$jar" -c "$jar" "$url$1" | grep -o '__RequestVerificationToken" type="hidden" value="[^"]*' | head -1 | sed 's/.*value="//'; }
send()  { page=$1; to=$2; shift 2; curl -s -m 10 -o /dev/null -w '%{http_code}' -b "$jar" -c "$jar" --form-string "__RequestVerificationToken=$(token "$page")" "$@" "$url$to"; }
tell()  { if [ "$2" = "$3" ]; then echo "ok       $1"; else echo "NOT OK   $1 ($2 instead of $3)"; bad=1; fi; }
tell "registers"                 "$(send /account/register /account/register --form-string DisplayName=Try --form-string "Email=$who" --form-string Password=correct-horse-77 --form-string ConfirmPassword=correct-horse-77)" 302
tell "adds a task"               "$(send /tasks/new /tasks/new --form-string "Title=Call the bank" --form-string Priority=High)" 302
id=$(curl -s -m 10 -b "$jar" "$url/api/tasks" | grep -o '"id":[0-9]*' | head -1 | cut -d: -f2)
tell "a program sees it, too"    "$(curl -s -m 10 -b "$jar" "$url/api/tasks" | grep -c 'Call the bank')" 1
tell "finishes it"               "$(send /tasks "/tasks/$id/done")" 302
tell "a stranger does not get it" "$(curl -s -m 10 -o /dev/null -w '%{http_code}' "$url/api/tasks/$id")" 401
exit $bad
