/* The experiments, one per idea. "at" says which chapter and lesson each one belongs to. */
(function () {
  const { el, btn } = LAB, row = (...k) => { const r = el("div", "row2"); r.append(...k); return r; }, box = (c, t, ...k) => { const b = el("div", "box " + c); if (t) b.append(el("h4", "", t)); b.append(...k); return b; }, P = (t, c) => el("p", c || "", t);
  const say = () => { const s = el("div", "say"); s.setAttribute("aria-live", "polite"); return s; };
  const range = (label, min, max, v, fn, show = x => x) => { const l = el("label", "rng"), i = el("input"), o = el("strong"), t = el("span"); i.type = "range"; i.min = min; i.max = max; i.value = v; const f = () => { o.textContent = show(+i.value); fn(+i.value); }; i.oninput = f; o.textContent = show(v); t.append(label + " ", o); l.append(t, i); l.set = x => { i.value = x; f(); }; return l; };
  const check = (label, v, fn) => { const l = el("label"), i = el("input"); i.type = "checkbox"; i.checked = v; i.onchange = () => fn(i.checked); l.append(i, label); l.inp = i; return l; };
  const pick = (label, opts, fn, v) => { const l = el("label"), s = el("select"); opts.forEach(([a, b]) => { const x = el("option", "", b); x.value = a; s.append(x); }); if (v != null) s.value = v; s.onchange = () => fn(s.value); l.append(label + " ", s); l.sel = s; return l; };
  const NS = "http://www.w3.org/2000/svg", svg = (w, h, name) => { const s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", `0 0 ${w} ${h}`); s.setAttribute("role", "img"); s.setAttribute("aria-label", name); s.classList.add("plot"); s.add = (t, a, text) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (text != null) e.textContent = text; s.append(e); return e; }; s.clear = () => s.replaceChildren(); return s; };
  const S = window.SIMS = {}, plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  /* Cards that belong to a kind. Every wrong choice gets its own answer. */
  const sorter = (kinds, cards) => b => {
    const list = el("div", "cards"), s = say(); let right = 0;
    cards.forEach(([text, kind, why, wrong = {}]) => {
      const c = el("div", "card"), note = el("p", "note"), bs = el("div", "kinds"); note.setAttribute("aria-live", "polite"); let first = true;
      kinds.forEach(([id, name]) => { const k = btn(name, () => { bs.querySelectorAll("button").forEach(x => x.classList.remove("yes", "no")); const ok = id === kind; k.classList.add(ok ? "yes" : "no"); note.textContent = ok ? "Yes. " + why : "Not this one. " + (wrong[id] || "Read the sentence again."); if (ok) { bs.querySelectorAll("button").forEach(x => x.disabled = true); if (first) right++; done++; if (done === cards.length) s.textContent = `All ${cards.length} are sorted. ${right} of them were right on the first try.`; else s.textContent = `${done} of ${cards.length} sorted.`; } first = false; }, "mini"); bs.append(k); });
      c.append(P(text), bs, note); list.append(c);
    });
    let done = 0; s.textContent = "Choose a kind for each card."; b.append(list, s);
  };

  S.tworules = { at: [1, 1], title: "One rule, written in two places", intro: "The shop says: orders above a limit are shipped for free. The program has this limit twice. One number decides what the customer pays. The other decides what the invoice says. Move only one of them, as the developer did on Friday.", tip: "The yellow part of the line shows every order total for which the two places disagree.",
    run(b) {
      let pay = 50, text = 50, order = 55, one = false; const g = svg(420, 150, "Order totals from 0 to 100, with both limits"), s = say(), X = v => 24 + v * 3.72;
      const a = range("Limit for the price:", 20, 90, pay, v => { pay = v; if (one) c.set(v); else draw(); }, v => "$" + v), c = range("Limit for the invoice text:", 20, 90, text, v => { text = v; draw(); }, v => "$" + v), o = range("This order:", 0, 100, order, v => { order = v; draw(); }, v => "$" + v);
      const k = check(" Use one rule for both", false, v => { one = v; c.querySelector("input").disabled = v; if (v) c.set(pay); draw(); });
      function draw() {
        g.clear(); const lo = Math.min(pay, text), hi = Math.max(pay, text); if (hi > lo) g.add("rect", { x: X(lo), y: 62, width: X(hi) - X(lo), height: 26, class: "warnfill" });
        g.add("line", { x1: X(0), x2: X(100), y1: 75, y2: 75, class: "axis" }); for (let i = 0; i <= 100; i += 20) { g.add("line", { x1: X(i), x2: X(i), y1: 70, y2: 80, class: "axis" }); g.add("text", { x: X(i), y: 106, "text-anchor": "middle", class: "soft" }, "$" + i); }
        const lab = (v, y, t, cl) => { g.add("line", { x1: X(v), x2: X(v), y1: y < 75 ? 34 : 75, y2: y < 75 ? 75 : 122, class: cl }); g.add("text", { x: Math.max(92, Math.min(328, X(v))), y, "text-anchor": "middle", class: "bold" }, t); };
        lab(pay, 26, `price: free above $${pay}`, "l1"); lab(text, 138, `text: free above $${text}`, "l2"); g.add("circle", { cx: X(order), cy: 75, r: 8, class: "dot" });
        const paid = order <= pay, says = order > text; const p = paid ? "The customer pays for shipping" : "The customer gets free shipping", t = says ? "the invoice says “free”" : "the invoice does not say “free”";
        s.className = "say " + (paid === says ? "bad" : "ok"); s.textContent = `${p}, ${paid === says ? "but" : "and"} ${t}. ` + (hi === lo ? (one ? "There is one rule now, so the two cannot disagree." : "Both numbers are equal at the moment.") : `The two places disagree for totals above $${lo} and up to $${hi}.`);
      }
      b.append(a, c, k, g, o, s); draw();
    } };

  S.cache = { at: [1, 2], title: "Fast or fresh?", intro: "A page is opened once every second, for one minute. Its data changes at the seconds 10, 25, 40 and 55. A cache keeps a copy of the data for some time, so the page does not have to ask the database again. How long should the copy live?", tip: "A simple model: the reads come at exact seconds, and reading takes no time. Real traffic is less regular, but the exchange is the same.",
    run(b) {
      const g = svg(420, 120, "One minute of page views"), s = say(), ch = [10, 25, 40, 55], X = t => 6 + t * 6.8;
      const draw = life => {
        g.clear(); let got = -1, at = -1e9, db = 0, old = 0; const ver = t => ch.filter(c => c <= t).length;
        ch.forEach(c => { g.add("line", { x1: X(c), x2: X(c), y1: 22, y2: 92, class: "l2" }); g.add("text", { x: Math.min(392, X(c)), y: 14, "text-anchor": "middle", class: "soft" }, "change"); });
        for (let t = 0; t < 60; t++) { const read = t - at >= life; if (read) { db++; at = t; got = ver(t); } const stale = got !== ver(t); if (stale) old++; g.add("rect", { x: X(t), y: read ? 34 : 52, width: 5.4, height: read ? 46 : 28, class: stale ? "stale" : read ? "db" : "hit" }); }
        [0, 15, 30, 45].forEach(t => g.add("text", { x: X(t), y: 112, class: "soft" }, t + " s"));
        s.textContent = `The database was asked ${db} times, and ${db ? 60 - db : 60} page views used the copy. ${old ? `${plural(old, "visitor")} saw old data.` : "Nobody saw old data."}`;
      };
      const key = el("p", "key"); key.innerHTML = '<span><i class="db"></i> asks the database</span> <span><i class="hit"></i> uses the copy</span> <span><i class="stale"></i> shows old data</span>';
      const r = range("The copy lives for", 1, 30, 1, draw, v => v === 1 ? "1 second (no real cache)" : `${v} seconds`); b.append(r, g, key, s); draw(1);
    } };

  S.rounds = { at: [1, 3], title: "How late do you hear about a mistake?", intro: "A team misunderstands one wish of its users in week 3 of a project of 24 weeks. The users can only notice it when they see the program. Choose how often they see it.", tip: "This model counts time only. It leaves out that every release costs some work too, which is why teams automate their tests and releases.",
    run(b) {
      const g = svg(420, 116, "24 weeks of work"), s = say(), X = w => 6 + w * 17;
      const draw = v => {
        const n = [1, 2, 3, 4, 6, 8, 12, 24][v]; g.clear(); const seen = Math.ceil(3 / n) * n;
        for (let w = 1; w <= 24; w++) g.add("rect", { x: X(w - 1), y: 40, width: 15, height: 30, class: w < 3 || w > seen ? "hit" : w === 3 ? "stale" : "warnfill" });
        for (let w = n; w <= 24; w += n) { g.add("line", { x1: X(w) - 1.5, x2: X(w) - 1.5, y1: 28, y2: 78, class: "l1" }); if (n > 2 || w === seen) g.add("text", { x: Math.max(48, Math.min(368, X(w))), y: 20, "text-anchor": "middle", class: "bold" }, w === seen ? "users notice" : ""); }
        [1, 6, 12, 18, 24].forEach(w => g.add("text", { x: Math.max(28, Math.min(386, X(w - 1) + 7)), y: 98, "text-anchor": "middle", class: "soft" }, "week " + w));
        s.textContent = `The users see the program at the end of week ${seen}. ` + (seen === 3 ? "The mistake is found in the same week, before anything else is built on it." : `By then, the team has worked ${plural(seen - 3, "more week")} on top of the mistake.`);
      };
      const show = v => { const n = [1, 2, 3, 4, 6, 8, 12, 24][v]; return n === 24 ? "once, at the end" : n === 1 ? "every week" : `every ${n} weeks`; };
      const key = el("p", "key"); key.innerHTML = '<span><i class="stale"></i> the mistake is made</span> <span><i class="warnfill"></i> work built on top of it</span> <span><i class="hit"></i> other work</span>';
      b.append(range("The users see the program", 0, 7, 7, draw, show), g, key, s); draw(7);
    } };

  S.kinds = { at: [1, 4], title: "Which kind of sentence is this?", intro: "Read each sentence about the clinic’s reminders and choose its kind.", tip: "The words help: “must do”, “how well”, “we can’t change it” and “we think so”.",
    run: sorter([["f", "Functional"], ["n", "Non-functional"], ["c", "Constraint"], ["a", "Assumption"]], [
      ["The system sends a reminder 24 hours before each appointment.", "f", "It names something the system must do.", { n: "It has a number, but the number belongs to the task itself: when to send. It does not say how well the sending must work.", c: "Nobody forces this on the project from outside. The clinic wants the system to do it.", a: "This is a wish, not something that people believe about the world." }],
      ["Reminders arrive within 15 minutes of the planned time.", "n", "It says how well the sending must work, and you can measure it.", { f: "Sending is what the system does. This sentence says how well it must do it.", c: "It is a goal for the system, not a limit that comes from outside.", a: "It is a demand that you can test, not a belief." }],
      ["The booking program can export its data only once a night.", "c", "The team cannot change it, and it shapes the design.", { f: "It is not something the new system must do. It describes another program.", n: "It says nothing about how well the new system must work.", a: "The vendor has told us this, and we can check it. It is a fact that limits us." }],
      ["The phone numbers of the patients are up to date.", "a", "Everyone believes it, but nobody has looked. Check it early, for example with 100 records.", { f: "It is not a task for the system.", n: "It does not describe the quality of the new system. It is about data that already exists.", c: "A constraint is a known limit. Nobody knows yet whether this sentence is true." }],
      ["A patient can say no to reminders.", "f", "The system must offer it.", { n: "It does not say how well. It adds something that the system must do.", c: "A law may be the reason behind it, but the sentence itself describes what the system must do.", a: "It is a decision about the system, not a belief." }],
      ["The project may cost at most $8,000 this year.", "c", "It is a limit that the team must work within.", { f: "The system does not do this. It is about the project.", n: "It limits the project, not the quality of the running system.", a: "The clinic decided it. It is not a guess." }]]) };

  S.matrix = { at: [1, 5], title: "Change what matters, and see who wins", intro: "The clinic compares three ways to send reminders. The scores go from 1 (poor) to 5 (very good). They are invented for this example. Change the weights.", tip: "The table does not decide for you. It shows which opinion the result depends on.",
    run(b) {
      const O = ["Text message", "E-mail", "Text message, or e-mail if there is no mobile number"], C = ["Read in time", "Cost per month", "Little work to build", "Reaches every patient"], V = [[5, 2, 5], [2, 5, 3], [3, 4, 2], [3, 3, 5]], start = [3, 2, 1, 2], W = [...start], bars = el("div", "bars"), s = say();
      const total = w => O.map((_, j) => V.reduce((a, r, i) => a + r[j] * w[i], 0)), best = w => { const t = total(w), m = Math.max(...t); return t.map((x, j) => x === m ? j : -1).filter(j => j >= 0); };
      const draw = () => {
        const t = total(W), w = best(W), m = Math.max(1, ...t); bars.replaceChildren(...O.map((o, j) => { const r = el("div", "br" + (w.includes(j) ? " win" : "")), i = el("i"); i.style.width = t[j] / m * 100 + "%"; r.append(el("span", "", o), i, el("b", "", String(t[j]))); return r; }));
        if (W.every(x => !x)) { s.textContent = "With all weights at 0, nothing matters, so the table cannot help."; return; }
        let flip = ""; for (let d = 1; d <= 5 && !flip; d++) for (let i = 0; i < 4 && !flip; i++) for (const q of [W[i] + d, W[i] - d]) { if (q < 0 || q > 5) continue; const x = [...W]; x[i] = q; const n = best(x); if (w.length === 1 && !n.includes(w[0])) { flip = `One change turns the result around: with “${C[i]}” at ${q} instead of ${W[i]}, “${O[n[0]]}” ${n.length > 1 ? "is one of the best" : "wins"}.`; break; } }
        s.textContent = w.length > 1 ? `A tie between ${w.map(j => `“${O[j]}”`).join(" and ")}. Talk about the weights.` : `“${O[w[0]]}” wins. ` + (flip || "Changing a single weight, from 0 to 5, does not change the winner.");
      };
      const R = C.map((c, i) => range(`${c}: weight`, 0, 5, W[i], v => { W[i] = v; draw(); }));
      const T = el("div", "tbl"), tb = el("table"), h = el("tr"); ["Score", "Text", "E-mail", "Both"].forEach(x => h.append(el("th", "", x))); tb.append(h); C.forEach((c, i) => { const r = el("tr"); r.append(el("td", "", c), ...V[i].map(x => el("td", "", String(x)))); tb.append(r); }); T.tabIndex = 0; T.append(tb);
      b.append(T, el("div", "rngs")); b.lastChild.append(...R); b.append(row(btn("Back to the clinic’s weights", () => R.forEach((r, i) => r.set(start[i])), "btn alt")), bars, s); draw();
    } };

  S.doors = { at: [1, 5], title: "Can you walk back through this door?", intro: "Decide for each step whether it is easy or hard to undo.",
    run: sorter([["2", "Easy to undo"], ["1", "Hard to undo"]], [
      ["Change the wording of a reminder e-mail.", "2", "You can change it again tomorrow. E-mails that were already sent stay as they are, but little harm is done.", { 1: "What would it cost to change the text again tomorrow?" }],
      ["Publish an API that other companies build their programs on.", "1", "A later change can break programs that you do not control.", { 2: "Think of the other companies. What happens to their programs if you change it?" }],
      ["Rename a private method.", "2", "Only its own class can call it directly. The compiler finds almost every place that you forget.", { 1: "Who can call a private method? Only code inside the same class can do it directly." }],
      ["Delete old customer data without a backup.", "1", "Nobody can bring it back.", { 2: "Where would the data come from, if you need it again?" }],
      ["Try a test library in a small new project.", "2", "While the project is small, you can replace the library in a short time.", { 1: "How much code uses the library on the first day?" }]]) };

  S.trace = { at: [1, 6], title: "Follow one request through TaskFlow", intro: "Ana has task 3. Choose who asks for which address, then go step by step. The answers at the end come from real requests to TaskFlow.", tip: "Each step names the file where you can read this part.",
    run(b) {
      const who = { ana: "Ana", ben: "Ben", none: "Someone who is not signed in" }; let w = "ana", path = "/tasks/3", k = 0; const list = el("ol", "trace"), s = say();
      const steps = () => {
        const R = [["Browser", `asks for GET ${path}`, ""], ["Program.cs, lines 132 to 149", "The middleware runs, in its order: timing, security headers, routing, sign-in, rate limit.", ""]];
        if (w === "none") return [...R, ["Program.cs, line 51", "The fallback rule asks for a signed-in user. There is none.", "bad"], ["Answer", "302: go to the sign-in page. No task was looked for in the database.", "end"]];
        if (path === "/tasks/abc") return [...R, ["TasksController.cs, the route", "The route wants a whole number of at least 1. “abc” does not fit, so the method Details never runs.", "bad"], ["Answer", "404: not found.", "end"]];
        R.push(["TasksController.cs, Details", `The route fits, with id = ${path.split("/")[2]}. The method calls _repository.FindAsync.`, ""], ["Program.cs, line 33", "Which class is _repository? The line says: EfTaskRepository.", ""], ["EfTaskRepository.cs, MyTasks", `Start with the tasks of ${who[w]} only.`, ""]);
        const found = w === "ana" && path === "/tasks/3"; R.push(["EfTaskRepository.cs, FindAsync", found ? "Among them, look for the task with this id. It is there." : w === "ben" && path === "/tasks/3" ? "Among them, look for the task with this id. Task 3 is Ana’s, so it is not in this list." : "Among them, look for the task with this id. There is no such task.", found ? "" : "bad"]);
        return [...R, ["Answer", found ? "200: the page with the task." : "404: not found." + (w === "ben" && path === "/tasks/3" ? " Ben cannot even see that task 3 exists." : ""), "end"]];
      };
      const draw = () => { const R = steps(); list.replaceChildren(...R.slice(0, k + 1).map(([t, d, c], i) => { const l = el("li", c + (i === k ? " now" : "")); l.append(el("b", "", t), el("span", "", d)); return l; })); next.disabled = k >= R.length - 1; all.disabled = next.disabled; s.textContent = next.disabled ? R[R.length - 1][1] : `Step ${k + 1} of ${R.length}`; };
      const again = () => { k = 0; draw(); }, next = btn("Next step", () => { k++; draw(); }, "btn"), all = btn("Show all steps", () => { k = steps().length - 1; draw(); }, "btn alt");
      b.append(row(pick("Who asks?", Object.entries(who), v => { w = v; again(); }), pick("Address", ["/tasks/3", "/tasks/999", "/tasks/abc"].map(x => [x, x]), v => { path = v; again(); })), list, row(next, all, btn("Start again", again, "btn alt")), s); draw();
    } };

  S.findings = { at: [1, 7], title: "Bug, question or debt?", intro: "These are findings from BrightCart. Decide what each one is.", tip: "The kind tells you who acts next: a developer now, the owner of the shop, or a developer step by step.",
    run: sorter([["d", "Defect"], ["q", "Question for the business"], ["t", "Design debt"]], [
      ["Order 1005 disappears, and nobody is told.", "d", "This is wrong today. A customer waits for an order that was never processed.", { q: "Would any shop owner want this? You do not need to ask.", t: "Debt makes later changes hard. This already does harm now." }],
      ["A VIP customer with a large order gets 20% off.", "q", "Both discounts may be intended. Only the business can say it.", { d: "Is it wrong? The code cannot tell you. Maybe the shop wants to be generous.", t: "The structure of the code is not the point here. Nobody knows whether the result is right." }],
      ["All the code is in one method, Main.", "t", "The program can still give right results, but every change is harder and riskier.", { d: "Which result is wrong because of this? None by itself.", q: "The owner of the shop does not decide how the code is divided." }],
      ["The subtotal on an invoice is 34.480000000000004.", "d", "The customer sees an amount that does not exist.", { q: "No owner needs to be asked whether this looks right.", t: "It is visible to customers today, so it is more than a problem for later." }],
      ["Shipping is free above 50 in one line and above 60 in another. Which number is right?", "q", "First the business must choose the rule. After that, a developer fixes the program.", { d: "There is a defect here too. But the card asks which number is right, and the code cannot answer that.", t: "The double rule is debt too. But the card asks which number is right." }],
      ["The program cannot be tested without writing files.", "t", "It makes tests slow and awkward, so people skip them. Nothing is wrong for the customer yet.", { d: "Which customer sees a wrong result because of it?", q: "This is a technical matter. The business does not decide it." }]]) };

  S.knight = { at: [1, 9], title: "Eight servers, one of them forgotten", intro: "This is a much simpler model of the Knight Capital morning. Seven servers have the new program. The last one still has the old one. Which protection would have helped? Choose, then open the market.", tip: "The counter uses the average of the real morning: about 4 million trades in 45 minutes.",
    run(b) {
      let undo = false, t = 0, timer, checkIt = false, clean = false, stop = false; const srv = el("div", "servers"), s = say(), clock = el("p", "big"), PER = 4e6 / 45, f = n => Math.round(n / 1000) * 1000;
      const old = i => undo || i === 7, bad = i => old(i) && !clean;
      const draw = () => { srv.replaceChildren(...Array.from({ length: 8 }, (_, i) => { const d = el("div", "srv" + (t && bad(i) ? " bad" : "")); d.append(el("b", "", "Server " + (i + 1)), el("span", "", old(i) ? clean ? "new program missing" : "old program" : "new program")); return d; })); clock.textContent = `Minute ${t} of 45. Unwanted trades: ${t && [0, 1, 2, 3, 4, 5, 6, 7].some(bad) ? "about " + f(PER * t).toLocaleString("en-US") : 0}`; };
      const halt = () => { clearInterval(timer); timer = 0; open.disabled = false; };
      const reset = () => { halt(); t = 0; undo = false; draw(); s.className = "say"; s.textContent = "The market is closed."; back.disabled = true; };
      const open = btn("Open the market", () => {
        reset(); if (checkIt) { s.className = "say ok"; s.textContent = "The check says: server 8 does not have the same program as the others. The release stops before the market opens."; return; }
        if (clean) { t = 45; draw(); s.className = "say ok"; s.textContent = "Server 8 still misses the new program, so its orders are not handled as planned. But the old code is gone, so there is nothing for the setting to wake up."; return; }
        open.disabled = true; back.disabled = false; s.className = "say bad"; s.textContent = "The setting wakes up the old code on server 8. It keeps sending orders.";
        timer = setInterval(() => { t++; draw(); if (stop && t === 2) { halt(); back.disabled = true; s.textContent = "After 2 minutes, a limit stops all orders. There is damage, but it is far smaller than after 45 minutes."; } else if (t >= 45) { halt(); back.disabled = true; } }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 20 : 160);
      }, "btn");
      const back = btn("Go back to the old program", () => { undo = true; draw(); s.className = "say bad"; s.textContent = "Now all eight servers have the old program, and the setting is still on. Every server sends unwanted orders. Knight tried this too, and it made things worse. This model still counts at the average speed."; }, "btn alt");
      const c = (l, set) => check(" " + l, false, v => { set(v); reset(); });
      b.append(c("A script checks that all servers have the same program", v => checkIt = v), el("br"), c("The old, unused code was deleted years ago", v => clean = v), el("br"), c("A limit stops all orders after 2 minutes", v => stop = v), row(open, back), srv, clock, s); reset();
    } };
})();
