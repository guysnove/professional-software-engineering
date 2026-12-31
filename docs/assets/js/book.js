/* Page behaviour: line numbers in the text, word pop-ups, quizzes, progress, review and the home page. */
(function () {
  const D = document, $ = (q, r) => (r || D).querySelector(q), $$ = (q, r) => [...(r || D).querySelectorAll(q)], { base, el, btn, csLab } = LAB;
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem("sebook:" + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem("sebook:" + k, JSON.stringify(v)); } catch (e) { } } };
  const page = $(".page"), n = page ? +page.dataset.chapter : 0, lesson = page && page.dataset.lesson !== "" ? +page.dataset.lesson : null, pad = x => String(x).padStart(2, "0"), chUrl = c => `${base}chapters/ch${pad(c)}/`;

  /* "Line 7" in the text points at line 7 of the code above it. */
  function linesInText() {
    let figs = []; const walk = e => { for (const c of [...e.children]) { if (c.matches("figure.code")) figs = [c, ...figs].slice(0, 4); else if (c.matches("h2")) figs = []; else if (c.matches("details,div")) walk(c); else if (c.matches("p,ul,ol") && figs.length) mark(c, figs.slice()); } };
    const re = /\b[Ll]ines? (\d+)(?:(?:, and |, | and | to | through | or )\d+)*/g;
    function mark(p, fs) { const w = D.createTreeWalker(p, NodeFilter.SHOW_TEXT), T = []; while (w.nextNode()) if (re.test(w.currentNode.data)) T.push(w.currentNode); re.lastIndex = 0; T.forEach(t => { const s = t.data, f = D.createDocumentFragment(); let i = 0; for (const m of s.matchAll(re)) { const nums = m[0].match(/\d+/g).map(Number), span = / (to|through) /.test(m[0]) && nums.length === 2, all = span ? Array.from({ length: nums[1] - nums[0] + 1 }, (_, k) => nums[0] + k) : nums; const fig = fs.find(g => all.every(x => $(`.l[data-n="${x}"]`, g))); f.append(s.slice(i, m.index)); i = m.index + m[0].length; if (!fig) { f.append(m[0]); continue; } const b = el("button", "ln", m[0]); b.type = "button"; b.setAttribute("aria-label", m[0] + ": show it in the code"); const on = v => $$(".l", fig).forEach(l => l.classList.toggle("on", v && all.includes(+l.dataset.n))); b.onmouseenter = () => on(true); b.onmouseleave = () => { if (!b.dataset.keep) on(false); }; b.onclick = () => { $$(".l.on").forEach(l => l.classList.remove("on")); $$(".ln[data-keep]").forEach(x => delete x.dataset.keep); b.dataset.keep = 1; on(true); const l = $(".l.on", fig), pre = $("pre", fig); pre.scrollTop = l.offsetTop - pre.offsetTop - pre.clientHeight / 3; const r = l.getBoundingClientRect(); if (r.top < 120 || r.bottom > innerHeight - 40) l.scrollIntoView({ block: "center" }); }; f.append(b); } f.append(s.slice(i)); t.replaceWith(f); }); }
    if (page) walk(page);
  }
  let pop, from; const shut = () => { if (pop) { pop.remove(); pop = 0; from.setAttribute("aria-expanded", "false"); } };
  function words() {
    if (!n || lesson === null) return; const ids = Object.keys(WORDS).filter(k => WORDS[k][2] <= n && n - WORDS[k][2] < 9).sort((a, b) => WORDS[b][0].length - WORDS[a][0].length), P = $$(".page>p,.page details>p"); let count = 0;
    for (const id of ids) { if (count >= 14) break; const w = WORDS[id][0], re = new RegExp("(^|[^\\w.#“-])(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (/[a-z]$/.test(w) ? "s?" : "") + ")(?![\\w#-])", /^[a-z ]+$/.test(w) ? "i" : ""); if (["action", "string", "list", "form", "index", "table", "event", "object", "class", "view", "grid", "layout", "int", "comment", "double", "record", "claim", "GET", "POST", "element", "attribute", "null", "bool", "server", "client", "loop"].includes(w) && WORDS[id][2] !== n) continue;
      for (const p of P) { const t = [...p.childNodes].find(c => c.nodeType === 3 && re.test(c.data)); if (!t) continue; const m = t.data.match(re), i = m.index + m[1].length, b = el("button", "term", m[2]); b.type = "button"; b.dataset.id = id; b.setAttribute("aria-expanded", "false"); const rest = t.splitText(i); rest.data = rest.data.slice(m[2].length); t.after(b); count++; break; } }
    D.addEventListener("click", e => { const b = e.target.closest(".term"); if (!b) { if (!e.target.closest(".pop")) shut(); return; } const same = pop && from === b; shut(); if (same) return; from = b; const w = WORDS[b.dataset.id]; pop = el("div", "pop"); pop.setAttribute("role", "status"); pop.append(el("strong", "", w[0]), w[1].replace(/`/g, "") + " "); const a = el("a", "", "Chapter " + w[2]); a.href = chUrl(w[2]); pop.append(a); D.body.append(pop); b.setAttribute("aria-expanded", "true"); const r = b.getBoundingClientRect(); pop.style.top = r.bottom + scrollY + 6 + "px"; pop.style.left = Math.max(12, Math.min(r.left, D.documentElement.clientWidth - pop.offsetWidth - 12)) + "px"; }); D.addEventListener("keydown", e => { if (e.key === "Escape") shut(); }); addEventListener("resize", shut);
  }
  function zoom() { const F = $$(".pic img"); if (!F.length) return; const d = el("dialog", "zoom"), w = el("div"); d.append(btn("Close", () => d.close(), "btn"), w); d.addEventListener("click", e => { if (e.target === d) d.close(); }); D.body.append(d); F.forEach(i => { const b = el("button"); b.type = "button"; b.setAttribute("aria-label", "Enlarge the picture: " + i.alt.slice(0, 80)); i.replaceWith(b); b.append(i); b.onclick = () => { const c = i.cloneNode(); c.loading = "eager"; w.replaceChildren(c); d.showModal(); }; }); }
  function quiz() {
    $$(".quiz .ask").forEach(f => { const why = $(".why", f); $$("input", f).forEach(x => x.addEventListener("change", () => { const ok = x.hasAttribute("data-right"); $$("label", f).forEach(l => l.classList.remove("yes", "no")); x.parentNode.classList.add(ok ? "yes" : "no"); why.hidden = false; why.replaceChildren(el("strong", "", ok ? "Correct. " : "Not this one. ")); if (ok) { const t = el("span"); t.innerHTML = why.dataset.why; why.append(t); } else why.append("Look at it again, then try another answer."); })); });
    $$(".quiz fieldset:not(.ask)").forEach(f => { const id = f.dataset.q, why = $(".why", f), save = v => { const s = store.get("quiz", {}); s[id] = v; store.set("quiz", s); };
      const link = () => { const a = el("a", "", f.dataset.title); a.href = f.dataset.read.startsWith("http") ? f.dataset.read : "../" + f.dataset.read; return a; };
      $$("input", f).forEach(x => x.addEventListener("change", () => { const ok = x.hasAttribute("data-right"); $$("label", f).forEach(l => l.classList.remove("yes", "no")); x.parentNode.classList.add(ok ? "yes" : "no"); const s = store.get("quiz", {}); if (!ok) save("miss"); else if (!f.dataset.tried || s[id] !== "miss") save("ok"); f.dataset.tried = 1; why.hidden = false; why.replaceChildren(el("strong", "", ok ? "Correct. " : "Not this one. ")); if (ok) { const t = el("span"); t.innerHTML = why.dataset.why; why.append(t); } else { why.append("Read “", link(), "” again, then try another answer."); } }));
      $$("[data-know]", f).forEach(b => b.onclick = () => { save(b.dataset.know); $$("[data-know]", f).forEach(x => x.setAttribute("aria-pressed", x === b)); $(".again", f)?.remove(); if (b.dataset.know === "miss") { const p = el("p", "again", "Read “"); p.append(link(), "” again."); f.append(p); } });
    });
  }
  /* Exercises that check the reader's own program. */
  function exercises() {
    const plain = t => t.replace(/[\u0001\u0002\u0003\u0004]/g, ""), hasWord = (t, w) => new RegExp("(^|[^\\p{L}\\p{N}])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+") + "(?![\\p{L}\\p{N}])", "iu").test(t), near = (ns, x) => ns.some(v => Math.abs(v - x) < 1e-6), rows_ = t => t.split("\n").map(l => l.trim()).filter(Boolean);
    const numbers = t => (t.match(/(?<![\p{L}\d.,])-?(?:\d{1,3}(?:,\d{3})+(?!\d)|\d+)(?:\.\d+)?/gu) || []).map(x => Number(x.replace(/,/g, "")));
    const run = (ns, s) => ns.some((_, i) => s.every((x, k) => Math.abs((ns[i + k] ?? NaN) - x) < 1e-6)), MARK = "===check===", SAY = `\nConsole.WriteLine("\\n${MARK}");\n`;
  /* The lines of a test must stand before the first class of the program: C# wants it so. They get no line of their own, so the line numbers of mistakes stay right. */
  const withTest = (code, test) => { const m = /^(?:(?:public|internal|sealed|abstract|static|partial|readonly|file)\s+)*(?:class|record|interface|enum|struct)\b/m.exec(code); return m ? code.slice(0, m.index) + test.replace(/\n/g, " ") + " " + code.slice(m.index) : code + test + "\n"; };
    $$(".exercise").forEach(box => {
      const d = JSON.parse($("script", box).textContent), id = box.dataset.id, files = { ...d.start }, names = Object.keys(files), title = $("h4", box), badge = el("span", "solved", "solved"), byCall = d.tests.some(t => t.add || t.main); let shown = 0, busy = false;
      const keep = v => { const s = store.get("work", {}); if (v) s[id] = names.length > 1 ? { ...files } : files[names[0]]; else delete s[id]; store.set("work", s); res.replaceChildren(); };
      const opts = { runText: "Run it", resetText: "Start again", onText: () => keep(true), onReset: () => keep(false) }, L = csLab(files, names[0], opts);
      const saved = store.get("work", {})[id]; if (saved) { Object.assign(files, typeof saved === "string" ? { [names[0]]: saved } : saved); L.ed.show(names[0]); }
      const mark = () => { if (store.get("solved", {})[id]) title.append(" ", badge); }; mark();
      const model = async () => { const all = d.model || (await (await fetch(`${base}run/${d.solution}.json`)).json()).files; return (d.model ? Object.keys(all) : ["Program.cs"]).map(f => { const fig = el("figure", "code model"), pre = el("pre"), c = el("code"); c.innerHTML = LAB.paint(all[f].trimEnd(), f.split(".").pop()).split("\n").map((l, i) => `<span class="l" data-n="${i + 1}">${l}\n</span>`).join(""); pre.tabIndex = 0; pre.append(c); if (names.length > 1) { const h = el("figcaption"); h.append(el("span", "path", f)); fig.append(h); } fig.append(pre); return fig; }); };
      const res = el("div", "result"), hints = el("div", "hints"), check = btn("Check my answer", go, "main"), hint = btn("Give me a hint", () => { const p = el("p"); p.innerHTML = `<strong>Hint ${shown + 1}.</strong> ` + d.hints[shown++]; hints.append(p); if (shown >= d.hints.length) hint.disabled = true; }, "alt"), answer = btn("Show one answer", async () => { if ($(".model", box)) { $$(".model", box).forEach(x => x.remove()); answer.textContent = "Show one answer"; return; } answer.disabled = true; try { box.append(...await model()); answer.textContent = "Hide the answer"; } finally { answer.disabled = false; } }, "alt");
      L.bar.prepend(check); $$("button", L.bar).forEach(b => { if (b.textContent === "Run it") b.classList.add("alt"); }); const more = el("div", "bar"); more.append(hint, answer); L.bar.after(res); res.setAttribute("aria-live", "polite"); L.lab.append(more, hints); box.append(L.lab);
      const label = t => t.label || t.type.join(", ");
      function broken(errs) {
        LAB.locate(files, errs); const f = errs[0].file; if (f && names.includes(f) && f !== L.ed.cur) L.ed.show(f); L.ed.mark({ err: errs.filter(p => !p.file || p.file === L.ed.cur).map(p => p.line) }); const b = el("div", "probs");
        errs.slice(0, 3).forEach(p => { const x = el("p"); x.append(el("strong", "", `${p.file ? p.file + ", line" : "Line"} ${p.line}, ${p.id}: `), p.message); if (LAB.HELP[p.id]) x.append(el("br"), LAB.HELP[p.id]); b.append(x); }); res.replaceChildren(el("p", "", "The program did not run yet, because the compiler found a mistake. Fix the first one, then check again."), b);
      }
      function judge(t, r) {
        const all = r.text, crash = all.includes("\u0003"), typed = t.type && t.type.length, cut = t.add || t.main ? all.lastIndexOf(MARK) : typed ? all.lastIndexOf("\u0002") : 0, out = plain(t.whole ? all.replace(/\u0001[^\u0002]*\u0002/g, "\n") : cut < 0 ? "" : all.slice(t.add || t.main ? cut + MARK.length : typed ? cut + 1 : 0)).trim(), ns = numbers(out), ls = rows_(out); let note = "", early = false;
        const code = names.filter(f => f !== "AspNetCore.cs").map(f => files[f]).join("\n").replace(/^\s*\/\/.*$/gm, ""), is = (rx, s) => new RegExp(rx, "iu").test(s);
        if (typed && cut < 0) note = "Your program did not read the answer. Use Console.ReadLine()."; else if (crash && byCall && cut < 0) { note = "Your own lines crashed before the test could start. Choose “Run it” to see the message."; early = true; } else if (crash) note = "Your program crashed."; else if (r.needsInput) note = byCall ? "The test cannot type an answer, so please remove Console.ReadLine()." : typed ? "Your program asks for more answers than the exercise describes." : "This program should not ask for anything."; else if (!out && !t.code) note = typed ? "Your program printed nothing after the answer." : byCall ? "There was no answer." : "Your program printed nothing.";
        const ok = !note && (t.has || []).every(w => hasWord(out, w)) && !(t.not || []).some(w => hasWord(out, w)) && (t.num || []).every(x => near(ns, x)) && !(t.nonum || []).some(x => near(ns, x)) && (!t.seq || run(ns, t.seq)) && (!t.lines || t.lines.join("\n") === ls.join("\n")) && !(ls.length < (t.minlines || 0)) && !(ls.length > (t.maxlines || 1e9)) && (!t.rx || is(t.rx, out)) && (!t.rxall || is(t.rxall, plain(all))) && (!t.code || is(t.code, code));
        return { t, ok, out, note, early };
      }
      function report(rows) {
        const good = rows.filter(r => r.ok).length, all = d.tests.length, done = good === all, head = el("p", "score " + (done ? "ok" : "bad"), done ? (all > 1 ? `All ${all} tests pass. Well done!` : "It works. Well done!") : good ? `${good} of ${all} tests pass. You are getting there.` : all > 1 ? "No test passes yet. Look at the first one." : "Not right yet.");
        const wrap = el("div", "tbl"), tb = el("table"), h = el("tr"); [d.tests.some(t => t.type) ? "You type" : "Test", "A correct program", byCall ? "Yours gives" : "Yours printed", "Result"].forEach(x => h.append(el("th", "", x))); tb.append(h);
        rows.forEach(r => { const tr = el("tr", r.ok ? "ok" : "bad"); tr.append(el("td", "", label(r.t)), el("td", "", r.t.say), el("td", "", r.out ? (r.out.length > 160 ? r.out.slice(0, 160) + "…" : r.out) : "(nothing)"), el("td", "", r.ok ? "✓ Right" : "✗ Not yet")); tb.append(tr); }); wrap.tabIndex = 0; wrap.append(tb); res.replaceChildren(head, wrap);
        const first = rows.find(r => !r.ok); if (first) { const p = el("p", "tip"), s = el("span"); if (!first.early) s.innerHTML = first.t.hint; p.append(el("strong", "", `About “${label(first.t)}”: `), first.note ? first.note + " " : "", s); res.append(p); }
        if (done) { const s = store.get("solved", {}); s[id] = 1; store.set("solved", s); mark(); }
      }
      async function go() {
        if (busy) return; busy = true; check.disabled = true; L.probs.replaceChildren(); L.stepBox.hidden = true; L.ed.mark({}); L.con.replaceChildren(el("span", "hint", "Choose “Run it” to try the program yourself.")); res.replaceChildren(el("p", "small", "Checking. The first time, this downloads the C# compiler (about 10 MB)."));
        const rows = [], mine = files["Program.cs"], free = () => { check.disabled = false; busy = false; }; let stop = null;
        try {
          if (byCall) { const r = await runCSharp(d.tests[0].main ? { ...files, "Program.cs": "Console.WriteLine();\n" } : files, "", false, 1), errs = r.problems.filter(p => p.error); if (errs.length) { broken(errs); free(); return; } }
          for (const t of d.tests) {
            const r = await runCSharp({ ...files, "Program.cs": t.main ? t.main.replace("§", SAY) : t.add ? withTest(mine, SAY + t.add) : mine }, (t.type || []).map(x => x + "\n").join(""), false, 1), errs = r.problems.filter(p => p.error);
            if (errs.length && !byCall) { broken(errs); free(); return; }
            rows.push(errs.length ? { t, ok: false, out: "", note: `The test could not use your code. The compiler says: ${errs[0].message.replace(/\.?$/, ".")} Check the names and the parameters.` } : judge(t, r));
          }
        } catch (e) { if (/10 seconds/.test(e.message)) { if (rows.length < d.tests.length) rows.push({ t: d.tests[rows.length], ok: false, out: "", note: e.message }); } else stop = e.message; }
        free(); if (stop) { res.replaceChildren(el("p", "", stop)); return; }
        report(rows);
      }
    });
  }
  /* Explain it yourself: first your own words, then the points of the book. */
  function tells() {
    $$(".tell").forEach((t, i) => { const box = $("textarea", t), pts = $(".pts", t), res = $(".res", t), key = `${location.pathname}#${i}`, ticks = $$("input", pts); box.value = store.get("tell", {})[key] || ""; box.oninput = () => { const s = store.get("tell", {}); s[key] = box.value; store.set("tell", s); };
      $(".cmp", t).onclick = () => { if (!box.value.trim()) { res.textContent = "Write your own answer first. A few words are enough."; box.focus(); return; } pts.hidden = false; res.textContent = ""; };
      ticks.forEach(c => c.onchange = () => { const n = ticks.filter(x => x.checked).length; res.textContent = n === ticks.length ? "Your explanation has every point." : `${n} of ${ticks.length} points. Add the missing ones to your text in your own words.`; }); });
  }
  function progress() {
    if (!n) return; const done = () => store.get("done", {}); store.set("last", location.href);
    if (lesson) { const f = el("div", "finish"), l = el("label"), c = el("input"), k = `${n}-${lesson}`; c.type = "checkbox"; c.checked = !!done()[k]; c.onchange = () => { const d = done(); c.checked ? d[k] = 1 : delete d[k]; store.set("done", d); }; l.append(c, "I finished this lesson"); f.append(l); page.append(f); }
    $$("ol.lessons li").forEach((li, i) => { if (done()[`${n}-${i + 1}`]) li.classList.add("done"); });
    const v = page.dataset.video; if (v) $$("h2[data-t]").forEach(h => { const u = new URL(v), t = +h.dataset.t; u.searchParams.set("t", t + "s"); const p = el("p", "small"), a = el("a", "", "Watch this part of the video"); a.href = u.href; p.append(a); h.after(p); });
  }
  function home() {
    const box = $("#home-page"); if (!box) return;
    const last = store.get("last"), a = $("#start"); if (last && last.startsWith(base)) { a.href = last; a.textContent = "Continue where you stopped"; }
    const d = store.get("done", {}); $$("[data-ch]").forEach(x => { const c = x.dataset.ch, all = LESSONS[c].length, k = LESSONS[c].filter((_, i) => d[`${c}-${i + 1}`]).length; if (k) x.after(el("span", "p", k === all ? "finished" : `${k} of ${all} lessons`)); });
  }
  function review() {
    const box = $("#review-view"); if (!box) return; const s = store.get("quiz", {}), miss = Object.keys(s).filter(k => s[k] === "miss" && QTEXT[k]), ok = Object.keys(s).filter(k => s[k] === "ok").length; box.replaceChildren();
    if (!miss.length) { box.append(el("p", "", ok ? `Nothing to repeat. You have answered ${ok} question${ok === 1 ? "" : "s"} well so far.` : "You have not answered any quiz questions yet. Every chapter has a quiz at the end.")); const a = el("a", "btn", "Go to the chapters"); a.href = base + "#chapters"; box.append(a); return; }
    box.append(el("p", "", `You answered ${ok} question${ok === 1 ? "" : "s"} well. ${miss.length === 1 ? "One question is" : miss.length + " questions are"} worth another look.`)); const by = {}; miss.sort((a, b) => parseInt(a) - parseInt(b) || a.split("-")[1] - b.split("-")[1]).forEach(k => (by[k.split("-")[0]] = by[k.split("-")[0]] || []).push(k));
    for (const c in by) { box.append(el("h2", "", `${c}. ${CHAPTERS[c]}`)); const u = el("ul"); by[c].forEach(k => { const li = el("li", "", QTEXT[k].replace(/[`*]/g, "")); li.append(" ", btn("I know it now", () => { const q = store.get("quiz", {}); q[k] = "ok"; store.set("quiz", q); review(); }, "mini")); u.append(li); }); const a = el("a", "", "Try this quiz again"); a.href = chUrl(c) + "quiz/"; const p = el("p"); p.append(a); box.append(u, p); }
  }
  function sims() { $$(".sim[data-sim]").forEach(b => { const s = SIMS[b.dataset.sim]; if (!s) return; const body = el("div"); b.id = "try-" + b.dataset.sim; b.replaceChildren(el("h3", "", "Try it: " + s.title), el("p", "", s.intro), body); s.run(body); if (s.tip) b.append(el("p", "small", s.tip)); }); const l = $("#sim-list"); if (l) { l.replaceChildren(); const u = el("ul"); Object.entries(SIMS).sort((a, b) => a[1].at[0] - b[1].at[0]).forEach(([k, s]) => { const li = el("li"), a = el("a", "", s.title), [c, i] = s.at; a.href = `${chUrl(c)}${LESSONS[c][i - 1][0]}/#try-${k}`; li.append(a, ` (chapter ${c}). ${s.intro}`); u.append(li); }); l.append(u); } }
  function misc() {
    const g = $("#gsearch"); if (g) g.addEventListener("input", () => { const q = g.value.trim().toLowerCase(); let k = 0; $$(".gloss>div").forEach(d => { const hit = d.textContent.toLowerCase().includes(q); d.hidden = !hit; k += hit; }); $("#gnone").hidden = k > 0; });
  }
  function start() { linesInText(); words(); zoom(); quiz(); exercises(); tells(); progress(); home(); review(); sims(); misc(); if (/^#try-/.test(location.hash)) { const t = D.getElementById(location.hash.slice(1)); t && t.scrollIntoView(); } }
  D.readyState === "loading" ? D.addEventListener("DOMContentLoaded", start) : start();
})();
