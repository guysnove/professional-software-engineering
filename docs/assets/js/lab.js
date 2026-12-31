/* The lab: run C# and step through it. Everything runs in the reader's own browser. */
(function () {
  const D = document, base = new URL("../..", D.currentScript.src.split("?")[0].replace(/[^/]*$/, "")).href;
  const el = (t, c, h) => { const e = D.createElement(t); if (c) e.className = c; if (h != null) e.textContent = h; return e; };
  const btn = (text, fn, c) => { const b = el("button", c || "", text); b.type = "button"; b.onclick = fn; return b; };
  const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const KW = { cs: "abstract as async await base bool break byte case catch char class const continue decimal default do double else enum false finally float for foreach get if in init int interface internal is long namespace new not null object or and out override params private protected public readonly record ref required return sealed set static string struct switch this throw true try typeof using value var virtual void when where while with yield", js: "async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while", sql: "add all alter and as asc begin by case check column commit count create cross default delete desc distinct drop else end exists explain foreign from group having in index inner insert integer into is join key left like limit not null on or order pragma primary query plan references rollback select set strict sum table text then transaction unique update values view when where with" };
  function paint(s, lang) {
    if (lang === "html") return esc(s).replace(/(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?)([\w-]+)|("[^"\n]*")|([\w-]+)(?==)/g, (m, c, a, t, q, at) => c ? wrap("c", c) : t ? a + wrap("k", t) : q ? wrap("s", q) : at ? wrap("a", at) : m);
    if (lang === "css") return esc(s).replace(/(\/\*[\s\S]*?\*\/)|([\w-]+)(?=\s*:[^{}]*;)|(#[0-9a-fA-F]{3,8}\b|\b\d[\w.%]*)|("[^"\n]*")/g, (m, c, p, n, q) => wrap(c ? "c" : p ? "a" : n ? "n" : "s", m));
    const words = new Set((KW[lang] || "").split(" ")), com = lang === "sql" ? "--[^\\n]*" : "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/", str = lang === "sql" ? "'(?:[^']|'')*'" : lang === "cs" ? '\\$?@?\\$?"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])\'' : "\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'|`(?:\\\\.|[^`\\\\])*`";
    let out = "", i = 0; const re = new RegExp(`(${com})|(${str})|\\b(\\d[\\d_.]*[mMdDfFlL]?)\\b|([A-Za-z_]\\w*)`, "g");
    for (const m of s.matchAll(re)) { out += esc(s.slice(i, m.index)); i = m.index + m[0].length; const w = m[4]; out += m[1] ? wrap("c", esc(m[0])) : m[2] ? wrap("s", esc(m[0])) : m[3] ? wrap("n", m[0]) : words.has(lang === "sql" ? w.toLowerCase() : w) ? wrap("k", w) : s[i] === "(" ? wrap("f", w) : /^[A-Z]/.test(w) && lang === "cs" ? wrap("t", w) : w; }
    return out + esc(s.slice(i));
  }
  const wrap = (c, s) => s.split("\n").map(x => `<i class="${c}">${x}</i>`).join("\n");
  const langOf = f => /\.cs$/.test(f) ? "cs" : /\.html$/.test(f) ? "html" : /\.css$/.test(f) ? "css" : /\.m?js$/.test(f) ? "js" : /\.sql$/.test(f) ? "sql" : "";

  /* A small editor: coloured text behind a normal text box. */
  function editor(files, open, change) {
    const start = { ...files }, box = el("div"), tabs = el("div", "tabs"), ed = el("div", "ed"), pre = el("pre"), ta = el("textarea"); let cur = open || Object.keys(files)[0], marks = {};
    ta.spellcheck = false; ta.setAttribute("autocapitalize", "off"); ta.setAttribute("autocomplete", "off"); ta.wrap = "off"; pre.setAttribute("aria-hidden", "true"); ed.append(pre, ta); box.append(tabs, ed);
    const draw = () => { pre.innerHTML = paint(files[cur], langOf(cur)).split("\n").map((l, i) => `<span class="row${marks.now === i + 1 ? " now" : ""}${(marks.err || []).includes(i + 1) ? " err" : ""}" data-n="${i + 1}">${l || " "}</span>`).join(""); pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; };
    const show = f => { cur = f; ta.value = files[f]; ta.setAttribute("aria-label", `Code of ${f}. Press Escape, then Tab, to leave the editor.`); ed.style.setProperty("--h", Math.min(26, Math.max(7, files[f].split("\n").length * 1.17 + 1.9)) + "rem"); tabs.replaceChildren(...Object.keys(files).map(k => { const b = btn(k, () => { marks = {}; show(k); change && change("tab"); }); b.setAttribute("aria-pressed", k === cur); return b; })); tabs.hidden = Object.keys(files).length < 2; ta.scrollTop = 0; draw(); };
    let esc_ = false; ta.addEventListener("input", () => { files[cur] = ta.value; marks = {}; draw(); change && change("text"); }); ta.addEventListener("scroll", () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; });
    ta.addEventListener("keydown", e => { if (e.key === "Escape") { esc_ = true; return; } if (e.key === "Tab" && !esc_ && !e.shiftKey) { e.preventDefault(); D.execCommand("insertText", false, langOf(cur) === "cs" ? "    " : "  "); } else if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) { const l = ta.value.slice(0, ta.selectionStart).split("\n").pop(), ind = l.match(/^\s*/)[0] + (/\{\s*$/.test(l) ? (langOf(cur) === "cs" ? "    " : "  ") : ""); if (ind) { e.preventDefault(); D.execCommand("insertText", false, "\n" + ind); } } if (e.key !== "Shift") esc_ = false; });
    show(cur);
    return { box, ta, files, get cur() { return cur; }, show, reset() { Object.assign(files, start); marks = {}; show(cur); }, mark(m) { marks = m; draw(); const n = m.now || (m.err || [])[0]; if (n) { const h = parseFloat(getComputedStyle(pre).lineHeight); const y = (n - 1) * h; if (y < ta.scrollTop + h || y > ta.scrollTop + ta.clientHeight - 4 * h) ta.scrollTop = Math.max(0, y - ta.clientHeight / 2); pre.scrollTop = ta.scrollTop; } } };
  }

  /* The C# compiler lives in a separate worker, so a loop that never ends cannot freeze the page. */
  let W, ready, jobs = {}, id = 0;
  function start() { W = new Worker(base + "assets/cs/worker.js?v=4", { type: "module" }); ready = new Promise((ok, no) => { W.onerror = e => no(new Error("The C# compiler could not start. " + (e.message || ""))); W.onmessage = ({ data }) => { if (data.ready) ok(); else if (data.failed) no(new Error("The C# compiler could not start. Please check your connection and try again.")); else if (data.started) jobs[data.started] && jobs[data.started].go(); else if (jobs[data.id]) { jobs[data.id].ok(data); delete jobs[data.id]; } }; }); ready.catch(() => { W.terminate(); W = null; }); }
  /* The browser has no folder with files. So a file such as orders.csv is written just before the program starts. */
  const withData = files => { const data = Object.keys(files).filter(f => !/\.cs$/.test(f)); if (!data.length) return files; const out = {}; Object.keys(files).forEach(f => { if (/\.cs$/.test(f)) out[f] = files[f]; });
    out["BookFiles.cs"] = "static class BookFiles { [System.Runtime.CompilerServices.ModuleInitializer] public static void Write() { " + data.map(f => `System.IO.File.WriteAllText(${JSON.stringify(f)}, ${JSON.stringify(files[f])});`).join(" ") + " } }"; return out; };
  async function cs(all, input, trace, seed, culture) {
    const files = withData(all); if (!W) start(); await ready;
    return new Promise((ok, no) => { const k = ++id; let t; jobs[k] = { ok: d => { clearTimeout(t); ok(d); }, go: () => { t = setTimeout(() => { delete jobs[k]; W.terminate(); W = null; no(new Error("The program ran for more than 10 seconds, so it was stopped. It probably has a loop that never ends. Look at the condition of each loop: what makes it become false?")); }, 10000); } }; W.postMessage({ id: k, files: files["Program.cs"] == null ? files : { "Program.cs": files["Program.cs"], ...files }, input, trace, seed, culture }); });
  }
  window.runCSharp = cs;
  /* Which file does each compiler message belong to? Compile the other files without Program.cs: what is still wrong is in them. */
  // With one file only, its name says nothing new.
  const locate = (files, errs) => { if (Object.keys(files).length === 1) errs.forEach(p => { p.file = ""; }); return errs; };
  const HELP = { CS1002: "A statement needs a semicolon ( ; ) at the end. Look at the end of this line, or the line above it.", CS0103: "C# does not know this name. Check the spelling and the capital letters, and check that the variable was created before this line.", CS1003: "Something is missing here. Often it is the semicolon ( ; ) at the end of this line or the line above it.", CS1010: "A text in double quotes was opened but not closed on the same line.", CS1012: "Single quotes are for one character only. Use double quotes for text.", CS1026: "A closing bracket ) is missing.", CS1513: "A closing curly brace } is missing.", CS1514: "An opening curly brace { is missing.", CS0029: "The value has a different type from the variable it is going into.", CS0266: "The value has a different type. C# only does this conversion if you ask for it, for example with (int).", CS0117: "This type has nothing with that name. Check the spelling and the capital letters.", CS1061: "This object has nothing with that name. Check the spelling and the capital letters.", CS0165: "The variable is used before it has a value.", CS0128: "There is already a variable with this name here.", CS0246: "C# does not know this type. Check the spelling, or add the right using line.", CS8600: "This value may be null (nothing at all). It is only a warning, so the program still runs.", CS8602: "This may be null, and using it then would crash. It is only a warning.", CS0219: "This variable gets a value but is never used. It is only a warning.", CS7036: "The method or constructor needs a value that was not given.", CS0161: "Every path through the method must return a value." };
  function screen(con, text, hold) {
    con.replaceChildren(); const re = /\u0001([^\u0002]*)\u0002|\u0003([\s\S]*?)(?:\u0004|$)/g; let i = 0;
    for (const m of text.matchAll(re)) { con.append(text.slice(i, m.index)); i = m.index + m[0].length; con.append(m[1] != null ? el("span", "typed", m[1]) : el("span", "boom", m[2])); } con.append(text.slice(i));
    if (!text && !hold) con.append(el("span", "hint", "The program finished without printing anything."));
  }
  function csLab(files, open, o = {}) {
    const lab = el("div", "lab"); let answers = [], seed = 1, tick = 0, timer, culture = "";
    const ed = editor(files, open, w => { if (w === "text") { stepBox.hidden = true; o.onText && o.onText(); } }), con = el("div", "con"), probs = el("div"), stepBox = el("div"), bar = el("div", "bar"); con.setAttribute("aria-live", "polite"); con.setAttribute("role", "region"); con.setAttribute("aria-label", "What the program prints"); con.tabIndex = 0; stepBox.hidden = true;
    con.append(el("span", "hint", "Choose Run. What the program prints appears here."));
    const run = btn(o.runText || "Run", () => { answers = []; seed = 1 + Math.floor(Math.random() * 1e6); go(false); }), step = btn("Step through", () => { if (!answers.length) seed = 1 + Math.floor(Math.random() * 1e6); go(true); }, "alt"), reset = btn(o.resetText || "Undo my changes", () => { answers = []; ed.reset(); o.onReset && o.onReset(); probs.replaceChildren(); stepBox.hidden = true; }, "alt");
    bar.append(run, step, reset); if (o.cultures) { const l = el("label", "culture", "Language of the computer: "), c = el("select"); [["", "not set"], ["en-US", "English (United States)"], ["fr-FR", "French (France)"], ["de-DE", "German (Germany)"]].forEach(([v, t]) => { const x = el("option", "", t); x.value = v; c.append(x); }); c.onchange = () => { culture = c.value; run.click(); }; l.append(c); bar.append(l); }
    if (o.close) bar.append(btn("Close", o.close, "alt")); lab.append(ed.box, bar, probs, stepBox, con);
    async function go(trace) {
      const t = ++tick; clearInterval(timer); stepBox.hidden = true; probs.replaceChildren(); ed.mark({}); run.disabled = step.disabled = true;
      if (!W) { con.replaceChildren(el("span", "hint", "Getting the C# compiler ready. The first time, this downloads about 10 MB, so it can take a moment. After that it is quick.")); } else if (!answers.length) con.replaceChildren(el("span", "hint", "Running…"));
      let r; try { r = await cs(files, answers.map(a => a + "\n").join(""), trace, seed, culture); } catch (e) { con.replaceChildren(el("span", "boom", e.message)); r = null; } run.disabled = step.disabled = false; if (!r || t !== tick) return;
      const errs = r.problems.filter(p => p.error), warns = r.problems.filter(p => !p.error);
      if (errs.length) { locate(files, errs); if (errs[0].file && errs[0].file !== ed.cur) ed.show(errs[0].file); con.replaceChildren(el("span", "hint", "The program did not run, because the compiler found a mistake. Fix the first one, then run it again.")); ed.mark({ err: errs.filter(p => !p.file || p.file === ed.cur).map(p => p.line) }); }
      const list = (ps, c) => { if (!ps.length) return; const b = el("div", "probs " + c); ps.slice(0, 4).forEach(p => { const x = el("p"); x.append(el("strong", "", `${p.file ? p.file + ", line" : "Line"} ${p.line}, ${p.id}: `), p.message); if (HELP[p.id]) x.append(el("br"), HELP[p.id]); b.append(x); }); probs.append(b); }; list(errs, ""); if (!errs.length) list(warns.filter(p => HELP[p.id]), "warn");
      if (errs.length) return;
      if (trace && !r.needsInput && r.steps && r.steps.length) steps(r); else screen(con, r.text, r.needsInput);
      if (r.needsInput) { const i = el("input"); i.type = "text"; i.setAttribute("aria-label", "Type your answer, then press Enter"); i.autocomplete = "off"; con.append(i, el("span", "hint", trace ? " type an answer, then press Enter. After the last answer you can step through." : " type an answer, then press Enter")); i.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); answers.push(i.value); go(trace); } }); i.focus({ preventScroll: true }); con.scrollTop = con.scrollHeight; }
      if (r.cut) con.append(el("span", "hint", "\n(The program printed a lot, so only the first part is shown.)"));
    }
    function steps(r) {
      const S = r.steps, n = S.length; let k = 0, old = {}; const head = el("div", "bar"), info = el("span"), slide = el("input"), vars = el("div", "vars"), tip = el("p", "small"); slide.type = "range"; slide.min = 0; slide.max = n; slide.value = 0; slide.setAttribute("aria-label", "Step"); slide.className = "grow"; vars.setAttribute("aria-live", "polite");
      ed.show(files["Program.cs"] != null ? "Program.cs" : Object.keys(files)[0]);
      const at = i => { const s = S[i], v = {}; if (s) for (let j = 2; j < s.length; j += 2) v[s[j]] = s[j + 1]; return v; };
      const show = i => { k = Math.max(0, Math.min(n, i)); slide.value = k; const s = S[k]; old = k ? at(k - 1) : {}; const v = s ? at(k) : old; ed.mark({ now: s ? s[0] : 0 }); info.textContent = s ? `Step ${k + 1} of ${n}. Next: line ${s[0]}` : "The program has finished"; vars.replaceChildren(...Object.keys(v).map(x => { const c = el("span", old[x] !== v[x] && s ? "new" : ""); c.append(el("b", "", x), " = " + v[x]); return c; })); if (!Object.keys(v).length) vars.append(el("span", "", "no variables yet")); screen(con, s ? r.text.slice(0, s[1]) : r.text, true); back.disabled = !k; next.disabled = k >= n; if (k >= n) { clearInterval(timer); play.textContent = "Play"; } };
      const back = btn("Back", () => show(k - 1), "alt"), next = btn("Next step", () => show(k + 1)), play = btn("Play", () => { if (play.textContent === "Stop") { clearInterval(timer); play.textContent = "Play"; return; } if (k >= n) show(0); play.textContent = "Stop"; clearInterval(timer); timer = setInterval(() => show(k + 1), 700); }, "alt");
      slide.oninput = () => show(+slide.value); head.append(back, next, play, slide); tip.textContent = "The marked line runs next. A yellow edge shows a value that just changed."; stepBox.replaceChildren(info, vars, head, tip); stepBox.hidden = false; show(0);
    }
    return { lab, bar, probs, con, stepBox, run: () => run.click(), step: () => step.click(), ed };
  }

  window.LAB = { locate, HELP, base, el, btn, csLab, paint };
  D.addEventListener("click", async e => {
    const b = e.target.closest("[data-act]"); if (!b) return; const fig = b.closest("figure.code"), act = b.dataset.act, path = fig.dataset.path;
    if (act === "copy") { const t = [...fig.querySelectorAll(".l")].map(l => l.textContent).join(""); try { await navigator.clipboard.writeText(t); b.textContent = "Copied"; } catch (x) { b.textContent = "Select the code to copy it"; } setTimeout(() => b.textContent = "Copy", 1800); return; }
    const old = fig.nextElementSibling && fig.nextElementSibling.classList.contains("lab") ? fig.nextElementSibling : null; if (old) { old.go[act](); return; }
    b.disabled = true; try {
      const [ch, top] = path.split("/"), d = await (await fetch(`${base}run/${ch}/${top}.json`)).json(), rel = path.split("/").slice(2).join("/"); let L; const close = () => { L.lab.remove(); b.focus(); };
      L = csLab(d.files, d.files[rel] == null ? null : rel, { close, cultures: d.cultures }); L.lab.go = { run: L.run, step: L.step }; fig.after(L.lab); L[act]();
    } catch (x) { fig.after(el("p", "small", "This program could not be loaded. Please check your connection and try again.")); } finally { b.disabled = false; }
  });
})();
