"""Small helpers that MkDocs runs while it builds the book.
In the pages you will find marks such as {{code 01/BrightCart/Program.cs 26-41}}. This file turns them into code boxes,
drawings, quizzes and lesson lists. The code itself always comes from the "code" folder, so the book and the code cannot disagree."""
import html, json, re
from functools import lru_cache
from pathlib import Path
from urllib.parse import urlparse
import yaml
from pygments import lexers, token as T

ROOT = Path(__file__).parent
CODE = ROOT / "code"
esc = html.escape
S = {}
PARTS = [("Computer science foundations", 1, 5), ("Clean code and design", 6, 10), ("Architecture", 11, 15), ("Testing, quality and security", 16, 20), ("Teamwork and delivery", 21, 25), ("Performance and production", 26, 30)]
FIRST_BOOK = "https://guysnove.github.io/dotnet-book/"
BLOCKS = {"idea": "The idea in short", "rule": "Definition", "why": "Why is that so?", "example": "Example", "mistakes": "Common mistakes", "own": "On your own", "note": "Good to know"}
KIND = [(T.Comment, "c"), (T.Keyword, "k"), (T.Name.Tag, "k"), (T.Name.Attribute, "a"), (T.Literal.String, "s"), (T.Literal.Number, "n"), (T.Name.Class, "t"), (T.Name.Function, "f"), (T.Name.Builtin, "f")]
LEXER = {".cs": "csharp", ".cshtml": "html", ".html": "html", ".css": "css", ".js": "javascript", ".mjs": "javascript", ".json": "json", ".sql": "sql", ".csproj": "xml", ".slnx": "xml", ".yml": "yaml", ".conf": "nginx", ".sh": "bash", ".service": "ini", ".py": "python"}


def load(name):
    return yaml.safe_load((ROOT / "data" / name).read_text(encoding="utf-8"))


@lru_cache(None)
def lines(path):
    """The lines of one code file, with colors."""
    p = CODE / path
    text = p.read_text(encoding="utf-8-sig").replace("\r", "")
    lex = lexers.get_lexer_by_name(LEXER.get(p.suffix, "docker" if p.name == "Dockerfile" else "text"), stripnl=False, ensurenl=False)
    out = [""]
    for kind, value in lex.get_tokens(text):
        cls = next((c for t, c in KIND if kind in t), "")
        for i, part in enumerate(value.split("\n")):
            if i: out.append("")
            if part: out[-1] += f'<i class="{cls}">{esc(part)}</i>' if cls else esc(part)
    return out


def lab(path):
    """Which kind of lab can open this file: "cs" or nothing."""
    return "cs" if path.endswith(".cs") and "/".join(path.split("/")[:2]) in S["runs"] else ""


def code(arg):
    path, _, span = arg.strip().rpartition(" ")
    a, b = (int(x) for x in span.split("-"))
    ls = lines(path); whole = a == 1 and b >= len([x for x in ls if x]) - 1
    kind = lab(path); S["used"].add(path)
    body = "".join(f'<span class="l" data-n="{n}">{ls[n-1]}\n</span>' for n in range(a, min(b, len(ls)) + 1))
    shown = path.split("/", 1)[1]
    btn = '<button type="button" data-act="run">Run this program</button><button type="button" data-act="step">Step through it</button>' if kind else ""
    where = "" if whole else f'<span class="span">lines {a} to {b}</span>'
    return (f'<figure class="code" data-path="{esc(path)}" data-from="{a}" data-to="{b}"><figcaption><span class="path">{esc(shown)}</span>{where}'
            f'<button type="button" class="copy" data-act="copy">Copy</button></figcaption><pre tabindex="0" style="--w:{len(str(b))}"><code>{body}</code></pre>' + (f'<div class="acts">{btn}</div>' if btn else "") + "</figure>")


def output(arg):
    text = S["outputs"][arg.strip()]
    return f'<figure class="out"><figcaption>What the program prints</figcaption><pre tabindex="0">{esc(text.rstrip())}</pre></figure>'


def fig(arg):
    """A drawing from the "figures" folder. It is part of the page, so it follows the light and dark colors."""
    name, alt, cap = [x.strip() for x in arg.split("|")]
    svg = (ROOT / "figures" / f"{name}.svg").read_text(encoding="utf-8").strip()
    svg = svg.replace("<svg ", f'<svg role="img" aria-label="{esc(alt, True)}" ', 1)
    return f'<figure class="draw">{svg}<figcaption>{inline(cap)}</figcaption></figure>'


def tell(arg):
    """Explain it yourself: first the reader's own words, then the points to compare with."""
    t = S["tell"][arg.strip()]; pts = "".join(f'<li><label><input type="checkbox"><span>{inline(p)}</span></label></li>' for p in t["points"])
    return (f'<section class="tell"><p><strong>{inline(t["question"])}</strong></p><textarea rows="4" aria-label="Your explanation"></textarea>'
            f'<div class="bar"><button type="button" class="cmp">Compare with the book</button></div><div class="pts" hidden><p>Tick the points that are in your answer, in any words.</p><ul>{pts}</ul></div><p class="res" aria-live="polite"></p></section>')


def video(n):
    v = (S["videos"].get(n) or "").strip()
    return v if urlparse(v).scheme in ("http", "https") else ""


def lessons(n, up):
    b = S["book"][n]; rows = "".join(f'<li><a href="{f[:-3]}/"><strong>{esc(t)}</strong> <span>about {m} minutes</span></a></li>' for f, t, m in b["lessons"])
    extra = '<li><a href="practice/"><strong>Practice</strong> <span>exercises with answers</span></a></li><li><a href="quiz/"><strong>Quiz and summary</strong> <span>check what you remember</span></a></li>'
    v = video(n); watch = f'<p><a class="btn alt" href="{esc(v, True)}">Watch the video lesson</a></p>' if v else ""
    return f'<h2 id="lessons">Lessons</h2><ol class="lessons" data-chapter="{n}">{rows}</ol><ul class="lessons more">{extra}</ul>{watch}<p><a href="{up}learning-graph/#ch-{n}">See the ideas of this chapter on the learning graph</a></p>'


def needs(meta, up):
    """The box "Before you start": what the lesson builds on, in this book or in the first one."""
    out = []
    for x in meta.get("needs", []):
        if str(x).startswith("C#"):
            k, _, t = str(x)[2:].strip().partition(" "); out.append(f'<li><a href="{FIRST_BOOK}chapters/ch{int(k):02d}/">C# book, chapter {k}</a>: {inline(t)}</li>')
        else:
            k, _, t = str(x).partition(" "); c, l = map(int, k.split(".")); f = S["book"][c]["lessons"][l - 1]
            out.append(f'<li><a href="{up}chapters/ch{c:02d}/{f[0][:-3]}/">Lesson {k}, {esc(f[1])}</a>: {inline(t)}</li>')
    return f'<aside class="needs"><h2 id="before">Before you start</h2><ul>{"".join(out)}</ul></aside>' if out else ""


def quiz(n):
    out = [f'<div class="quiz" data-chapter="{n}">']
    for k, q in enumerate(S["quizzes"][n], 1):
        read = f' data-read="{q["read"][0][:-3]}/" data-title="{esc(q["read"][1], True)}"' if q.get("read") else ""
        code_ = f'<pre>{esc(q["code"])}</pre>' if q.get("code") else ""
        if "options" in q:
            opts = "".join(f'<label><input type="radio" name="q{k}"{" data-right" if i == q["right"] else ""}><span>{inline(o)}</span></label>' for i, o in enumerate(q["options"]))
            out.append(f'<fieldset data-q="{n}-{k}"{read}><legend>{k}. {inline(q["question"])}</legend>{code_}{opts}<div class="why" aria-live="polite" hidden data-why="{esc(inline(q.get("why", "")), True)}"></div></fieldset>')
        else:
            out.append(f'<fieldset data-q="{n}-{k}" class="open"{read}><legend>{k}. {inline(q["question"])}</legend>{code_}<details><summary>Show the answer</summary><p>{inline(q["answer"])}</p><p class="self">Did you know it? <button type="button" data-know="ok">Yes</button> <button type="button" data-know="miss">Not yet</button></p></details></fieldset>')
    return "".join(out) + "</div>"


def ask(arg):
    """Questions inside a lesson. The answer appears as soon as the reader chooses."""
    out = []
    for k, q in enumerate(S["questions"][arg.strip()], 1):
        short = " short" if max(len(o) for o in q["options"]) < 26 else ""
        opts = "".join(f'<label><input type="radio" name="{arg}-{k}"{" data-right" if i == q["right"] else ""}><span>{inline(o)}</span></label>' for i, o in enumerate(q["options"]))
        out.append(f'<fieldset class="ask{short}"><legend>{k}. {inline(q["question"])}</legend>{small(q["code"]) if "code" in q else ""}<div class="opts">{opts}</div><div class="why" aria-live="polite" hidden data-why="{esc(inline(q["why"]), True)}"></div></fieldset>')
    return f'<div class="quiz">{"".join(out)}</div>'


def small(c):
    return f'<pre class="askcode"><code>{esc(c)}</code></pre>'


def exercise(arg):
    """An exercise that checks the reader's program."""
    i = arg.strip(); x = S["exercises"][i]
    read = lambda v: (CODE / v[1:]).read_text(encoding="utf-8-sig").replace("\r", "") if v.startswith("@") else v
    files = lambda c: {k: read(v).rstrip() + "\n" for k, v in (c if isinstance(c, dict) else {"Program.cs": c}).items()}
    data = {"start": files(x["start"]), "hints": [inline(h) for h in x["hints"]], **({"model": files(x["model"])} if "model" in x else {"solution": x["solution"]}), "tests": [{**t, "hint": inline(t["hint"])} for t in x["tests"]]}
    return (f'<section class="exercise" id="{i}" data-id="{i}"><h4>{esc(x["title"])}</h4><p>{inline(x["task"])}</p><noscript>This part needs JavaScript.</noscript>'
            f'<script type="application/json">{json.dumps(data, ensure_ascii=False).replace("<", chr(92) + "u003c")}</script></section>')


def inline(t):
    t = esc(t, False); t = re.sub(r"(`+)(.+?)\1", lambda m: f"<code>{m[2].strip()}</code>", t); return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)


def contents(up):
    """All 30 chapters. A chapter without lessons is named, but it has no link yet."""
    out = []
    for p, a, b in PARTS:
        lis = "".join(f'<li><a data-ch="{k}" href="{up}chapters/ch{k:02d}/">{esc(S["book"][k]["title"])}</a></li>' if S["book"][k]["lessons"] else f'<li class="soon">{esc(S["book"][k]["title"])}</li>' for k in range(a, b + 1))
        out.append(f'<section><h3>{esc(p)}</h3><ol start="{a}">{lis}</ol></section>')
    return '<div class="contents">' + "".join(out) + "</div>"


def glossary():
    rows = [f'<div id="{w["id"]}"><dt>{esc(w["name"])}</dt><dd>{inline(w["meaning"])} <a href="../chapters/ch{w["chapter"]:02d}/">Chapter {w["chapter"]}</a></dd></div>' for w in sorted(S["words"], key=lambda w: re.sub(r"\W", "", w["name"].lower()))]
    return '<dl class="gloss">' + "".join(rows) + "</dl>"


def learning_graph():
    """The ideas of the book from data/learning-graph.txt, in the format of Dan McCreary's learning graphs."""
    groups, nodes, group = {}, {}, ""
    for l in (ROOT / "data/learning-graph.txt").read_text(encoding="utf-8").split("\n"):
        if not l.strip() or l.startswith("#"): continue
        if l.startswith("@"): group, name = [x.strip() for x in l[1:].split("|")]; groups[group] = name; continue
        key, label, place, needs = [x.strip() for x in l.split("|")]; ch, le = map(int, place.split("/"))
        if key in nodes or le > len(S["book"][ch]["lessons"]): raise ValueError(f"learning-graph.txt: look at the idea {key}")
        for x in needs.split():
            if x not in nodes: raise ValueError(f"learning-graph.txt: {key} needs {x}, but {x} is not in a line above it")
        nodes[key] = {"id": len(nodes) + 1, "key": key, "label": label, "group": group, "chapter": ch, "lesson": le, "needs": needs.split(), "cis": 1}
    # The Concept Impact Score (Dan McCreary): 1, plus the scores of all ideas that need this one directly.
    for v in reversed(nodes.values()):
        for x in v["needs"]: nodes[x]["cis"] += v["cis"]
    return groups, nodes


COLORS = ["SteelBlue", "Teal", "DimGray", "MediumPurple", "DarkOrchid", "Indigo", "Coral", "HotPink", "Gold", "DodgerBlue", "LimeGreen", "DarkGoldenrod", "OliveDrab", "Crimson", "Tomato"]


def graph_files(site):
    groups, nodes = learning_graph(); d = site / "learning-graph"; d.mkdir(parents=True, exist_ok=True); num = lambda k: nodes[k]["id"]
    (d / "learning-graph.json").write_text(json.dumps({
        "metadata": {"title": "Professional Software Engineering", "description": "The ideas of a free interactive book, and what to learn before each one.", "creator": "Guysnove", "version": "1.0", "format": "Learning Graph JSON v1.0",
                     "schema": "https://raw.githubusercontent.com/dmccreary/learning-graphs/refs/heads/main/src/schema/learning-graph-schema.json", "license": "CC BY-NC-SA 4.0 DEED"},
        "groups": {g: {"classifierName": n, "color": COLORS[i]} for i, (g, n) in enumerate(groups.items())},
        "nodes": [{k: v[k] for k in ("id", "label", "group", "cis", "chapter", "lesson")} for v in nodes.values()],
        "edges": [{"from": v["id"], "to": num(x)} for v in nodes.values() for x in v["needs"]]}, ensure_ascii=False, indent=1), encoding="utf-8")
    rows = [f'{v["id"]},"{v["label"]}",{"|".join(str(num(x)) for x in v["needs"])},{v["group"]}' for v in nodes.values()]
    (d / "learning-graph.csv").write_text("ConceptID,ConceptLabel,Dependencies,TaxonomyID\n" + "\n".join(rows) + "\n", encoding="utf-8")


def graph(up):
    """All ideas, one column for each chapter. graph.js adds the search, the lines and the steps."""
    groups, nodes = learning_graph(); color = dict(zip(groups, COLORS)); out = []; few = sum(bool(b["lessons"]) for b in S["book"].values()) < 5; column = "lesson" if few else "chapter"
    for ch, b in sorted(S["book"].items()):
        if not b["lessons"]: continue
        item = lambda v: (f'<li><a href="{up}chapters/ch{ch:02d}/{b["lessons"][v["lesson"] - 1][0][:-3]}/" data-id="{v["id"]}" data-group="{v["group"]}" data-lesson="{v["lesson"]}" data-needs="{" ".join(str(nodes[x]["id"]) for x in v["needs"])}" data-cis="{v["cis"]}"><i style="background:{color[v["group"]]}"></i>{esc(v["label"])}</a></li>')
        mine = sorted((v for v in nodes.values() if v["chapter"] == ch), key=lambda v: (v["lesson"], v["id"]))
        if few:   # while the book is small, each lesson gets a column of its own
            for k, (f, t, m) in enumerate(b["lessons"], 1): out.append(f'<section{f" id=ch-{ch}" if k == 1 else ""} data-ch="{ch}"><h3><b>{ch}.{k}</b> {esc(t)}</h3><ul>{"".join(item(v) for v in mine if v["lesson"] == k)}</ul></section>')
        else: out.append(f'<section id="ch-{ch}" data-ch="{ch}"><h3><b>{ch}</b> {esc(b["title"])}</h3><ul>{"".join(item(v) for v in mine)}</ul></section>')
    legend = "".join(f'<li><label><input type="checkbox" checked value="{g}"><i style="background:{color[g]}"></i>{esc(n)} <span>({sum(v["group"] == g for v in nodes.values())})</span></label></li>' for g, n in groups.items())
    return f'<div id="graph" data-count="{len(nodes)}"><div class="pick"></div><div class="idea" aria-live="polite"></div><h2 id="all">All {len(nodes)} ideas</h2><p>Each column is a {column}. Select an idea to see what it needs, and what needs it.</p><details class="legend"><summary>Colors: choose the subjects to show</summary><ul>{legend}</ul></details><div class="map" tabindex="0" role="region" aria-label="All ideas, one column for each {column}"><div class="cols">{"".join(out)}</div></div></div>'


def read_book():
    """The chapters from data/book.yml, and the lessons from the files themselves. The minutes come from the number of words."""
    book = {}
    for n, title in load("book.yml").items():
        ls = []
        for f in sorted((ROOT / f"docs/chapters/ch{n:02d}").glob("[0-9]*-*.md"), key=lambda f: int(f.name.split("-")[0])):
            t = f.read_text(encoding="utf-8"); words = len(re.findall(r"\w+", t.split("---", 2)[2])); more = 3 * len(re.findall(r"^\{\{(?:sim|exercise|tell) ", t, re.M))
            ls.append((f.name, re.search(r"^# (.+)$", t, re.M)[1], round(words / 170 + more)))
        book[n] = {"title": title, "lessons": ls}
    return book


def on_config(config):
    """The menu is made from the lesson files, so it can never point to a page that does not exist."""
    book = S["book"] = read_book(); parts = []
    for p, a, b in PARTS:
        chs = [{f"{k}. {book[k]['title']}": [f"chapters/ch{k:02d}/index.md"] + [{t: f"chapters/ch{k:02d}/{f}"} for f, t, m in book[k]["lessons"]] + [{"Practice": f"chapters/ch{k:02d}/practice.md"}, {"Quiz and summary": f"chapters/ch{k:02d}/quiz.md"}]} for k in range(a, b + 1) if book[k]["lessons"]]
        if chs: parts.append({p: chs})
    for x in config["nav"]:
        if "The book" in x: x["The book"] = parts
    return config


def on_pre_build(config):
    S.update(book=read_book(), runs=load("programs.yml"), outputs=json.loads((ROOT / "data/outputs.json").read_text(encoding="utf-8")), videos=load("videos.yml") or {}, tell=load("tell.yml"),
             quizzes=load("quizzes.yml"), words=load("glossary.yml"), exercises=load("exercises.yml"), questions=load("questions.yml"), used=set())
    J = lambda x: json.dumps(x, ensure_ascii=False)
    js = ("/* Made automatically by hooks.py. */\nwindow.CHAPTERS=" + J({n: b["title"] for n, b in S["book"].items()}) + ";\nwindow.LESSONS=" + J({n: [[f[:-3], t] for f, t, m in b["lessons"]] for n, b in S["book"].items()})
          + ";\nwindow.QTEXT=" + J({f"{n}-{k}": q["question"] for n, qs in S["quizzes"].items() for k, q in enumerate(qs, 1)}) + ";\nwindow.WORDS=" + J({w["id"]: [w["name"], w["meaning"], w["chapter"]] for w in S["words"]}) + ";\n")
    out = ROOT / "docs/assets/js/data.js"
    if not out.exists() or out.read_text(encoding="utf-8") != js: out.write_text(js, encoding="utf-8")


MARK = re.compile(r"^\{\{(code|output|fig|lessons|quiz|ask|exercise|sim|tell|contents|glossary|graph)(?: (.*?))?\}\}$", re.M)


def tidy(md, n):
    """Link "C# book, chapter N" to the first book and every "Chapter N" to an earlier chapter, and keep the # of a heading that ends in C#."""
    out, code_ = [], False
    def link(m):
        if m[1]: return m[1]
        if m[2]: return f"[C# book, chapter {m[2]}]({FIRST_BOOK}chapters/ch{int(m[2]):02d}/)"
        return f"[Chapter {m[3]}](../ch{int(m[3]):02d}/index.md){{ .back }}" if 0 < int(m[3]) < n and S["book"][int(m[3])]["lessons"] else m[0]
    for l in md.split("\n"):
        if re.match(r"\s*(```|~~~)", l): code_ = not code_
        elif not code_:
            if re.match(r"#{1,6} ", l): l = re.sub(r"C#(?=\s*(\{:.*\})?$)", "C&#35;", l)
            elif n and not l.startswith(("{{", "<", ":::")): l = re.sub(r"(`[^`]*`|\[[^\]]*\]\([^)]*\))|\bC# book, chapter (\d+)|\bChapter (\d+)(?!\d)", link, l)
        out.append(l)
    return "\n".join(out)


def blocks(md):
    """::: rule Title ... ::: becomes a box. The words before the title come from BLOCKS."""
    out = []
    for l in md.split("\n"):
        m = re.match(r"::: (\w+)(?: (.+))?$", l)
        if m:
            head = f"{BLOCKS[m[1]]}: {m[2]}" if m[2] and m[1] in ("rule", "example") else m[2] or BLOCKS[m[1]]
            out += [f'<div class="block {m[1]}" markdown="1">', "", f'<p class="bh" markdown="span">{head}</p>', ""]
        elif l.strip() == ":::": out += ["", "</div>", ""]
        else: out.append(l)
    return "\n".join(out)


def on_page_markdown(md, page, config, files):
    page.slots = []
    up = "../" * page.url.count("/")
    n = page.meta.get("chapter")

    def one(m):
        kind, arg = m[1], m[2] or ""
        h = {"code": lambda: code(arg), "output": lambda: output(arg), "fig": lambda: fig(arg), "lessons": lambda: lessons(n, up), "quiz": lambda: quiz(n), "ask": lambda: ask(arg), "exercise": lambda: exercise(arg), "tell": lambda: tell(arg),
             "sim": lambda: f'<section class="sim" data-sim="{arg}"><noscript>This part needs JavaScript.</noscript></section>', "contents": lambda: contents(up), "glossary": glossary, "graph": lambda: graph(up)}[kind]()
        page.slots.append(h)
        return f'\n<div class="slot-{len(page.slots) - 1}"></div>\n'
    md = blocks(tidy(md, n)); box = needs(page.meta, up)
    if box: md = "{{needs}}\n".join(re.split(r"(?=^## )", md, maxsplit=1, flags=re.M))   # after the motivation, before the first heading
    md = MARK.sub(one, md)
    if box: page.slots.append(box); md = md.replace("{{needs}}", f'\n<div class="slot-{len(page.slots) - 1}"></div>\n', 1)
    return md


def on_page_content(out, page, config, files):
    out = re.sub(r'<div class="slot-(\d+)"></div>', lambda m: page.slots[int(m[1])], out)
    n, k = page.meta.get("chapter"), page.meta.get("lesson")
    if n and k: out = f'<p class="where"><a href="../">Chapter {n}: {esc(S["book"][n]["title"])}</a>, lesson {k} of {len(S["book"][n]["lessons"])}</p>' + out
    v = video(n) if n else ""
    return f'<div class="page" data-chapter="{n or ""}" data-lesson="{"" if k is None else k}" data-video="{esc(v, True)}">{out}</div>'


def on_post_build(config):
    """Write the programs that the labs load."""
    site = Path(config["site_dir"]); graph_files(site)
    for r in set(S["runs"]) | {x["solution"] for x in S["exercises"].values() if "solution" in x}:
        d = CODE / r; fs = sorted((f for f in d.rglob("*") if f.suffix in (".cs", ".csv", ".txt", ".json") and not {"bin", "obj"} & set(f.relative_to(d).parts)), key=lambda f: (f.name != "Program.cs", f.suffix != ".cs", str(f)))
        out = site / "run" / f"{r}.json"; out.parent.mkdir(parents=True, exist_ok=True)
        files = {f.relative_to(d).as_posix(): f.read_text(encoding="utf-8-sig").replace("\r", "") for f in fs}
        out.write_text(json.dumps({"files": files, **((S["runs"].get(r)) or {})}, ensure_ascii=False), encoding="utf-8")
