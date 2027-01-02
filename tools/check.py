"""Builds the book and stops if something is wrong. The publishing job runs this file, so a mistake that it can see never goes online.

It checks: words left over from the video lessons, words that claim too much, the parts of each lesson, quizzes and questions,
lesson numbers, code boxes and line numbers, links inside the book, spelling, and private data. tools/run_code.py checks the programs."""
import glob, json, os, re, subprocess, sys
from collections import Counter
from html.parser import HTMLParser
from urllib.parse import unquote, urljoin, urlparse
import yaml

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
ERR = []
def bad(where, what): ERR.append(f"{where}: {what}")
def read(p): return open(p, encoding="utf-8-sig").read()
class Strict(yaml.SafeLoader):
    """YAML quietly keeps the LAST of two entries with the same name. Then the page of the first one shows something wrong."""
    def construct_mapping(self, node, deep=False):
        names = [self.construct_object(k, deep=True) for k, _ in node.value]
        for n in {n for n in names if names.count(n) > 1}: bad(FILE[0], f"the name {n} is there twice")
        return super().construct_mapping(node, deep)
FILE = [""]
def data(n): FILE[0] = f"data/{n}.yml"; return yaml.load(read(f"data/{n}.yml"), Loader=Strict) or {}

VIDEO = r"\b(videos?|on (the )?screen|narrat\w+|in this course|this course|slides?|subtitles?|transcripts?|recording|pause here|see you|welcome back|let['’]s dive|you['’]ll (see|hear)|dot net|c sharp|dot cs|equals equals)\b"
BRITISH = r"\b(colou?rs?(?<!color)(?<!colors)|centre\w*|optimis(?!ti|m\b)\w+|organis\w+|behaviour\w*|favour\w*|recognis\w+|characteris\w+|analys(e|ed|ing)|grey|whilst|practise\w*|cancelled|licence|programme|judgement)\b"
SECRET = r"(?<!#:package )\b[\w.+-]+@(?!\d+\.\d|[Ee]xample\.(?:com|org)|anthropic)[\w-]+\.\w+|\bsk-[A-Za-z0-9-]{12,}|gh[pousr]_\w{20,}|AKIA\w{16}|C:\\Users"
# These words are often wrong, because there is an exception. Every use must be read once and written into tools/claims-ok.txt.
CLAIM = r"\b(always|never|every|nobody|everyone|everybody|nothing|only|impossible|all|none|any|must|cannot|best|worst|most)\b"

def prose(t):
    """The words that a reader sees, without code and marks."""
    t = re.sub(r"^---\n.*?\n---\n", "", t, flags=re.S); t = re.sub(r"^```.*?^```", "", t, flags=re.S | re.M)
    t = re.sub(r"^\{\{(?!fig).*\}\}$", "", t, flags=re.M); t = re.sub(r"^\{\{fig \S+ \|", "", t, flags=re.M); t = re.sub(r"^::: ?\w*", "", t, flags=re.M)
    t = re.sub(r"\]\([^)]*\)(\{[^}]*\})?", "", t).replace("[", ""); t = re.sub(r"</?a\b[^>]*>", "", t); return re.sub(r"<[^>]+>|\{[^}\n]*\}|`[^`]*`|https?://\S+", " ", t)

pages = sorted(glob.glob("docs/**/*.md", recursive=True)); quizzes, questions, exercises, tell, words = (data(n) for n in ("quizzes", "questions", "exercises", "tell", "glossary"))
texts = {os.path.relpath(p, "docs"): prose(read(p)) for p in pages}
def strings(x): return [x] if isinstance(x, str) else [s for v in (x.values() if isinstance(x, dict) else x) for s in strings(v)] if isinstance(x, (dict, list)) else []
for n in ("quizzes", "questions", "tell", "glossary"): texts[f"data/{n}.yml"] = re.sub(r"`[^`]*`", " ", "\n".join(strings(data(n))))
texts["data/exercises.yml"] = re.sub(r"`[^`]*`", " ", "\n".join(s for x in exercises.values() for s in [x["title"], x["task"], *x["hints"], *[t["hint"] for t in x["tests"]]]))
texts["sims.js"] = " ".join(m[1] for m in re.finditer(r'"((?:[^"\\\n]|\\.)*)"', read("docs/assets/js/sims.js")) if " " in m[1] and "<" not in m[1] and re.match("[A-Z“]", m[1]))
for p in glob.glob("figures/*.svg"): texts[p] = " ".join(re.findall(r">([^<>]+)</text>", read(p)))

count = Counter()
for n, w in texts.items():
    if n != "about.md":
        for m in re.finditer(VIDEO, w, re.I): bad(n, f"sounds like a video: “{w[max(0, m.start() - 30):m.end() + 20].strip()}”")
    for m in re.finditer(BRITISH, w, re.I): bad(n, f"British spelling: {m[0]}")
    for m in re.finditer(r"\b(\w+) \1\b", w):
        if m[1] not in ("had", "that", "no", "yes"): bad(n, f"word twice: {m[0]}")
    for m in re.finditer(r"\bTODO\b|lorem|\w ,|\w \.(?=\s|$)|“[^”\n]*\n\n", w): bad(n, f"check this mark: “{w[max(0, m.start() - 20):m.end() + 10].strip()}”")
    for m in re.finditer(r"\b(a) (?=[aeio]\w)|\b(an) (?=[bcdfgjklmnpqrstvwxyz])", w, re.I):
        if not re.match(r"(one|eu|equals|SDK|ADR|MVC|HT|and |or )", w[m.end():m.end() + 6], re.I): bad(n, f"a or an: “{m[0]}{w[m.end():m.end() + 8]}”")
for p in glob.glob("docs/**/*.md", recursive=True) + glob.glob("data/*") + glob.glob("docs/assets/js/*.js") + glob.glob("code/**/*.*", recursive=True) + glob.glob("*.*"):
    if os.path.isfile(p) and not p.endswith((".ico", ".woff2", ".png", ".webp")):
        for m in re.finditer(SECRET, read(p)): bad(p, f"looks like private data: {m[0]}")

# ---------- words that claim too much ----------
ok = set(read("tools/claims-ok.txt").split("\n")) if os.path.exists("tools/claims-ok.txt") else set(); claims = []
for n, w in texts.items():
    for s in re.split(r"(?<=[.!?:”])\s+|\n+|\|", w):
        s = re.sub(r"\s+", " ", s).strip(" *-#")
        if re.search(CLAIM, s, re.I) and len(s.split()) > 3: claims.append((n, s))
if "--claims" in sys.argv:   # after reading them all: write down that each one was read
    for n, s in claims:
        if s not in ok: print(f"{n}: {s}")
    open("tools/claims-ok.txt", "w", encoding="utf-8").write("\n".join(sorted({s for n, s in claims})) + "\n")
else:
    for n, s in claims:
        if s not in ok: bad(n, f"does this claim too much? Read it, then run check.py --claims: “{s}”")

# ---------- lessons ----------
used = Counter(); chapters = data("book"); titles = {}
for p in pages:
    for m in re.finditer(r"^\{\{(\w+) ?(.*?)\}\}$", read(p), re.M): used[m[1], m[2].split(" |")[0].strip() if m[1] == "fig" else m[2]] += 1
sims = re.findall(r"^  S\.(\w+) = \{ at: \[(\d+), (\d+)\]", read("docs/assets/js/sims.js"), re.M)
for p in pages:
    m = re.search(r"ch(\d+)/(\d+)-", p)
    if not m: continue
    t, n = read(p), os.path.relpath(p, "docs"); c, l = int(m[1]), int(m[2]); meta = yaml.safe_load(t.split("---")[1]); titles[f"{os.path.basename(p)}", c] = re.search(r"^# (.+)$", t, re.M)[1]
    if (meta["chapter"], meta["lesson"]) != (c, l): bad(n, "chapter or lesson number does not fit the file name")
    body = t.split("---\n", 2)[2]; start = body.split("\n## ")[0]
    if len(start.split()) < 35: bad(n, "no motivation before the first heading")
    for what, rx in {"a definition or a main idea": r"^::: (rule|idea) ", "common mistakes": r"^::: mistakes", "a quick check": r"^\{\{ask ", "explain it yourself": r"^## Explain it yourself\n\n\{\{tell ", "an experiment or a program": r"^\{\{(sim|code) ", "an example or a reason": r"^::: (example|why)"}.items():
        if not re.search(rx, t, re.M): bad(n, f"has no {what}")
    if t.count("\n::: ") != len(re.findall(r"^:::$", t, re.M)): bad(n, "a box is not closed")
    if not meta.get("needs"): bad(n, "does not say what to know before")
    for x in meta.get("needs", []):
        k = re.match(r"(\d+)\.(\d+) ", x)
        if k and (int(k[1]), int(k[2])) >= (c, l): bad(n, f"needs {x}, which comes later")
    # "line 37" must exist in one of the code boxes of this page
    shown = {x for a, b in re.findall(r"^\{\{code \S+ (\d+)-(\d+)\}\}", t, re.M) for x in range(int(a), int(b) + 1)}; whole = max([len(read("code/" + f).split("\n")) for f in re.findall(r"^\{\{code (\S+) ", t, re.M)] or [0])
    for x in re.findall(r"\b[Ll]ines? (\d+)", re.sub(r"“[^”]*”|<details.*?</details>", "", body, flags=re.S)):
        if int(x) > whole: bad(n, f"line {x} is in no code box")
for k, c, l in sims:
    f = glob.glob(f"docs/chapters/ch{int(c):02d}/{l}-*.md")
    if not f or f"{{{{sim {k}}}}}" not in read(f[0]): bad("sims.js", f"the experiment {k} is not in lesson {c}.{l}")
for (kind, arg), k in used.items():
    if kind == "sim" and arg not in [s[0] for s in sims]: bad("sims.js", f"no experiment {arg}")
    if kind == "code":
        f, span = arg.rsplit(" ", 1); a, b = map(int, span.split("-")); size = len(read("code/" + f).rstrip("\n").split("\n"))
        if not 1 <= a <= b <= size: bad(f, f"lines {span} do not exist, the file has {size}")
        # a file that got longer or shorter moves the lines: the box would then begin or end in the wrong place
        part = read("code/" + f).lstrip("\ufeff").split("\n")[a - 1:b] or [""]
        if not part[0].strip() or not part[-1].strip() or (f.endswith(".cs") and part[0].strip() in "{}"): bad(f, f"lines {span} begin or end in the wrong place")
for kind, have in {"ask": questions, "exercise": exercises, "tell": tell, "output": json.loads(read("data/outputs.json"))}.items():
    for x in have:
        if not used[kind, x]: bad(f"{kind} {x}", "is in no lesson")

# ---------- questions ----------
def choices(where, q):
    o = q["options"]
    if not q.get("why") or len(q["why"].split()) < 6: bad(where, f"no real explanation: {q['question']}")
    if len(set(o)) != len(o) or not 0 <= q["right"] < len(o): bad(where, f"wrong options: {q['question']}")
    if len(o[q["right"]]) > 45 and len(o[q["right"]]) > 1.9 * max(len(x) for i, x in enumerate(o) if i != q["right"]): bad(where, f"the right answer is much longer than the others: {q['question']}")
for g, qs in questions.items(): [choices(g, q) for q in qs]
place = Counter()
for c, qs in quizzes.items():
    for q in qs:
        f, t = q["read"]
        if titles.get((f, c)) != t: bad(f"quiz {c}", f"{f} is not called “{t}”")
        if "options" in q: choices(f"quiz {c}", q); place[c, q["right"]] += 1
        elif not q.get("answer"): bad(f"quiz {c}", f"no answer: {q['question']}")
    if len([1 for (a, r) in place if a == c]) < 4: bad(f"quiz {c}", "the right answers are not spread over all four places")
flat = [q["right"] for qs in questions.values() for q in qs]
if max(Counter(flat).values()) > .5 * len(flat): bad("questions.yml", "the right answer is too often in the same place")
for i, x in exercises.items():
    if len(x["hints"]) < 2 or len(x["tests"]) < 3: bad(i, "needs at least 2 hints and 3 tests")

# ---------- spelling ----------
try:
    from spellchecker import SpellChecker
    known = {x.lower() for x in read("tools/words-ok.txt").split()}; sc = SpellChecker(); seen = {}
    for n, w in texts.items():
        for x in re.findall(r"[A-Za-z][A-Za-z’']+", re.sub(r"\b\w+\.\w+\b", " ", w)): seen.setdefault(re.sub(r"[’']s$|[’']$", "", x), n)
    for x, n in seen.items():
        y = x.lower().replace("’", "'")
        if len(x) > 2 and y not in known and y not in sc and not (y.endswith("s") and y[:-1] in sc): bad(n, f"spelling: {x}")
except ImportError: print("(spelling not checked: pyspellchecker is not installed)")

# ---------- build, and follow each link ----------
r = subprocess.run([sys.executable, "-m", "mkdocs", "build", "--strict", "-q"], capture_output=True, text=True)
if r.returncode: print(r.stdout[-1500:], r.stderr[-3000:], "\n".join(ERR), sep="\n"); sys.exit("The book can't be built.")
class Page(HTMLParser):
    def __init__(s): super().__init__(); s.ids, s.links = set(), []
    def handle_starttag(s, tag, a):
        a = dict(a); s.ids.add(a.get("id"))
        for k in ("href", "src"):
            if a.get(k): s.links.append(a[k])
site = {}
for p in glob.glob("site/**/*.html", recursive=True):
    h = Page(); h.feed(read(p)); site[os.path.relpath(p, "site").replace("index.html", "")] = h
    text = re.sub(r"<(script|pre|code)\b.*?</\1>", "", read(p), flags=re.S)
    for m in re.finditer(r"\{\{|\}\}|^:::|&lt;/?(details|div)|\*\*\w", text, re.M): bad(p, f"a mark is left over: {text[m.start():m.start() + 60]!r}")
    if re.search(r"<p>\s*(- |\d\. )", text): bad(p, "a list is not displayed as a list")
BASE = "https://x/"; own = re.search(r"^site_url: (\S+)", read("mkdocs.yml"), re.M)[1]
for p, h in site.items():
    if p == "404.html": continue
    for l in h.links:
        u = urlparse(urljoin(BASE + p, l.replace(own, BASE)))
        if u.netloc != "x": continue
        f = unquote(u.path[1:])
        if f in site:
            if u.fragment and u.fragment not in site[f].ids and not u.fragment.startswith("try-"): bad(p, f"no place #{u.fragment} in {f or 'the home page'}")
        elif not os.path.isfile("site/" + f): bad(p, f"broken link: {l}")

# Each experiment has a name of its own, and stands in the lesson for which it was written.
at = {}
for name, c, l in re.findall(r"^  S\.(\w+) = \{ at: \[(\d+), (\d+)\]", read("docs/assets/js/sims.js"), re.M):
    if name in at: bad("sims.js", f"the name {name} is there twice")
    at[name] = (int(c), int(l))
for p in glob.glob("docs/chapters/*/[0-9]*.md"):
    here = int(re.search(r"ch(\d+)", p)[1]), int(os.path.basename(p).split("-")[0])
    for name in re.findall(r"\{\{sim (\w+)\}\}", read(p)):
        if at.get(name) != here: bad(os.path.relpath(p, "docs"), f"the experiment {name} belongs to {at.get(name)}")
for n in ("runs", "programs", "exercises", "questions", "quizzes", "tell", "book"): data(n)
print("\n".join(dict.fromkeys(ERR))); print(f"{len(site)} pages, {sum(len(h.links) for h in site.values())} links, {len(claims)} strong sentences, {len(set(ERR))} problems"); sys.exit(bool(ERR))
