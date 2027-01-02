#!/bin/sh
# A few quick questions to a version that has just been started:   sh Deploy/smoke.sh http://127.0.0.1:5000
url=$1; bad=0
ask() { # what, the address, what must be in the answer
  if curl -s -m 5 -H "X-Forwarded-Proto: https" -w ' status=%{http_code}' "$url$2" | tr '\n' ' ' | grep -q "$3"; then echo "ok       $1"; else echo "NOT OK   $1"; bad=1; fi
}
ask "it is alive, and reaches the database" /health "^Healthy status=200"
ask "the page for signing in is there"      /account/signin "<form.* status=200"
ask "the styles are there"                  /lib/bootstrap/dist/css/bootstrap.min.css "status=200"
ask "nobody gets in without signing in"     /Tasks "status=302"
ask "the API says no in its own way"        /api/tasks "status=401"
exit $bad
