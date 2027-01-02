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

  /* ---------- chapter 2 ---------- */
  S.four = { at: [2, 1], title: "Which way of thinking is this?", intro: "TaskFlow should answer the question “Which task should I do next?” Here are six steps on the way to the answer. Which of the four techniques does each one use?",
    run: sorter([["d", "Decomposition"], ["p", "Pattern recognition"], ["a", "Abstraction"], ["g", "Algorithm design"]], [
      ["First list the open tasks. Then compare them. Then explain the choice to the user.", "d", "One question became three smaller parts.", { p: "Nothing is compared with an older problem here.", a: "Nothing is left out here. The work is divided.", g: "These are parts of the work. The exact rule is still missing." }],
      ["“This is like finding the cheapest flight: choose the best one by a rule.”", "p", "You noticed that you have solved a problem of the same shape before.", { d: "Nothing is divided here.", a: "You compare the whole problem with another one. You do not leave parts out.", g: "It says which kind of problem it is. The exact steps come later." }],
      ["For this question, a task is a date, a priority, and whether it is done. The notes do not matter.", "a", "You keep what matters for the question and leave out the rest.", { d: "The problem is not divided. A task becomes simpler.", p: "No older problem is mentioned.", g: "This says what the steps will look at. It does not say what they do." }],
      ["Take the open task with the earliest date. If two have the same date, take the one with the higher priority. Tasks without a date come last.", "g", "These are exact steps, and they also cover ties and missing dates.", { d: "These are not separate parts. It is one exact rule.", p: "It gives the rule itself, not a similar problem.", a: "The simplification has been done already. Here are the steps." }],
      ["A map of the subway does not show the real distances between the stations.", "a", "For choosing a line, the distances do not matter, so the map leaves them out.", { d: "The map does not divide the trip.", p: "It is not about an older problem.", g: "A map has no steps to follow." }],
      ["Write one small function that tidies an e-mail address, and another one that compares two customers.", "d", "Each small part can be built and tested alone.", { p: "You do not compare it with an older problem.", a: "The tidy address will be an abstraction, but this sentence is about dividing the work.", g: "It names the parts, but not yet the steps inside them." }]]) };

  S.exact = { at: [2, 2], title: "Exact step, or open question?", intro: "Could two people follow this instruction and always get the same result?",
    run: sorter([["y", "Exact"], ["n", "Leaves something open"]], [
      ["Remove the obvious duplicates.", "n", "What is obvious? Somebody has to decide it first.", { y: "Ask two people which duplicates are obvious. Will they agree?" }],
      ["Remove the spaces at both ends of the e-mail address, and change A–Z to a–z.", "y", "There is one result for each address.", { n: "Try it with “ Ana@Example.com ”. Is there more than one possible result?" }],
      ["Sort the tasks in a sensible order.", "n", "Sensible could mean by date, by priority or by name.", { y: "By date, by priority or by name? The sentence does not say it." }],
      ["Give large orders a discount.", "n", "Two things are missing: what counts as large, and how much the discount is.", { y: "Is an order of $90 large? How much does the customer save?" }],
      ["If the subtotal is 100.00 or more, the rate is 5%. Otherwise it is 0%.", "y", "It even says what happens at exactly 100.00.", { n: "Try 99.99, 100.00 and 100.01. Each one has a clear result." }],
      ["Add salt to taste.", "n", "A cook can decide this. A program needs a number.", { y: "Would two cooks use the same amount?" }]]) };

  S.same = { at: [2, 3], title: "What does “the same customer” mean?", intro: "Try three definitions on seven customers. A person knows the truth: 1 and 3 are the same Ana, 2 and 5 are the same Ben. Customer 7 is another person who is also called Ana Silva.",
    run(b) {
      const C = [[1, "Ana Silva", "ana@example.com"], [2, "Ben Okafor", "ben@example.com"], [3, "ANA SILVA", " Ana@Example.com "], [4, "Chloe Martin", "chloe@example.com"], [5, "Ben O.", "BEN@example.com"], [6, "No E-mail", ""], [7, "Ana Silva", "silva.ana@example.org"]], truth = ["1-3", "2-5"];
      const K = { name: c => c[1].toLowerCase(), raw: c => c[2], tidy: c => c[2].trim().toLowerCase() }, T = el("div", "tbl"), s = say(); T.tabIndex = 0;
      const f = k => {
        const pairs = []; C.forEach((a, i) => C.slice(i + 1).forEach(c => { if (K[k](a) && K[k](a) === K[k](c)) pairs.push(a[0] + "-" + c[0]); })); const good = pairs.filter(p => truth.includes(p)), wrong = pairs.filter(p => !truth.includes(p)), missed = truth.filter(p => !pairs.includes(p)), t = el("table"), h = el("tr");
        ["No.", "Name", "E-mail", "Compared as"].forEach(x => h.append(el("th", "", x))); t.append(h); C.forEach(c => { const r = el("tr", pairs.some(p => p.split("-").includes(String(c[0]))) ? "hit" : ""); [c[0], c[1], c[2] ? c[2].replace(/^ | $/g, "␣") : "(none)", K[k](c).replace(/^ | $/g, "␣") || "(nothing to compare)"].forEach(x => r.append(el("td", "", String(x)))); t.append(r); }); T.replaceChildren(t);
        const L = p => p.map(x => x.replace("-", " and ")).join(", "); s.className = "say " + (wrong.length || missed.length ? "bad" : "ok"); s.textContent = (good.length ? `Found: ${L(good)}. ` : "Found: nothing. ") + (wrong.length ? `Wrong: ${L(wrong)}. Two different people would become one. ` : "No wrong match. ") + (missed.length ? `Missed: ${L(missed)}.` : "Nothing is missed in this list.");
      };
      b.append(row(pick("The same customer means:", [["name", "the same name, ignoring capitals"], ["raw", "the same e-mail, letter by letter"], ["tidy", "the same e-mail, without outer spaces and ignoring capitals"]], f)), T, s); f("name");
    } };

  S.grid = { at: [2, 4], title: "Every comparison is one square", intro: "The row is i and the column is j. A colored square means that the two customers are compared. Change the number of customers. Then change the first value of j, and see what goes wrong.",
    run(b) {
      let n = 4, from = "next", k = 0; const g = svg(420, 300, "A table of comparisons, i down and j across"), s = say(), step = btn("Next comparison", () => { k++; draw(); }, "btn"), all = btn("Show all", () => { k = 99; draw(); }, "btn alt"), again = btn("Start again", () => { k = 0; draw(); }, "btn alt");
      const list = () => { const L = []; for (let i = 0; i < n; i++) for (let j = from === "next" ? i + 1 : from === "same" ? i : 0; j < n; j++) L.push([i, j]); return L; };
      const draw = () => {
        const L = list(), m = Math.min(k, L.length), q = Math.min(38, 250 / n); g.clear(); g.setAttribute("viewBox", `0 0 420 ${Math.ceil(n * q) + 52}`); g.add("text", { x: 60 + n * q / 2, y: 16, "text-anchor": "middle", class: "bold" }, "j"); g.add("text", { x: 14, y: 44 + n * q / 2 + 5, class: "bold" }, "i");
        for (let a = 0; a < n; a++) { g.add("text", { x: 60 + a * q + q / 2, y: 36, "text-anchor": "middle", class: "soft" }, a); g.add("text", { x: 48, y: 44 + a * q + q / 2 + 5, "text-anchor": "middle", class: "soft" }, a); for (let c = 0; c < n; c++) { const p = L.slice(0, m).findIndex(x => x[0] === a && x[1] === c); g.add("rect", { x: 60 + c * q + 1, y: 44 + a * q + 1, width: q - 2, height: q - 2, class: p < 0 ? "empty" : p === m - 1 && k < 99 ? "db" : c === a ? "stale" : c < a ? "stale" : "warnfill" }); } }
        const self = L.slice(0, m).filter(x => x[0] === x[1]).length, twice = L.slice(0, m).filter(x => x[1] < x[0]).length, now = L[m - 1]; step.disabled = all.disabled = m >= L.length;
        s.className = "say" + (self || twice ? " bad" : m >= L.length ? " ok" : ""); s.textContent = (m ? k < 99 && m < L.length ? `Comparison ${m}: customer ${now[0]} with customer ${now[1]}. ` : `${plural(m, "comparison")} in total. ` : `This list needs ${plural(L.length, "comparison")}. `) + (self ? `${self} of them compare${self === 1 ? "s" : ""} a customer with the same customer. ` : "") + (twice ? `${twice} of them repeat${twice === 1 ? "s" : ""} an earlier pair. ` : "") + (m >= L.length && from === "next" ? `${n} × ${n - 1} ÷ 2 = ${n * (n - 1) / 2}. No pair is missing, and none comes twice.` : "");
      };
      b.append(range("Customers:", 1, 10, 4, v => { n = v; k = 0; draw(); }), row(pick("j starts at", [["next", "i + 1"], ["same", "i"], ["zero", "0"]], v => { from = v; k = 0; draw(); })), row(step, all, again), g, s); draw();
    } };

  S.holes = { at: [2, 6], title: "Sort the customers into pigeonholes", intro: "Take one customer at a time. Work out the key, and put the customer into the pigeonhole with this key. No customer is compared with another one.",
    run(b) {
      const C = [[1, "ana@example.com"], [2, "ben@example.com"], [3, " Ana@Example.com "], [4, "chloe@example.com"], [5, "BEN@example.com"], [6, ""]]; let k = 0; const o = el("div", "servers"), s = say(), next = btn("Next customer", () => { k++; draw(); }, "btn"), key = x => x.trim().toLowerCase();
      const draw = () => { const G = {}; C.slice(0, k).forEach(([id, e]) => { if (key(e)) (G[key(e)] = G[key(e)] || []).push(id); }); o.replaceChildren(...Object.entries(G).map(([a, ids]) => { const d = el("div", "srv" + (ids.length > 1 ? " two" : "")); d.append(el("b", "", a), el("span", "", "customer " + ids.join(" and "))); return d; })); if (!k) o.append(el("p", "small", "No pigeonholes yet.")); next.disabled = k >= C.length; const c = C[k - 1], had = c && C.slice(0, k - 1).some(x => key(x[1]) && key(x[1]) === key(c[1])); s.textContent = !k ? "Six customers are waiting." : !key(c[1]) ? "Customer 6 has no address. There is nothing to compare, so we skip it. Now look for pigeonholes with more than one customer: 2 groups, after 6 steps." : `Customer ${c[0]}: “${c[1]}” has the key “${key(c[1])}”. ${had ? "This pigeonhole exists already, so we found a duplicate." : "This is a new pigeonhole."}`; };
      b.append(row(next, btn("Start again", () => { k = 0; draw(); }, "btn alt")), o, s); draw();
    } };

  S.growth = { at: [2, 6], title: "What happens when the shop grows?", intro: "Choose the number of customers, and compare the work of the two algorithms.", tip: "The times assume a computer that makes 20 million comparisons in a second. That is close to our own test run. Your computer may be faster or slower.",
    run(b) {
      const N = [10, 100, 1000, 3000, 10000, 30000, 100000, 300000, 1000000], o = el("div", "cols"), s = say(), f = x => x.toLocaleString("en-US"), time = c => { const t = c / 2e7; return t < 1 ? "less than 1 second" : t < 90 ? `about ${Math.round(t)} seconds` : t < 5400 ? `about ${Math.round(t / 60)} minutes` : t < 129600 ? `about ${Math.round(t / 3600)} hours` : `about ${Math.round(t / 86400)} days`; };
      b.append(range("Customers:", 0, N.length - 1, 2, v => { const n = N[v], c = n * (n - 1) / 2; o.replaceChildren(box(c / 2e7 >= 60 ? "bad" : c / 2e7 >= 1 ? "hot" : "ok", "Every pair", P(f(c) + " comparisons"), P(time(c))), box("ok", "Pigeonholes", P(f(n) + " steps"), P("less than 1 second"))); s.textContent = v ? `From ${f(N[v - 1])} to ${f(n)} customers: about ${+(n / N[v - 1]).toFixed(1)} times as many customers, but about ${Math.round(c / (N[v - 1] * (N[v - 1] - 1) / 2))} times as many comparisons.` : "With 10 customers, the difference does not matter."; }, v => f(N[v])), o, s);
    } };

  S.catchers = { at: [2, 7], title: "Which tests catch the wrong programs?", intro: "Five programmers wrote the discount rules. Each program has one mistake. Choose tests and see which programs are caught. Find the smallest number of tests that catches all five.", tip: "A test catches a program when the program gives another result than the rules.",
    run(b) {
      const r2 = x => Math.round((x + 1e-9) * 100) / 100, code = c => (c || "").trim().toUpperCase() === "WELCOME10", rate = (t, v, c) => Math.max(v ? .1 : 0, t >= 100 ? .05 : 0, code(c) ? .1 : 0), good = (t, v, c) => r2(t * rate(t, v, c)), even = x => { const y = x * 100, f = Math.floor(y + 1e-9); return (Math.abs(y - f - .5) < 1e-6 ? f + f % 2 : Math.round(y)) / 100; };
      const W = [["says “more than 100” instead of “100 or more”", (t, v, c) => r2(t * Math.max(v ? .1 : 0, t > 100 ? .05 : 0, code(c) ? .1 : 0))], ["adds the discounts", (t, v, c) => r2(t * ((v ? .1 : 0) + (t >= 100 ? .05 : 0) + (code(c) ? .1 : 0)))], ["rounds half a cent to the nearest even cent", (t, v, c) => even(t * rate(t, v, c))], ["does not accept a coupon with spaces or small letters", (t, v, c) => r2(t * Math.max(v ? .1 : 0, t >= 100 ? .05 : 0, c === "WELCOME10" ? .1 : 0))], ["accepts any coupon that starts with WELCOME", (t, v, c) => r2(t * Math.max(v ? .1 : 0, t >= 100 ? .05 : 0, /^WELCOME/i.test((c || "").trim()) ? .1 : 0))]];
      const T = [["An order of 50, nothing special", 50], ["An order of 1,000", 1000], ["Exactly 100", 100], ["Exactly 100, VIP customer", 100, true], ["An order of 0.05 with WELCOME10", .05, false, "WELCOME10"], ["An order of 100 with “ welcome10 ”", 100, false, " welcome10 "], ["An order of 80 with WELCOME20", 80, false, "WELCOME20"], ["An empty basket, VIP customer", 0, true]], on = new Set([0, 1]);
      const list = el("div"), res = el("ul", "pipe"), s = say(), finds = (i, k) => good(...T[k].slice(1)) !== W[i][1](...T[k].slice(1)), hit = i => T.map((t, k) => k).filter(k => on.has(k) && finds(i, k)); let least = 99; for (let m = 1; m < 1 << T.length; m++) { const S_ = T.map((t, k) => k).filter(k => m >> k & 1); if (S_.length < least && W.every((w, i) => S_.some(k => finds(i, k)))) least = S_.length; }
      const draw = () => { const H = W.map((_, i) => hit(i)), c = H.filter(h => h.length).length; res.replaceChildren(...W.map((w, i) => { const l = el("li", "step " + (H[i].length ? "hot" : "bad")); l.append(el("span", "grow", `Program ${i + 1} ${w[0]}`), el("b", "", H[i].length ? "caught" : "not caught")); return l; })); s.className = "say " + (c === 5 ? "ok" : "bad"); s.textContent = `${plural(on.size, "test")}: ${c} of 5 wrong programs caught.` + (c === 5 ? on.size === least ? " You did it with as few of these tests as possible." : " Now try it with fewer tests." : c === 0 && on.size ? " Ordinary values do not find these mistakes." : ""); };
      T.forEach((t, k) => { const l = check(" " + t[0], on.has(k), v => { v ? on.add(k) : on.delete(k); draw(); }), d = el("div"); d.append(l); list.append(d); }); b.append(list, res, s); draw();
    } };

  S.order = { at: [2, 8], title: "Find the best order yourself", intro: "Move the jobs up and down. The bar shows when each job is done, and the dashed line shows its deadline. How small can you make the worst delay?",
    run(b) {
      const SETS = { four: [["Write report", 4, 8], ["Fix login bug", 2, 3], ["Reply to client", 1, 6], ["Prepare demo", 3, 7]], two: [["Long and urgent", 3, 3], ["Short, no hurry", 1, 10]], many: [["Big and urgent", 5, 4], ["Second", 1, 5], ["Third", 1, 6], ["Fourth", 1, 7]] }; let J; const g = svg(420, 200, "The plan as bars over time"), ul = el("ul", "pipe"), s = say();
      const ends = L => { let t = 0; return L.map(j => t += j[1]); }, worst = L => { const e = ends(L); return Math.max(0, ...L.map((j, i) => e[i] - j[2])); }, late = L => { const e = ends(L); return L.filter((j, i) => e[i] > j[2]).length; }, perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
      const draw = () => {
        const e = ends(J), X = t => 10 + t * 36; g.clear(); g.setAttribute("viewBox", `0 0 420 ${J.length * 36 + 40}`); J.forEach((j, i) => { const y = 8 + i * 36, l = e[i] > j[2]; g.add("rect", { x: X(e[i] - j[1]), y, width: j[1] * 36, height: 24, class: l ? "stale" : "hit" }); g.add("line", { x1: X(j[2]), x2: X(j[2]), y1: y - 5, y2: y + 29, class: "l2" }); }); for (let t = 0; t <= 11; t += 1) g.add("text", { x: X(t), y: J.length * 36 + 26, "text-anchor": "middle", class: "soft" }, t);
        ul.replaceChildren(...J.map((j, i) => { const l = el("li", "step" + (e[i] > j[2] ? " bad" : "")), mv = (d, t) => { const x = btn(t, () => { [J[i], J[i + d]] = [J[i + d], J[i]]; draw(); }, "mini"); x.disabled = !J[i + d]; x.setAttribute("aria-label", `Move ${j[0]} ${t === "↑" ? "up" : "down"}`); return x; }; l.append(el("span", "grow", `${j[0]}: ${plural(j[1], "hour")}, due at ${j[2]}${e[i] > j[2] ? `, ${plural(e[i] - j[2], "hour")} late` : ""}`), mv(-1, "↑"), mv(1, "↓")); return l; }));
        const A = perms(J), w = Math.min(...A.map(worst)), m = Math.min(...A.map(late)); s.className = "say " + (worst(J) === w ? "ok" : "bad"); s.textContent = `${late(J)} late, the worst by ${plural(worst(J), "hour")}. ` + (worst(J) === w ? `No order has a smaller worst delay.` : `There is an order with a worst delay of ${plural(w, "hour")}.`) + (late(J) > m ? ` ${worst(J) === w ? "But there" : "There"} is an order with only ${m} late.` : "");
      };
      const set = k => { J = SETS[k].map(x => [...x]); draw(); }, sort = f => { J.sort(f); draw(); };
      b.append(row(pick("Jobs:", [["four", "A morning with four jobs"], ["two", "Only two jobs"], ["many", "One big job and three small ones"]], set)), row(btn("Shortest first", () => sort((a, c) => a[1] - c[1] || a[2] - c[2]), "btn alt"), btn("Earliest deadline first", () => sort((a, c) => a[2] - c[2] || a[1] - c[1]), "btn alt")), g, ul, s); set("four");
    } };

  S.steps = { at: [2, 9], title: "The same steps in another order", intro: "TaskFlow turns a title into a key with these steps. Change their order, and see for which titles the key is wrong.",
    run(b) {
      const F = { low: ["make all letters small", x => x.toLowerCase()], marks: ["remove . ! ? at the end", x => x.replace(/[.!?]+$/, "")], trim: ["remove spaces at both ends", x => x.trim()], one: ["change several spaces into one", x => x.replace(/ +/g, " ")] }, T = [["Buy milk", "buy milk"], ["  Buy   MILK!", "buy milk"], ["Buy milk! ", "buy milk"], ["Buy milk !", "buy milk"], ["v1.0 release", "v1.0 release"]]; let L = ["low", "trim", "one", "marks"]; const ul = el("ul", "pipe"), t = el("div", "tbl"), s = say(), show = x => x.replace(/^ +| +$/g, m => "␣".repeat(m.length)).replace(/ {2,}/g, m => "␣".repeat(m.length)); t.tabIndex = 0;
      const draw = () => {
        ul.replaceChildren(...L.map((k, i) => { const l = el("li", "step"), mv = (d, a) => { const x = btn(a, () => { [L[i], L[i + d]] = [L[i + d], L[i]]; draw(); }, "mini"); x.disabled = !L[i + d]; x.setAttribute("aria-label", `Move “${F[k][0]}” ${a === "↑" ? "up" : "down"}`); return x; }; l.append(el("span", "grow", `${i + 1}. ${F[k][0]}`), mv(-1, "↑"), mv(1, "↓")); return l; }));
        const tb = el("table"), h = el("tr"); ["Title", "Key", ""].forEach(x => h.append(el("th", "", x))); tb.append(h); let bad = 0; T.forEach(([a, w]) => { const g = L.reduce((x, k) => F[k][1](x), a), r = el("tr", g === w ? "" : "miss"); if (g !== w) bad++; r.append(el("td", "", show(a)), el("td", "", show(g)), el("td", "", g === w ? "right" : "wrong")); tb.append(r); }); t.replaceChildren(tb); s.className = "say " + (bad ? "bad" : "ok"); s.textContent = bad ? `${plural(bad, "title")} ${bad === 1 ? "gets" : "get"} a wrong key. Look for a space (␣) or a mark that is left over.` : "All five keys are right. Each step is still the same as before. Only the order has changed.";
      };
      b.append(ul, t, s); draw();
    } };

  S.zune = { at: [2, 10], title: "Go around the loop", intro: "Choose a date and go through the loop, one round at a time. The loop has already counted the years up to 2008. Compare the old loop with the repaired one.",
    run(b) {
      const D = { 30: ["December 30, 2008", 365], 31: ["December 31, 2008", 366], 1: ["January 1, 2009", 367] }; let d = "31", fix = false, days, year, n; const list = el("ol", "trace"), s = say(), leap = y => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
      const again = () => { days = D[d][1]; year = 2008; n = 0; list.replaceChildren(); s.className = "say"; s.textContent = `days = ${days}, year = ${year}`; next.disabled = false; };
      const add = (t, x, c) => { list.querySelectorAll(".now").forEach(e => e.classList.remove("now")); const l = el("li", c + " now"); l.append(el("b", "", t), el("span", "", x)); list.append(l); while (list.children.length > 5) list.firstChild.remove(); };
      const next = btn("Next round", () => { n++; const lim = fix ? leap(year) ? 366 : 365 : 365; if (days <= lim) { add("The loop ends", `${days} is not more than ${lim}.`, "end"); s.className = "say ok"; s.textContent = `Day ${days} of ${year}. That is right.`; next.disabled = true; return; } const y = year, L = leap(y) ? 366 : 365, go = days > L; if (go) { days -= L; year++; } add(`Round ${n}`, `${go ? days + L : days} is more than ${lim}, so go on. ${y} is ${leap(y) ? "a leap year" : "not a leap year"}. ` + (go ? `${days + L} is more than ${L}: subtract ${L}.` : `${days} is not more than 366: do nothing.`) + ` Now days = ${days}, year = ${year}.`, go ? "" : "bad"); s.className = "say" + (go ? "" : " bad"); s.textContent = go ? `days = ${days}, year = ${year}` : n < 3 ? "Nothing has changed." : `${n} rounds, and nothing has changed. This loop never ends.`; }, "btn");
      b.append(row(pick("Date:", [["30", D[30][0]], ["31", D[31][0]], ["1", D[1][0]]], v => { d = v; again(); }, "31"), pick("Loop:", [["old", "the old one: while (days > 365)"], ["new", "repaired: while (days > days in this year)"]], v => { fix = v === "new"; again(); })), row(next, btn("Start again", again, "btn alt")), list, s); again();
    } };
  /* ---------- chapter 3 ---------- */
  S.which = { at: [3, 1], title: "Which operation is it?", intro: "Read what the program has to do, and choose the operation that it needs most.",
    run: sorter([["p", "By position"], ["s", "Search"], ["k", "By key"], ["o", "Newest or oldest"]], [
      ["Show the price of the product with the code MUG-12.", "k", "The code is a key, and the price belongs to it.", { p: "MUG-12 is not a position in a row.", s: "You could search, but the code leads directly to one product.", o: "It does not matter when the product was added." }],
      ["Show the third picture of an album.", "p", "Number three in a row is a position.", { s: "You know where it is: in place three.", k: "Three is the place in the row, not a name for the picture.", o: "The time does not matter here, only the place." }],
      ["Take back the last thing that the user did.", "o", "Undo needs the newest action.", { p: "The place changes with each action. What stays the same is “the newest”.", s: "You do not look for a certain value.", k: "The action has no key that the user names." }],
      ["Find all tasks whose title contains “holiday”.", "s", "You do not know where they are, so you must look at the titles.", { p: "You do not know the positions.", k: "A part of a title is not a key that belongs to one task.", o: "The age of the tasks does not matter." }],
      ["Print the documents in the order in which they were sent.", "o", "The oldest document comes first.", { p: "The position changes each time a document is printed.", s: "You do not look for a certain document.", k: "No key is needed to say who is next." }],
      ["Show the settings of the user with the id 88213.", "k", "The id is a key. It is not the place in a row.", { p: "Ids have gaps. User 88213 is probably not at place 88213.", s: "The id leads to exactly one user. A search is not needed.", o: "It does not matter who came first." }]]) };

  S.slots = { at: [3, 2], title: "Three operations on one array", intro: "The array has eight places and seven numbers. Choose an operation and a place or a value, and count the steps.",
    run(b) {
      let A, look = [], moved = [], hit = -1; const g = svg(420, 92, "An array with eight places"), s = say(); let idx = 3; const again = () => { A = [72, 88, 65, 91, 43, 57, 30, null]; look = []; moved = []; hit = -1; };
      const draw = () => { g.clear(); A.forEach((v, i) => { const x = 6 + i * 51; g.add("rect", { x, y: 24, width: 49, height: 42, class: i === hit ? "stale" : look.includes(i) || moved.includes(i) ? "warnfill" : "empty" }); if (v != null) g.add("text", { x: x + 24, y: 51, "text-anchor": "middle", class: i === hit ? "bold w" : look.includes(i) || moved.includes(i) ? "bold ink" : "bold" }, v); g.add("text", { x: x + 24, y: 84, "text-anchor": "middle", class: "soft" }, i); }); };
      const go = f => () => { again(); s.textContent = f(); draw(); };
      b.append(range("Index:", 0, 6, 3, v => { idx = v; }), row(btn("Read this index", go(() => { hit = idx; return `items[${idx}] is ${A[idx]}. One calculation, one jump: 1 step.`; }), "btn"), btn("Search for its value", go(() => { const v = A[idx]; for (let i = 0; i < idx; i++) look.push(i); hit = idx; return `Where is ${v}? The program looked at ${plural(idx + 1, "place")} to find it.`; }), "btn alt"), btn("Search for 99", go(() => { look = [0, 1, 2, 3, 4, 5, 6]; return "99 is not there. The program looked at all 7 numbers to find that out."; }), "btn alt"), btn("Insert 50 here", go(() => { for (let i = 7; i > idx; i--) { A[i] = A[i - 1]; moved.push(i); } A[idx] = 50; hit = idx; return `${plural(7 - idx, "number")} moved one place to the right. Then 50 was written.`; }), "btn alt")), g, s); again(); draw(); s.textContent = "Choose an operation.";
    } };

  S.growing = { at: [3, 3], title: "Double the room, or add one place?", intro: "Two lists get the same items. One doubles its room when it is full. The other one takes only one more place each time. Compare how many items they have to copy in total.",
    run(b) {
      const o = el("div", "cols"), g = svg(420, 60, "The places of the doubling list"), s = say(), f = x => x.toLocaleString("en-US");
      const draw = n => { let cap = 4, copies = 0; for (let i = 1; i <= n; i++) if (i > cap) { copies += cap; cap *= 2; } const one = n * (n - 1) / 2, w = 408 / cap; g.clear(); g.add("rect", { x: 6, y: 14, width: 408, height: 30, class: "empty" }); g.add("rect", { x: 6, y: 14, width: n * w, height: 30, class: "db" }); if (cap <= 64) for (let i = 1; i < cap; i++) g.add("line", { x1: 6 + i * w, x2: 6 + i * w, y1: 14, y2: 44, class: "thin" }); o.replaceChildren(box("ok", "Double when full", P(`${f(copies)} items copied`), P(`${f(cap)} places, ${f(cap - n)} of them free`)), box(one > 4 * n ? "bad" : "", "One more place each time", P(`${f(one)} items copied`), P(`${f(n)} places, none of them free`))); s.textContent = n < 5 ? "So far, the first list had room for everything." : `Doubling copied about ${(copies / n).toFixed(1)} items for each item that was added. The other way copied about ${((n - 1) / 2).toFixed(1)}.`; };
      b.append(range("Items:", 1, 1000, 5, draw, f), g, o, s); draw(5);
    } };

  S.walk = { at: [3, 4], title: "Walk along the links", intro: "Seven nodes, each one knows only the next. Choose a position and go there. Then add a new first node.",
    run(b) {
      let L = ["Ana", "Ben", "Cleo", "Dan", "Eva", "Fay", "Gus"], at = -1, want = 4; const o = el("div", "nodes"), s = say(); const draw = () => o.replaceChildren(...L.flatMap((x, i) => { const d = el("span", "node" + (i === at ? " now" : i < at ? " seen" : ""), x); return [d, el("span", "link", i < L.length - 1 ? "→" : "→ end")]; }));
      const r = range("Position:", 0, 6, 4, v => { want = v; at = -1; draw(); s.textContent = `Go to position ${v}. The list knows only the first node.`; });
      b.append(r, row(btn("One step", () => { if (at < want) at++; draw(); s.textContent = at === want ? `Position ${want} is ${L[want]}. You visited ${plural(want + 1, "node")}. An array would need one jump.` : `At position ${at}. This node says where the next one is.`; }, "btn"), btn("Add a new first node", () => { if (L.length > 11) L = L.slice(1, 8); L = ["New", ...L]; at = -1; draw(); s.textContent = "One new node, and it points to the old first one. No other node moved or changed. But now each old node has another position."; }, "btn alt")), o, s); draw(); s.textContent = "Go to position 4. The list knows only the first node.";
    } };

  S.undo = { at: [3, 5], title: "Undo and Redo with two stacks", intro: "Do some actions, then undo and redo them. Watch what happens to the second stack when you do something new after an Undo.",
    run(b) {
      const names = ["type “Hello”", "make it bold", "type “world”", "add a link", "change the color", "delete a line"]; let U = [], R = [], n = 0; const o = el("div", "cols"), s = say(), pile = (t, a) => { const x = box("", t); if (!a.length) x.append(P("empty", "small")); [...a].reverse().forEach((k, i) => x.append(P((i ? "" : "top: ") + k, "plate"))); return x; };
      const draw = t => { o.replaceChildren(pile("For Undo", U), pile("For Redo", R)); undo.disabled = !U.length; redo.disabled = !R.length; act.disabled = U.length > 6; s.textContent = t; };
      const act = btn("Do something", () => { const x = names[n++ % names.length], had = R.length; U.push(x); R = []; draw(`You did: ${x}. ` + (had ? "The Redo stack is empty now, because the old steps no longer fit." : "It is on top of the Undo stack.")); }, "btn"), undo = btn("Undo", () => { const x = U.pop(); R.push(x); draw(`Undone: ${x}. It moved to the Redo stack.`); }, "btn alt"), redo = btn("Redo", () => { const x = R.pop(); U.push(x); draw(`Done again: ${x}.`); }, "btn alt");
      b.append(row(act, undo, redo), o, s); draw("Nothing has been done yet.");
    } };

  S.ring = { at: [3, 6], title: "A queue in a circle", intro: "The queue has six places. Add jobs and take them out. Watch how the front and the next free place go around.",
    run(b) {
      let A, h, t, n, id; const g = svg(420, 230, "Six places in a circle"), s = say(), pos = (i, r) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [210 + r * Math.cos(a), 115 + r * .82 * Math.sin(a)]; };
      const draw = m => { g.clear(); A.forEach((v, i) => { const [x, y] = pos(i, 78); g.add("rect", { x: x - 26, y: y - 17, width: 52, height: 34, class: v ? "warnfill" : "empty" }); if (v) g.add("text", { x, y: y + 5, "text-anchor": "middle", class: "ink bold" }, v); const side = i === 0 || i === 3 ? 0 : i < 3 ? 1 : -1, L = [i === h && n ? "front" : "", i === t && n < 6 ? "next free" : ""].filter(Boolean).join(", "); g.add("text", side ? { x: x + side * 32, y: y + 5, "text-anchor": side > 0 ? "start" : "end", class: "soft" } : { x, y: i ? y + 32 : y - 23, "text-anchor": "middle", class: "soft" }, `${i}${L ? ": " + L : ""}`); }); add.disabled = n === 6; take.disabled = !n; s.textContent = m; };
      const add = btn("Add a job", () => { const v = "J" + id++, w = t; A[t] = v; t = (t + 1) % 6; n++; draw(`${v} went into place ${w}. ` + (w === 5 ? "After place 5 comes place 0 again." : n === 6 ? "Now the queue is full." : "")); }, "btn"), take = btn("Take the next job", () => { const v = A[h], w = h; A[h] = null; h = (h + 1) % 6; n--; draw(`${v} left from place ${w}. No other job moved.` + (n ? ` The next one is ${A[h]}.` : " The queue is empty.")); }, "btn alt");
      const again = () => { A = Array(6).fill(null); h = t = n = 0; id = 1; draw("The queue is empty."); }; b.append(row(add, take, btn("Start again", again, "btn alt")), g, s); again();
    } };

  S.buckets = { at: [3, 7], title: "Where does the key go?", intro: "Add names to a table with 8 buckets and see where they land. Then try a bad calculation, and compare the longest bucket.", tip: "The first calculation is a simplified one, made for this page. .NET uses a better one. The table grows when more than three quarters of its buckets would be used on average.",
    run(b) {
      const N = ["ana", "ben", "chloe", "dan", "eva", "fay", "gus", "hana", "ivan", "jana", "kim", "leo", "mia", "noah"], H = { good: k => [...k].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 1000003, 7), first: k => k.charCodeAt(0) < 105 ? 1000 : 2000, same: () => 42 }; let how = "good", n = 0; const o = el("div", "buckets"), s = say();
      const draw = () => { let m = 8; while (n > m * .75) m *= 2; const B = Array.from({ length: m }, () => []); N.slice(0, n).forEach(k => B[H[how](k) % m].push(k)); const k = N[n - 1]; o.replaceChildren(...B.map((x, i) => { const r = el("div", "bk" + (x.includes(k) ? " now" : "")); r.append(el("b", "", String(i)), el("span", "", x.join(", "))); return r; })); const long = Math.max(...B.map(x => x.length)); add.disabled = n >= N.length; s.textContent = !n ? "The table is empty." : `“${k}” has the hash code ${H[how](k).toLocaleString("en-US")}. ${H[how](k).toLocaleString("en-US")} % ${m} = ${H[how](k) % m}. The longest bucket holds ${plural(long, "name")}.` + (n === 7 ? " The table was too full, so it now has 16 buckets, and every name has a new place." : "") + (n === 13 ? " It grew again, to 32 buckets." : ""); };
      const add = btn("Add a name", () => { n++; draw(); }, "btn"); b.append(row(pick("Calculation:", [["good", "uses all letters"], ["first", "only two different results"], ["same", "always 42"]], v => { how = v; draw(); })), row(add, btn("Add all", () => { n = N.length; draw(); }, "btn alt"), btn("Start again", () => { n = 0; draw(); }, "btn alt")), o, s); draw();
    } };

  S.choose = { at: [3, 8], title: "Choose a structure", intro: "Which one fits best?",
    run: sorter([["l", "List"], ["d", "Dictionary"], ["h", "HashSet"], ["s", "Stack"], ["q", "Queue"]], [
      ["The lines of an order, shown in the order in which they were added.", "l", "Things in order, read from start to end: that is a list.", { d: "There is no key that you look up.", h: "A set does not promise an order.", s: "You want to show all lines, not take the newest one off.", q: "Nothing is taken out." }],
      ["The price for each product code.", "d", "The code is the key, and the price is the value.", { l: "You would have to search the list for each code.", h: "A set can say that a code exists, but it has no price.", s: "The newest price is not the question.", q: "The oldest price is not the question." }],
      ["The e-mail addresses that no longer want to get mail.", "h", "Before each mail, one question: is this address in here?", { l: "It works, but each check looks through the whole list.", d: "Nothing belongs to the address. Only the address itself matters.", s: "The order does not matter.", q: "The order does not matter." }],
      ["The moves of a chess player, who may take them back.", "s", "The last move is taken back first.", { l: "Possible, but a stack says more clearly what may happen.", d: "There is no key to look up.", h: "The order is important, and the same move can happen twice.", q: "A queue would take back the first move of the game." }],
      ["Pictures that wait until they are made smaller.", "q", "They should be handled in the order of arrival.", { l: "Taking from the front of a list moves all the others.", d: "There is no key to look up.", h: "You need to know which one is next.", s: "The first picture might wait very long, because newer ones go first." }]]) };

  S.findtask = { at: [3, 9], title: "Which tasks match?", intro: "Type some words. A task matches when every word that you typed is a whole word of its title.",
    run(b) {
      const T = ["Fix login bug", "Login page: new design", "Write the bug report", "Update the blog", "Call Ana about the login"], W = x => [...new Set(x.toLowerCase().split(/[ \t,.!?:;()"-]+/).filter(Boolean))], ul = el("ul", "pipe"), s = say(), l = el("label"), i = el("input"); i.type = "text"; i.value = "bug login"; i.size = 18; i.autocomplete = "off"; l.append("Search: ", i);
      const draw = () => { const w = W(i.value); let n = 0; ul.replaceChildren(...T.map(t => { const h = W(t), miss = w.filter(x => !h.includes(x)), ok = !miss.length; n += ok; const li = el("li", "step" + (ok ? " hot" : "")); li.append(el("span", "grow", t), el("span", "small", ok ? w.length ? "all words are there" : "" : `missing: ${miss.join(", ")}`)); return li; })); s.textContent = !w.length ? "Without words, every task is shown." : `Wanted: { ${w.join(", ")} }. ${plural(n, "task")} ${n === 1 ? "matches" : "match"}.`; };
      i.oninput = draw; b.append(row(l), row(...["LOGIN", "log", "the bug", "holiday", ""].map(x => btn(x || "(nothing)", () => { i.value = x; draw(); }, "mini"))), ul, s); draw();
    } };

  S.flood = { at: [3, 10], title: "A small request, a lot of work", intro: "Choose how many form fields a request has. Compare normal names with names that all collide. Then switch on the limit.", tip: "The times assume 100 million comparisons in a second. Real servers differ, but the shape stays the same.",
    run(b) {
      const N = [10, 100, 1000, 5000, 20000, 50000, 100000, 200000]; let v = 5, lim = false; const o = el("div", "cols"), s = say(), f = x => Math.round(x).toLocaleString("en-US"), time = c => { const t = c / 1e8; return t < .01 ? "less than 0.01 seconds" : t < 1 ? `about ${t.toFixed(2)} seconds` : `about ${f(t)} seconds`; };
      const draw = () => { const n = N[v], no = lim && n > 1000; if (no) { o.replaceChildren(box("ok", "Normal names", P("refused")), box("ok", "Colliding names", P("refused"))); s.className = "say ok"; s.textContent = `${f(n)} fields are more than 1,000. The server says no before it does any work.`; return; } const c = n * (n - 1) / 2; o.replaceChildren(box("ok", "Normal names", P(`about ${f(n)} steps`), P(time(n))), box(c > 1e8 ? "bad" : "ok", "Colliding names", P(`${f(c)} comparisons`), P(time(c)))); s.className = "say " + (c > 1e8 ? "bad" : "ok"); s.textContent = c > 1e8 ? "One request keeps a processor busy, and the attacker can send many of them." : "Even in the worst case, this is quick."; };
      b.append(range("Form fields:", 0, N.length - 1, 5, x => { v = x; draw(); }, x => f(N[x])), check(" Accept at most 1,000 fields", false, x => { lim = x; draw(); }), o, s); draw();
    } };

  /* ---------- chapter 4 ---------- */
  const treeAt = (g, n, y, lo, hi, put, link) => { if (!n) return; const x = (lo + hi) / 2; [[n.l, lo, x], [n.r, x, hi]].forEach(([k, a, c]) => { if (k) { link(x, y, (a + c) / 2, y + 44); treeAt(g, k, y + 44, a, c, put, link); } }); put(n, x, y); };
  const disc = (g, x, y, t, cl) => { g.add("circle", { cx: x, cy: y, r: 15, class: cl }); g.add("text", { x, y: y + 5, "text-anchor": "middle", class: cl === "stale" ? "bold w" : cl === "warnfill" ? "bold ink" : "bold" }, t); };
  const RP = { design: [42, 80], build: [146, 80], test: [256, 32], docs: [256, 128], deploy: [366, 80] };
  const net = (g, edges, cls = {}, pos = RP) => { g.clear(); edges.forEach(([a, b, bad]) => { let [x1, y1] = pos[a], [x2, y2] = pos[b]; const dx = x2 - x1, dy = y2 - y1, t = Math.min(40 / (Math.abs(dx) || .01), 18 / (Math.abs(dy) || .01)); if (bad) { const my = 158; g.add("polyline", { points: `${x1},${y1 + 18} ${x1},${my} ${x2},${my} ${x2},${y2 + 20}`, class: "badline" }); g.add("polygon", { points: `${x2},${y2 + 18} ${x2 - 6},${y2 + 28} ${x2 + 6},${y2 + 28}`, class: "badhead" }); return; } x1 += dx * t; y1 += dy * t; x2 -= dx * t; y2 -= dy * t; const w = Math.atan2(dy, dx); g.add("line", { x1, y1, x2: x2 - 6 * Math.cos(w), y2: y2 - 6 * Math.sin(w), class: "axis" }); g.add("polygon", { points: `${x2},${y2} ${[.45, -.45].map(d => `${x2 - 10 * Math.cos(w + d)},${y2 - 10 * Math.sin(w + d)}`).join(" ")}`, class: "axisfill" }); }); Object.entries(pos).forEach(([k, [x, y]]) => { const c = cls[k] || "empty"; g.add("rect", { x: x - 40, y: y - 18, width: 80, height: 36, class: c }); g.add("text", { x, y: y + 5, "text-anchor": "middle", class: c === "stale" ? "bold w" : c === "warnfill" ? "bold ink" : "bold" }, k); }); };
  const PLAN = [["design", "build"], ["build", "test"], ["build", "docs"], ["test", "deploy"], ["docs", "deploy"]];

  S.calls = { at: [4, 1], title: "Watch the calls wait", intro: "Choose a number and go step by step. First the calls pile up. Then the answers come back.",
    run(b) {
      let n = 4, k = 0; const o = el("div"), s = say(), fact = x => x <= 1 ? 1 : x * fact(x - 1);
      const draw = () => { const up = Math.min(k, n), ret = Math.max(0, k - n); o.replaceChildren(); for (let v = ret ? ret + 1 : n - up + 1; v <= n; v++) o.append(P(`Factorial(${v})  ` + (v === 1 ? "knows the answer: 1" : ret && v === ret + 1 ? `gets ${fact(v - 1)}, so ${v} × ${fact(v - 1)} = ${fact(v)}` : `waits for Factorial(${v - 1})`), "plate")); if (!o.children.length) o.append(P(k ? "The stack is empty." : "No call yet.", "small")); go.disabled = k > 2 * n - 1; s.textContent = k === 0 ? `Call Factorial(${n}).` : k < n ? `${plural(k, "call")} on the stack. The top one asks for a smaller factorial.` : k === n ? `${plural(k, "call")} on the stack. This is the deepest point: Factorial(1) needs no other call.` : ret < n ? `Factorial(${ret}) gave back ${fact(ret)} and left the stack.` : `Done: ${n}! = ${fact(n)}. It took ${plural(n, "call")}.`; };
      const go = btn("Next step", () => { k++; draw(); }, "btn"); b.append(range("Factorial of", 1, 7, 4, v => { n = v; k = 0; draw(); }), row(go, btn("Start again", () => { k = 0; draw(); }, "btn alt")), o, s); draw();
    } };

  S.fibcalls = { at: [4, 2], title: "How many calls?", intro: "Choose a Fibonacci number. The first method calculates everything again. The second one keeps its answers.", tip: "The time assumes 200 million simple calls in a second. Real computers differ.",
    run(b) {
      const o = el("div", "cols"), s = say(), f = x => x.toLocaleString("en-US"), F = [0, 1], C = [1, 1]; for (let i = 2; i <= 60; i++) { F[i] = F[i - 1] + F[i - 2]; C[i] = 1 + C[i - 1] + C[i - 2]; }
      const time = c => { const t = c / 2e8; return t < .01 ? "less than 0.01 seconds" : t < 120 ? `about ${t < 10 ? t.toFixed(2) : Math.round(t)} seconds` : t < 7200 ? `about ${Math.round(t / 60)} minutes` : `about ${Math.round(t / 3600)} hours`; };
      const draw = n => { const m = n < 2 ? 1 : 2 * n - 1; o.replaceChildren(box(C[n] > 1e7 ? "bad" : "", "Calculate again", P(`${f(C[n])} calls`), P(time(C[n]))), box("ok", "Keep the answers", P(`${plural(m, "call")}`), P(time(m)))); s.textContent = `Fibonacci number ${n} is ${f(F[n])}. ` + (n > 5 ? `One step further, the first method needs about 1.6 times as many calls. The second needs 2 more.` : "For small numbers, both are quick."); };
      b.append(range("Number:", 0, 60, 5, draw), o, s); draw(5);
    } };

  S.bst = { at: [4, 3], title: "Build a search tree", intro: "Add numbers one by one and watch the path that each one takes. Then load the numbers in sorted order.",
    run(b) {
      const MIX = [50, 30, 70, 20, 40, 60, 80, 35, 65], SORT = [20, 30, 40, 50, 60]; let root, path, last, wait; const g = svg(420, 226, "A search tree"), s = say();
      const depth = n => n ? 1 + Math.max(depth(n.l), depth(n.r)) : 0, count = n => n ? 1 + count(n.l) + count(n.r) : 0;
      const draw = t => { g.clear(); if (!root) g.add("text", { x: 210, y: 100, "text-anchor": "middle", class: "soft" }, "The tree is empty."); treeAt(g, root, 24, 0, 420, (n, x, y) => disc(g, x, y, n.v, n.v === last ? "stale" : path.includes(n.v) ? "warnfill" : "empty"), (a, c, d, e) => g.add("line", { x1: a, y1: c, x2: d, y2: e, class: "axis" })); add.disabled = !wait.length; s.textContent = t; };
      const put = v => { path = []; last = v; if (!root) { root = { v }; return; } let n = root; while (true) { path.push(n.v); const k = v < n.v ? "l" : "r"; if (!n[k]) { n[k] = { v }; return; } n = n[k]; } };
      const find = v => { path = []; last = null; let n = root; while (n) { if (n.v === v) { last = v; break; } path.push(n.v); n = v < n.v ? n.l : n.r; } draw(last === v ? `${v} was found with ${plural(path.length + 1, "comparison")}.` : `${v} is not in the tree. ${plural(path.length, "comparison")} showed that.`); };
      const load = L => { root = null; path = []; last = null; wait = [...L]; draw(`Waiting: ${wait.join(", ")}.`); }; const add = btn("Add the next number", () => { const v = wait.shift(); put(v); draw(`${v} ` + (path.length ? `was compared with ${path.join(", ")}` : "is the root") + `. The tree has ${plural(count(root), "number")} on ${plural(depth(root), "level")}.` + (!wait.length && depth(root) === count(root) && depth(root) > 2 ? " It is just a line." : "")); }, "btn");
      b.append(row(add, btn("Search for 60", () => find(60), "btn alt"), btn("Search for 25", () => find(25), "btn alt")), row(btn("Mixed numbers", () => load(MIX), "mini"), btn("Sorted numbers", () => load(SORT), "mini")), g, s); load(MIX); add.click(); add.click(); add.click();
    } };

  S.heap = { at: [4, 4], title: "A heap at work", intro: "Add patients with a number for the urgency, where 1 is the most urgent. Then call the next patient. Watch the way that a number takes.",
    run(b) {
      const N = [5, 3, 8, 1, 9, 2, 7, 4, 6, 1]; let A = [], n = 0; const g = svg(420, 180, "A heap"), s = say();
      const draw = (t, hot = []) => { g.clear(); if (!A.length) g.add("text", { x: 210, y: 80, "text-anchor": "middle", class: "soft" }, "Nobody is waiting."); const node = i => i < A.length ? { v: A[i], i, l: node(2 * i + 1), r: node(2 * i + 2) } : null; treeAt(g, node(0), 24, 0, 420, (k, x, y) => disc(g, x, y, k.v, k.i === hot[0] ? "stale" : hot.includes(k.i) ? "warnfill" : "empty"), (a, c, d, e) => g.add("line", { x1: a, y1: c, x2: d, y2: e, class: "axis" })); add.disabled = A.length > 9; pop.disabled = !A.length; s.textContent = t + (A.length ? ` As an array: ${A.join(", ")}.` : ""); };
      const add = btn("Add a patient", () => { const v = N[n++ % N.length]; A.push(v); let i = A.length - 1; const way = [i]; while (i > 0 && A[i] < A[(i - 1) >> 1]) { const p = (i - 1) >> 1; [A[i], A[p]] = [A[p], A[i]]; i = p; way.unshift(i); } draw(`${v} was added at the bottom and moved up ${plural(way.length - 1, "level")}.`, way); }, "btn");
      const pop = btn("Call the next patient", () => { const t = A[0], l = A.pop(); if (!A.length) { draw(`Patient ${t} was called.`); return; } A[0] = l; let i = 0; const way = [0]; while (true) { let c = 2 * i + 1; if (c >= A.length) break; if (c + 1 < A.length && A[c + 1] < A[c]) c++; if (A[i] <= A[c]) break; [A[i], A[c]] = [A[c], A[i]]; i = c; way.unshift(i); } draw(`${t} was called. The last one, ${l}, went to the top and sank ${plural(way.length - 1, "level")}.`, way); }, "btn alt");
      b.append(row(add, pop), g, s); [1, 2, 3, 4].forEach(() => add.click());
    } };

  S.explore = { at: [4, 5], title: "Search like a ring of water", intro: "Find the shortest way from Design to another node. Visit the nodes step by step.",
    run(b) {
      let goal = "deploy", q, from, done, end; const g = svg(420, 166, "The release plan as a graph"), s = say();
      const draw = t => { const c = {}; done.forEach(x => { c[x] = "warnfill"; }); if (end) end.forEach(x => { c[x] = "stale"; }); net(g, PLAN, c); go.disabled = !!end; s.textContent = t + (end ? "" : ` In the queue: ${q.join(", ") || "nothing"}.`); };
      const again = () => { q = ["design"]; from = { design: null }; done = []; end = null; draw(`Looking for ${goal}.`); }, go = btn("Visit the next node", () => { const n = q.shift(); done.push(n); if (n === goal) { end = []; for (let x = n; x; x = from[x]) end.unshift(x); draw(`Found ${goal}: ${end.join(" → ")}. ${plural(end.length - 1, "arrow")}.`); return; } const add = [], old = []; PLAN.filter(e => e[0] === n).forEach(([, t]) => { if (t in from) old.push(t); else { from[t] = n; q.push(t); add.push(t); } }); draw(`Visited ${n}.` + (add.length ? ` New: ${add.join(", ")}.` : "") + (old.length ? ` ${old.join(", ")} was seen already.` : "")); }, "btn");
      b.append(row(pick("Goal:", [["deploy", "deploy"], ["docs", "docs"], ["test", "test"]], v => { goal = v; again(); })), row(go, btn("Start again", again, "btn alt")), g, s); again();
    } };

  S.order4 = { at: [4, 6], title: "Find an order", intro: "Select a task that is ready. Then add the bad rule and try again.",
    run(b) {
      let done, bad = false; const g = svg(420, 170, "The release plan"), r = el("div", "row2"), s = say(), names = Object.keys(RP);
      const draw = t => { const E = bad ? [...PLAN, ["deploy", "build", 1]] : PLAN, W = n => E.filter(e => e[1] === n && !done.includes(e[0])).map(e => e[0]), c = {}; names.forEach(n => { c[n] = done.includes(n) ? "stale" : W(n).length ? "empty" : "warnfill"; }); net(g, E, c); r.replaceChildren(...names.filter(n => !done.includes(n)).map(n => btn(n, () => { const w = W(n); if (w.length) draw(`${n} still waits for ${w.join(" and ")}.`); else { done.push(n); draw(`${n} is done.`); } }, "mini"))); const left = names.filter(n => !done.includes(n)); let x = t; if (!left.length) x = `A good order: ${done.join(", ")}.`; else if (left.every(n => W(n).length)) x = `${t} Now ${left.join(", ")} are left, and each of them waits for another one. There is a circle: build → test → deploy → build.`; s.textContent = x; };
      const again = () => { done = []; draw("Yellow tasks are ready."); }; b.append(check(" Add the rule “build waits for deploy”", false, v => { bad = v; again(); }), g, r, row(btn("Start again", again, "btn alt")), s); again();
    } };

  S.halves = { at: [4, 7], title: "Find a number, half by half", intro: "Choose a number to look for. Each step looks at the middle of what is left.",
    run(b) {
      const A = [3, 8, 12, 19, 27, 31, 45, 52, 60, 77, 81, 90, 94, 99]; let want = 31, lo, hi, n, hit; const g = svg(420, 60, "Fourteen sorted numbers"), s = say();
      const draw = (t, mid = -1) => { g.clear(); A.forEach((v, i) => { const x = 4 + i * 29.5, c = i === hit ? "stale" : i === mid ? "warnfill" : i < lo || i > hi ? "hit" : "empty"; g.add("rect", { x, y: 14, width: 28, height: 34, class: c }); g.add("text", { x: x + 14, y: 36, "text-anchor": "middle", class: c === "stale" ? "bold w" : c === "warnfill" ? "bold ink" : c === "hit" ? "soft" : "bold" }, v); }); go.disabled = hit >= 0 || lo > hi; s.textContent = t; };
      const again = () => { lo = 0; hi = A.length - 1; n = 0; hit = -1; draw(`Looking for ${want}. All 14 places are possible.`); }, go = btn("Look at the middle", () => { const m = lo + ((hi - lo) >> 1); n++; if (A[m] === want) { hit = m; draw(`${want} was found in ${plural(n, "step")}.`); return; } const small = A[m] < want; if (small) lo = m + 1; else hi = m - 1; draw(`${A[m]} is too ${small ? "small" : "large"}, so the ${small ? "left" : "right"} part is out. ` + (lo > hi ? `Nothing is left: ${want} is not there. That took ${plural(n, "step")}.` : `${plural(hi - lo + 1, "place")} left.`), m); }, "btn");
      b.append(row(pick("Look for:", [[31, "31"], [99, "99"], [3, "3"], [50, "50 (not there)"]], v => { want = +v; again(); })), row(go, btn("Start again", again, "btn alt")), g, s); again();
    } };

  S.sorts = { at: [4, 8], title: "Two ways to sort", intro: "Compare how often each method looks at two numbers and decides which one is smaller. Change the number of items and their first order.",
    run(b) {
      let n = 16, how = "mixed"; const o = el("div", "bars"), s = say(), f = x => x.toLocaleString("en-US");
      const data = () => { let z = 7; const a = Array.from({ length: n }, (_, i) => i); if (how === "back") return a.reverse(); if (how === "mixed") for (let i = n - 1; i > 0; i--) { z = z * 16807 % 2147483647; const j = z % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const ins = a => { let c = 0; a = [...a]; for (let i = 1; i < a.length; i++) { const v = a[i]; let j = i - 1; while (j >= 0) { c++; if (a[j] <= v) break; a[j + 1] = a[j--]; } a[j + 1] = v; } return c; }, mer = a => { let c = 0; const m = x => { if (x.length < 2) return x; const h = x.length >> 1, l = m(x.slice(0, h)), r = m(x.slice(h)), y = []; let i = 0, j = 0; while (i < l.length && j < r.length) { c++; y.push(l[i] <= r[j] ? l[i++] : r[j++]); } return y.concat(l.slice(i), r.slice(j)); }; m(a); return c; };
      const draw = () => { const a = data(), x = [["Insertion sort", ins(a)], ["Merge sort", mer(a)]], top = Math.max(...x.map(k => k[1])), low = Math.min(...x.map(k => k[1])); o.replaceChildren(...x.map(([t, c]) => { const r = el("div", "br" + (c === low ? " win" : "")), i = el("i"); i.style.width = Math.max(1, 100 * c / top) + "%"; r.append(el("span", "", `${t}: ${f(c)} comparisons`), i); return r; })); s.textContent = how === "sorted" ? "Sorted already: insertion sort looks at each number once and is done." : x[0][1] > x[1][1] ? `Insertion sort needs ${(x[0][1] / x[1][1]).toFixed(1)} times as many comparisons.` : "For so few items, insertion sort is not worse."; };
      b.append(range("Items:", 4, 1000, 16, v => { n = v; draw(); }, f), row(pick("First order:", [["mixed", "mixed"], ["sorted", "sorted already"], ["back", "largest first"]], v => { how = v; draw(); })), o, s); draw();
    } };

  S.coins = { at: [4, 9], title: "Fill the table", intro: "Choose a set of coins. Fill the table from 0 on, and compare it with the greedy plan.",
    run(b) {
      const SETS = [[1, 3, 4], [1, 5, 8], [2, 5]]; let c = SETS[0], n; const t = el("div", "nodes"), s = say(), best = [], last = [];
      const greedy = a => { let k = 0; [...c].reverse().forEach(x => { k += Math.floor(a / x); a %= x; }); return a ? null : k; }, way = a => { const w = []; while (a) { w.push(last[a]); a -= last[a]; } return w.join(" + "); };
      const draw = m => { t.replaceChildren(...best.slice(0, n + 1).map((v, a) => el("span", "node" + (a === n ? " now" : ""), `${a}: ${v == null ? "–" : v}`))); go.disabled = n >= 12; s.textContent = m; };
      const again = () => { best.length = last.length = 0; best[0] = 0; for (let a = 1; a <= 12; a++) { best[a] = null; c.forEach(x => { if (x <= a && best[a - x] != null && (best[a] == null || best[a - x] + 1 < best[a])) { best[a] = best[a - x] + 1; last[a] = x; } }); } n = 0; draw("The amount 0 needs 0 coins."); };
      const go = btn("Next amount", () => { n++; const tr = c.filter(x => x <= n && best[n - x] != null).map(x => `${x} and the answer for ${n - x}`), g = greedy(n); draw(best[n] == null ? `${n} cannot be paid with these coins.` : `${n}: take ${tr.join(", or ")}. Best: ${way(n)}, so ${plural(best[n], "coin")}.` + (g !== best[n] ? ` The greedy plan ${g == null ? "finds no way" : `needs ${g}`}.` : "")); }, "btn");
      b.append(row(pick("Coins:", SETS.map((x, i) => [i, x.join(", ")]), v => { c = SETS[v]; again(); })), row(go, btn("Start again", again, "btn alt")), t, s); again();
    } };

  S.waits = { at: [4, 10], title: "May this task wait for that one?", intro: "Choose two tasks. The page looks for a way that already leads from the first task to the second.", tip: "The arrows mean “must be done before”.",
    run(b) {
      let E, a = "build", w = "deploy"; const names = Object.keys(RP), g = svg(420, 166, "The release plan"), s = say(), opt = names.map(n => [n, n]);
      const path = (x, y) => { const from = { [x]: null }, q = [x]; while (q.length) { const n = q.shift(); if (n === y) { const p = []; for (let k = n; k; k = from[k]) p.unshift(k); return p; } E.filter(e => e[0] === n).forEach(([, t]) => { if (!(t in from)) { from[t] = n; q.push(t); } }); } return null; };
      const draw = (t, p = [], c = "") => { net(g, E, Object.fromEntries(p.map(x => [x, "warnfill"]))); s.className = "say " + c; s.textContent = t; };
      const ask = btn("Add the arrow", () => { if (a === w) return draw(`${a} cannot wait for itself.`, [a], "bad"); if (E.some(e => e[0] === w && e[1] === a)) return draw(`${a} already waits for ${w}.`, [a, w]); const p = path(a, w); if (p) return draw(`Refused. There is a way already: ${p.join(" → ")}. The new arrow ${w} → ${a} would close the circle.`, p, "bad"); E.push([w, a]); draw(`Added: ${a} waits for ${w}. No way led from ${a} to ${w}, so there is no circle.`, [a, w], "ok"); }, "btn");
      const again = () => { E = PLAN.map(e => [...e]); draw("Choose two tasks and add an arrow."); }; b.append(row(pick("Task:", opt, v => { a = v; }, a), pick("waits for:", opt, v => { w = v; }, w)), row(ask, btn("Start again", again, "btn alt")), g, s); again();
    } };

  S.leftpad = { at: [4, 11], title: "Take one package away", intro: "The arrows mean “needs”. Choose a package that disappears, and see what breaks.", tip: "A small, simplified example. Real projects often have hundreds of packages.",
    run(b) {
      const pos = { app: [46, 80], "build tool": [160, 32], charts: [160, 128], lines: [270, 80], "left-pad": [374, 32], colors: [374, 128] }, E = [["app", "build tool"], ["app", "charts"], ["build tool", "lines"], ["lines", "left-pad"], ["charts", "colors"], ["charts", "lines"]], g = svg(420, 166, "Packages that need each other"), s = say();
      const draw = x => { const hit = new Set([x]); let more = true; while (more) { more = false; E.forEach(([a, c]) => { if (hit.has(c) && !hit.has(a)) { hit.add(a); more = true; } }); } const c = {}; hit.forEach(k => { c[k] = "warnfill"; }); c[x] = "stale"; net(g, E, c, pos); hit.delete(x); s.textContent = hit.size ? `${x} is gone. It breaks: ${[...hit].join(", ")}. ` + (E.some(e => e[0] === "app" && e[1] === x) ? "The app uses it directly." : "The app does not even name it in its own list.") : `Nothing else needs ${x}.`; };
      b.append(row(pick("Gone:", Object.keys(pos).reverse().map(k => [k, k]), draw, "left-pad")), g, s); draw("left-pad");
    } };

  /* ---------- chapter 5 ---------- */
  S.worth = { at: [5, 1], title: "Is it worth your time?", intro: "Four slow places in a shop. Decide for each one.",
    run: sorter([["y", "Improve it"], ["n", "Leave it"]], [
      ["The search in the shop compares each word with all 200,000 articles. It runs on each letter that a customer types.", "y", "Large data, many calls, and people are waiting.", { n: "It runs very often, and the list of articles will grow." }],
      ["Once a night, a report takes 40 seconds. It is read the next morning.", "n", "It is rare, and nobody waits for it. Look again if it grows to hours.", { y: "Who would notice? The report is ready long before anybody reads it." }],
      ["A menu sorts its nine entries with a slow sort.", "n", "Nine entries take almost no time, and there will hardly be 9,000.", { y: "The amount is small and stays small." }],
      ["Each order is compared with all earlier orders. Today there are 3,000. Each month there are 2,000 more.", "y", "The work grows with the square of the orders. Today it is quick, next year it is not.", { n: "Think about next year: 27,000 orders, 9 times as many, and about 81 times the work in total." }]]) };

  const SH = [["O(1)", () => 1], ["O(log n)", n => Math.max(1, Math.log2(n))], ["O(n)", n => n], ["O(n log n)", n => n * Math.max(1, Math.log2(n))], ["O(n²)", n => n * n], ["O(2ⁿ)", n => 2 ** n]], big = x => x < 1e6 ? Math.round(x).toLocaleString("en-US") : x < 1e9 ? (x / 1e6).toFixed(x < 1e7 ? 1 : 0) + " million" : x < 1e12 ? (x / 1e9).toFixed(x < 1e10 ? 1 : 0) + " billion" : x < 1e15 ? (x / 1e12).toFixed(x < 1e13 ? 1 : 0) + " trillion" : "a number with " + (Number.isFinite(x) ? Math.floor(Math.log10(x)) + 1 : "more than 300") + " digits";
  S.shapes = { at: [5, 2], title: "Watch the steps grow", intro: "Move the size n and compare the steps. The bars share one scale, so the longest one is always full.",
    run(b) {
      const o = el("div", "bars"), s = say(), F = SH.slice(0, 5), nm = ["once", "halve", "each", "each × halve", "each × each"];
      const draw = v => { const n = 2 ** v, x = F.map(f => f[1](n)), top = Math.max(...x); o.replaceChildren(...x.map((c, i) => { const r = el("div", "br" + (i === 4 ? " win" : "")), k = el("i"); k.style.width = Math.max(.6, 100 * c / top) + "%"; r.append(el("span", "", `${nm[i]}: ${big(c)}`), k); return r; })); s.textContent = n < 5 ? "For such a small n, the bars are close together." : `For ${n.toLocaleString("en-US")} items, “each × each” does ${big(n)} times the work of “each”.`; };
      b.append(range("n =", 1, 20, 4, draw, v => (2 ** v).toLocaleString("en-US")), o, s); draw(4);
    } };

  S.dominant = { at: [5, 3], title: "Which part counts?", intro: "The steps of this method are 3n² + 5n + 20. See how much each part adds when n grows.",
    run(b) {
      const g = svg(420, 74, "The three parts of the sum"), s = say(), N = [1, 2, 5, 10, 20, 50, 100, 1000, 10000];
      const draw = v => { const n = N[v], p = [3 * n * n, 5 * n, 20], t = p[0] + p[1] + p[2]; g.clear(); let x = 6; p.forEach((c, i) => { const w = 408 * c / t; g.add("rect", { x, y: 10, width: w, height: 34, class: ["stale", "warnfill", "db"][i] }); x += w; }); g.add("text", { x: 6, y: 64, class: "soft" }, `3n² = ${p[0].toLocaleString("en-US")},  5n = ${p[1].toLocaleString("en-US")},  and 20`); s.textContent = `For n = ${n.toLocaleString("en-US")}, the part 3n² makes ${100 * p[0] / t > 99.9 ? "more than 99.9" : (100 * p[0] / t).toFixed(1)} percent of all steps.`; };
      const key = el("p", "key"); key.innerHTML = '<span><i class="stale"></i> 3n²</span> <span><i class="warnfill"></i> 5n</span> <span><i class="db"></i> 20</span>';
      b.append(range("n =", 0, N.length - 1, 1, draw, v => N[v].toLocaleString("en-US")), g, key, s); draw(1);
    } };

  S.howlong = { at: [5, 4], title: "How long would it take?", intro: "Choose a family and a size.", tip: "One step is taken as one billionth of a second. Real steps are often slower.",
    run(b) {
      let k = 4, v = 6; const o = el("p", "big"), s = say(), N = [10, 20, 30, 50, 100, 1000, 10000, 100000, 1e6, 1e7, 1e9];
      const t = x => { const q = x / 1e9; return !Number.isFinite(q) || q > 3.15e17 ? "longer than the age of the universe" : q < 1e-6 ? "less than a millionth of a second" : q < 1e-3 ? `${(q * 1e6).toFixed(0)} millionths of a second` : q < 1 ? `${(q * 1e3).toFixed(0)} thousandths of a second` : q < 120 ? `${q.toFixed(1)} seconds` : q < 7200 ? `${(q / 60).toFixed(0)} minutes` : q < 172800 ? `${(q / 3600).toFixed(0)} hours` : q < 6.3e7 ? `${(q / 86400).toFixed(0)} days` : `${Math.round(q / 3.156e7).toLocaleString("en-US")} years`; };
      const draw = () => { const n = N[v], c = SH[k][1](n), d = SH[k][1](2 * n); o.textContent = t(c); s.textContent = `${SH[k][0]} with ${n.toLocaleString("en-US")} items: ${big(c)} ${c === 1 ? "step" : "steps"}. With twice as many items: ${t(d)}.`; };
      b.append(row(pick("Family:", SH.map((x, i) => [i, x[0]]), x => { k = +x; draw(); }, 4)), range("n =", 0, N.length - 1, 6, x => { v = x; draw(); }, x => N[x].toLocaleString("en-US")), o, s); draw();
    } };

  S.loops = { at: [5, 5], title: "What does this loop cost?", intro: "Each line runs inside a loop over n items. What is the Big O of the whole loop?",
    run: sorter([["n", "O(n)"], ["g", "O(n log n)"], ["q", "O(n²)"]], [
      ["In the loop: seen.Add(item), where seen is a HashSet.", "n", "One question to a set is O(1) on average, and there are n of them.", { g: "Nothing is cut in half here.", q: "A set does not read all its items." }],
      ["In the loop: list.Insert(0, item).", "q", "All items in the list move one place, each time.", { n: "One line, but all the others have to move.", g: "The list does not cut anything in half." }],
      ["In the loop: Array.BinarySearch(prices, item.Price), where prices also has n entries.", "g", "n times a search with log n steps.", { n: "Each search needs log n steps, not one.", q: "Binary search does not read all prices." }],
      ["In the loop: another loop over the 12 months.", "n", "12 × n. The 12 does not grow.", { g: "12 is a constant, not a logarithm.", q: "The inner loop does not depend on n." }],
      ["In the loop: text += item.Name.", "q", "Each time, the whole text so far is copied.", { n: "It looks like one step, but the copy gets longer and longer.", g: "Nothing is cut in half here." }]]) };

  S.tradeoff = { at: [5, 6], title: "Is any number twice?", intro: "Choose the size of the list and the memory that is free. Which of the three ways fits?", tip: "Simple figures: a number needs 4 bytes, a set about 17 bytes for each number, and a comparison a billionth of a second.",
    run(b) {
      let v = 5, m = 2; const N = [100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8], M = [1, 16, 256, 4096], o = el("div", "cols"), s = say(), mb = x => x < 1024 ? "almost none" : x < 1048576 ? `${Math.round(x / 1024)} KB` : `${Math.round(x / 1048576).toLocaleString("en-US")} MB`, tm = q => q < .001 ? "less than 1 ms" : q < 1 ? `${Math.round(q * 1000)} ms` : q < 120 ? `${q.toFixed(1)} s` : q < 7200 ? `${Math.round(q / 60)} minutes` : `${Math.round(q / 86400 * 10) / 10} days`;
      const draw = () => { const n = N[v], room = M[m] * 1048576, W = [["Compare each pair", n * n / 2, 0], ["Sort the list itself", 5 * n * Math.log2(n), 0], ["Keep a set", 20 * n, 17 * n]], ok = W.map(w => w[2] <= room), best = W.map((w, i) => ok[i] ? w[1] : Infinity), win = best.indexOf(Math.min(...best)); o.replaceChildren(...W.map(([t, c, r], i) => box(!ok[i] ? "bad" : i === win ? "ok" : "", t, P("Time: " + tm(c / 1e9)), P("Extra memory: " + mb(r) + (ok[i] ? "" : ", too much"))))); s.textContent = `Quickest of those that fit: ${W[win][0].toLowerCase()}.` + (win === 1 ? " But it changes the order of the list." : ""); };
      b.append(range("Numbers in the list:", 0, 6, 5, x => { v = x; draw(); }, x => N[x].toLocaleString("en-US")), range("Free memory:", 0, 3, 2, x => { m = x; draw(); }, x => `${M[x].toLocaleString("en-US")} MB`), o, s); draw();
    } };

  S.lucky = { at: [5, 7], title: "The same sort, three kinds of luck", intro: "Insertion sort gets 12 cards. Choose their order, and count how often a card is moved.",
    run(b) {
      const g = svg(420, 120, "Twelve bars, from small to large"), s = say(); let A, i, moves, name; const n = 12, K = { sorted: [...Array(n)].map((_, k) => k + 1), back: [...Array(n)].map((_, k) => n - k), mixed: [7, 2, 11, 5, 9, 1, 12, 4, 8, 3, 10, 6], nearly: [1, 2, 4, 3, 5, 6, 7, 9, 8, 10, 11, 12] };
      const draw = t => { g.clear(); A.forEach((v, k) => g.add("rect", { x: 8 + k * 34, y: 112 - v * 8.6, width: 30, height: v * 8.6, class: k === i - 1 && i > 1 ? "stale" : k < i ? "warnfill" : "hit" })); go.disabled = all.disabled = i >= n; s.textContent = t; };
      const one = () => { const v = A[i]; let j = i - 1; while (j >= 0 && A[j] > v) { A[j + 1] = A[j]; j--; moves++; } A[j + 1] = v; i++; }, end = () => `Sorted with ${plural(moves, "move")}. ` + (moves < 5 ? "This is the lucky case, close to O(n)." : moves === 66 ? "This is the worst case: 12 × 11 ÷ 2." : "This is in the middle, about half of the worst case."), go = btn("Next card", () => { one(); draw(i < n ? `${plural(moves, "move")} so far.` : end()); }, "btn"), all = btn("Sort all", () => { while (i < n) one(); draw(end()); }, "btn alt");
      const again = () => { A = [...K[name]]; i = 1; moves = 0; draw("The yellow part on the left is sorted. It starts with one card."); }; name = "mixed"; b.append(row(pick("Order:", [["mixed", "mixed"], ["nearly", "nearly sorted"], ["sorted", "sorted already"], ["back", "backwards"]], v => { name = v; again(); })), row(go, all, btn("Start again", again, "btn alt")), g, s); again();
    } };

  S.measure = { at: [5, 8], title: "Fall into the traps", intro: "The true time of this method is 100 ns. Switch the traps on and off, and see what the measurement says.", tip: "A made-up model with typical sizes. The disturbances are chosen by a fixed rule, so you get the same picture each time.",
    run(b) {
      const g = svg(420, 126, "Measured times"), s = say(); let warm = false, rel = false, many = false;
      const draw = () => { const base = rel ? 100 : 340, runs = many ? 30 : 1, x = []; for (let i = 0; i < runs; i++) x.push(base * (1 + [.02, .3, .05, .01, .12, .04, .9, .03, .08, .02][(i + 6) % 10] * (many ? 1 : 1)) + (!warm && i === 0 ? 5000 : 0)); const show = many ? [...x].sort((a, c) => a - c)[x.length >> 1] : x[0], top = Math.min(1200, Math.max(...x, 400)); g.clear(); x.forEach((v, i) => { const h = Math.min(100, 100 * v / top); g.add("rect", { x: 10 + i * 13.4, y: 112 - h, width: many ? 11 : 40, height: h, class: v > 1.25 * base ? "stale" : "db" }); }); const y = 112 - 100 * 100 / top; g.add("line", { x1: 6, x2: 414, y1: y, y2: y, class: "l2" }); g.add("text", { x: 412, y: y - 6, "text-anchor": "end", class: "bold" }, "true time"); const off = Math.abs(show - 100) / 100; s.className = "say " + (off < .15 ? "ok" : "bad"); s.textContent = `You report ${Math.round(show).toLocaleString("en-US")} ns. ` + (off < .15 ? "That is close to the truth." : `That is ${(show / 100).toFixed(show > 1000 ? 0 : 1)} times the true value.`) + (many ? " The middle value of 30 runs is shown, so a few disturbed runs do no harm." : " One run cannot show whether it was disturbed."); };
      b.append(row(check(" Warm up first", false, v => { warm = v; draw(); })), row(check(" Release build", false, v => { rel = v; draw(); })), row(check(" Measure 30 times", false, v => { many = v; draw(); })), g, s); draw();
    } };

  S.breakeven = { at: [5, 9], title: "When does the set pay off?", intro: "100,000 numbers. A loop needs 0.02 ms for each search. A set needs 2.4 ms to build, and then almost nothing.",
    run(b) {
      const g = svg(420, 170, "Total time of both ways"), s = say(), X = q => 40 + q * 370 / 400, Y = t => 140 - t * 125 / 8;
      const draw = q => { g.clear(); g.add("line", { x1: 40, x2: 412, y1: 140, y2: 140, class: "axis" }); g.add("line", { x1: 40, x2: 40, y1: 12, y2: 140, class: "axis" }); [0, 100, 200, 300, 400].forEach(k => g.add("text", { x: X(k) - (k === 400 ? 10 : 0), y: 160, "text-anchor": "middle", class: "soft" }, k)); g.add("text", { x: 48, y: 22, class: "soft" }, "8 ms"); g.add("line", { x1: X(0), y1: Y(0), x2: X(400), y2: Y(8), class: "l1" }); g.add("line", { x1: X(0), y1: Y(2.4), x2: X(400), y2: Y(2.4), class: "l2" }); g.add("text", { x: X(262), y: Y(6.6), "text-anchor": "end", class: "bold" }, "loop"); g.add("text", { x: X(330), y: Y(2.4) + 20, class: "bold" }, "set"); g.add("circle", { cx: X(q), cy: Y(q * .02), r: 6, class: "dot" }); g.add("circle", { cx: X(q), cy: Y(2.4), r: 6, class: "dot" }); const l = q * .02; s.textContent = `${plural(q, "search").replace("searchs", "searches")}: ${l.toFixed(1)} ms with the loop, 2.4 ms with the set. ` + (Math.abs(l - 2.4) < .05 ? "Both take the same time." : l < 2.4 ? "The loop wins." : "The set wins."); };
      b.append(range("Searches:", 1, 400, 40, draw), g, s); draw(40);
    } };

  S.oneline = { at: [5, 10], title: "The price of one line", intro: "Choose how many tasks a user has. Each task has three steps. Compare what travels from the database for each page.",
    run(b) {
      const o = el("div", "cols"), s = say(), f = x => x.toLocaleString("en-US"); let n = 1000, p = 100;
      const draw = () => { o.replaceChildren(box(n > 500 ? "bad" : "", "Load, then count", P(`${f(n)} tasks and ${f(3 * n)} steps`), P("to show 2 numbers")), box("ok", "Let the database count", P("2 numbers"), P("to show 2 numbers"))); s.textContent = `A user opens ${f(p)} pages a day. The first way moves ${f(4 * n * p)} objects, the second ${f(2 * p)} numbers.`; };
      b.append(range("Tasks:", 0, 80, 10, v => { n = Math.max(10, v * 100); draw(); }, v => f(Math.max(10, v * 100))), range("Pages a day:", 1, 30, 10, v => { p = v * 10; draw(); }, v => v * 10), o, s); draw();
    } };

  S.shop = { at: [5, 11], title: "The shop grows", intro: "The game compares each new thing with all things before it. Move the number of things that are for sale.", tip: "It assumes 20 million comparisons in a second. The real game had a second slow loop as well.",
    run(b) {
      const o = el("div", "cols"), s = say(), f = x => Math.round(x).toLocaleString("en-US"), t = q => q < .1 ? "less than 0.1 seconds" : q < 100 ? `about ${q.toFixed(1)} seconds` : `about ${Math.round(q / 60)} minutes`;
      const draw = v => { const n = v * 1000, c = n * (n - 1) / 2; o.replaceChildren(box(c > 1e8 ? "bad" : "ok", "Compare with all before", P(`${f(c)} comparisons`), P(t(c / 2e7))), box("ok", "Ask a hash table", P(`about ${f(n)} questions`), P(t(n / 2e7)))); s.textContent = n <= 5000 ? "With so few things, nobody notices the loop." : n < 40000 ? "Players start to complain." : "This is close to the size of the real file."; };
      b.append(range("Things in the shop:", 1, 63, 5, draw, v => f(v * 1000)), o, s); draw(5);
    } };

  /* ---------- chapter 6 ---------- */
  S.why = { at: [6, 1], title: "Find the problem", intro: "Paul runs a small shop. He says: “I need a dashboard with charts.” Choose your questions, and see where they lead you.",
    run(b) {
      const T = [["“I need a dashboard with charts.”", [["Which kind of charts?", "“Round ones, I think.” You now know something about charts, and nothing about Paul’s problem.", 0], ["What would the dashboard help you with?", "“I want to see how the shop is doing.”", 1], ["Shall we build it in blue?", "“Blue is nice.” That did not bring you further.", 0]]],
        ["“I want to see how the shop is doing.”", [["Do you want to see it each day?", "“Yes, sure.” Almost everybody says yes to this.", 0], ["When did you last miss this information?", "“On Saturday. We ran out of coffee filters, and I noticed it only when a customer complained.”", 2], ["Would a table be better than charts?", "“Maybe.” You are both talking about the solution again.", 0]]],
        ["“On Saturday we ran out of coffee filters.”", [["How did you find out that they were gone?", "“A customer told me. It is the third time this month.”", 3], ["How many filters does a customer buy?", "“One or two.” That is interesting, but it does not show the problem.", 0], ["Then we build a chart of the filters.", "Too early. You have not found out why nobody noticed.", 0]]]], END = "The problem: Paul finds out too late that an article is running low. A short message such as “only 5 filters left” may help him more than charts. And you can check the success: this month, how often did an article run out unnoticed?";
      let at = 0, n = 0; const q = el("p", "big"), bs = el("div", "row2"), s = say();
      const draw = t => { if (at > 2) { q.textContent = "You found it."; bs.replaceChildren(btn("Start again", () => { at = n = 0; draw(""); }, "btn alt")); s.className = "say ok"; s.textContent = `${END} You asked ${plural(n, "question")}.`; return; } q.textContent = T[at][0]; bs.replaceChildren(...T[at][1].map(([x, a, to]) => btn(x, () => { n++; if (to) at = to; draw(a); }, "btn alt"))); s.className = "say"; s.textContent = t || "Choose a question."; };
      b.append(q, bs, s); draw("");
    } };

  S.people = { at: [6, 2], title: "How to work with whom", intro: "Move the two sliders for a person, and see what fits. Then try the people from Maya’s studio.",
    run(b) {
      let i = 80, p = 80, who = ""; const g = svg(420, 250, "Interest from left to right, influence from bottom to top"), s = say(), A = [["Ask them only when it is needed", "They have little influence and little interest. Look at them again from time to time."], ["Keep them informed", "They care a lot, but do not decide. Tell them what happens and listen to their hints."], ["Ask them about the big decisions", "They can stop the work, but details bore them. Bring them the few questions that are theirs."], ["Work closely with them", "They decide and they care. Talk to them about each important step."]];
      const draw = () => { const k = (i >= 50 ? 1 : 0) + (p >= 50 ? 2 : 0); g.clear(); [[0, 1], [1, 1], [0, 0], [1, 0]].forEach(([x, y], n) => { g.add("rect", { x: 30 + x * 193, y: 6 + y * 108, width: 189, height: 104, class: n === k ? "warnfill" : "empty" }); const w = [["Ask them only", "when it is needed"], ["Keep them", "informed"], ["Ask about the", "big decisions"], ["Work closely", "with them"]][n]; w.forEach((l, r) => g.add("text", { x: 124 + x * 193, y: 52 + y * 108 + r * 19, "text-anchor": "middle", class: n === k ? "bold ink" : "bold" }, l)); }); g.add("text", { x: 412, y: 242, "text-anchor": "end", class: "soft" }, "more interest →"); g.add("text", { x: 30, y: 242, class: "soft" }, "↑ more influence"); g.add("circle", { cx: 34 + i * 3.74, cy: 214 - p * 2.04, r: 8, class: "dot" }); s.textContent = `${who ? who + ": " : ""}${A[k][0]}. ${A[k][1]}`; };
      const ri = range("Interest:", 0, 100, 80, v => { i = v; draw(); }), rp = range("Influence:", 0, 100, 80, v => { p = v; draw(); }), set = (n, a, c) => btn(n, () => { who = n; ri.set(a); rp.set(c); }, "mini"); [ri, rp].forEach(r => r.querySelector("input").addEventListener("pointerdown", () => { who = ""; }));
      b.append(ri, rp, row(set("Maya", 90, 85), set("Studio owner", 25, 90), set("Clients", 85, 20), set("Office next door", 15, 5)), g, s); draw();
    } };

  S.good = { at: [6, 3], title: "Good enough to build?", intro: "Read each line. If something is wrong, say what.",
    run: sorter([["o", "Good"], ["m", "More than one"], ["v", "Not clear"], ["d", "Design, not a need"]], [
      ["When a task is finished, the user who created it gets a notification.", "o", "One cause, one effect, one person. You can write a test for it.", { m: "There is just one effect.", v: "It says when, what and who.", d: "It does not say how it is built." }],
      ["Users can upload, rename and delete pictures.", "m", "Three requirements. Give each its own line.", { o: "Look at the words between the commas.", v: "Each part is clear, but there are three.", d: "It does not say how it is built." }],
      ["The overview is clearly arranged.", "v", "For whom, and how would you check it?", { o: "Which test would fail?", m: "There is only one statement, but what does it mean?", d: "It does not name a solution." }],
      ["Notifications are kept in a table called Notes with four columns.", "d", "This is one way to build it. The need would be: a user can still see a notification after signing in again.", { o: "A user does not need a table.", m: "It is one statement.", v: "It is very clear, but it belongs to the design." }],
      ["If a search finds nothing, the page says so and shows the searched words.", "o", "It is one situation with one answer, and it can be tested.", { m: "You could split it, but both parts belong to one message.", v: "It says when and what.", d: "It says what the user sees, not how it is made." }]]) };

  S.uptime = { at: [6, 4], title: "What does 99.5 percent mean?", intro: "Choose how much of the time a program must be reachable. See how long it may be down.", tip: "A month is counted as 30 days.",
    run(b) {
      const U = [90, 95, 99, 99.5, 99.9, 99.95, 99.99, 99.999], o = el("div", "cols"), s = say(), t = m => m < 1 ? `${Math.round(m * 60)} seconds` : m < 90 ? `${m < 10 ? m.toFixed(1) : Math.round(m)} minutes` : m < 2880 ? `${(m / 60).toFixed(1)} hours` : `${(m / 1440).toFixed(1)} days`;
      const draw = v => { const d = 1 - U[v] / 100; o.replaceChildren(box("", "In a month", P(t(43200 * d), "big")), box("", "In a year", P(t(525600 * d), "big"))); s.textContent = v < 2 ? "Users would notice this often." : v < 4 ? "Enough for many programs inside a company. A person can repair it during working hours." : v < 6 ? "There is hardly time to wake somebody up. Restarts must happen on their own." : "Now you need spare servers in several places and people on duty day and night. This is very expensive."; };
      b.append(range("Reachable:", 0, U.length - 1, 3, draw, v => U[v] + " %"), o, s); draw(3);
    } };

  S.slices = { at: [6, 5], title: "Layers or slices?", intro: "The same work: three features with a page, code and a database. Each box takes one day. Go through the days in both orders.",
    run(b) {
      let d = 0; const g = svg(420, 232, "Two plans for nine boxes"), s = say(), F = ["create", "assign", "notify"], L = ["page", "code", "database"];
      const draw = v => { d = v; g.clear(); [0, 1].forEach(k => { const x0 = 74 + k * 178; g.add("text", { x: x0 + 78, y: 18, "text-anchor": "middle", class: "bold" }, k ? "In slices" : "In layers"); for (let f = 0; f < 3; f++) for (let l = 0; l < 3; l++) { const n = k ? f * 3 + (2 - l) : (2 - l) * 3 + f, done = n < d; g.add("rect", { x: x0 + f * 53, y: 30 + l * 53, width: 50, height: 50, class: done ? "stale" : "empty" }); } F.forEach((t, f) => g.add("text", { x: x0 + 25 + f * 53, y: 206, "text-anchor": "middle", class: "soft" }, t)); }); L.forEach((t, l) => g.add("text", { x: 66, y: 60 + l * 53, "text-anchor": "end", class: "soft" }, t)); const a = d < 7 ? 0 : d - 6, c = Math.floor(d / 3); s.textContent = d === 0 ? "Nothing is built yet." : `After day ${d}, people can use ${plural(a, "feature")} from the layers and ${plural(c, "feature")} from the slices.` + (d === 9 ? " Both plans end with the same program. But with slices, users could try the first feature after day 3." : ""); };
      b.append(range("Day:", 0, 9, 3, draw), g, s); draw(3);
    } };

  S.reminder = { at: [6, 6], title: "Will Sam get a reminder today?", intro: "Change the situation. The page applies the rule that the team agreed on.",
    run(b) {
      const W = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]; let t = 1, due = 3, done = false, sent = false; const s = say();
      const draw = () => { let x; if (done) x = [0, "The task is finished. No reminder."]; else if (due < t) x = [0, `${W[due]} is over, so the task is overdue. That is another message, not a reminder.`]; else if (due - t > 2) x = [0, `${W[due]} is ${due - t} days away. That is too early.`]; else if (sent) x = [0, "Sam was already reminded of this date. No second reminder."]; else x = [1, `Sam gets a reminder: ${due === t ? "the task is due today" : `the task is due in ${plural(due - t, "day")}`}.`]; s.className = "say " + (x[0] ? "ok" : ""); s.textContent = x[1]; };
      b.append(range("Today is", 0, 4, 1, v => { t = v; draw(); }, v => W[v]), range("The task is due on", 0, 4, 3, v => { due = v; draw(); }, v => W[v]), row(check(" The task is finished", false, v => { done = v; draw(); })), row(check(" Sam was already reminded of this date", false, v => { sent = v; draw(); })), s); draw();
    } };

  S.extensions = { at: [6, 7], title: "What can go differently?", intro: "Maya gives a task to somebody else. Switch on what goes differently, and follow the path.",
    run(b) {
      const X = { gone: false, moved: false, mail: false }, ul = el("ul", "trace"), s = say();
      const draw = () => { const L = [["1", "Maya opens the overview of her team."], ["2", "TaskFlow shows the open tasks, grouped by person."], ["3", "Maya chooses a task of Sam and gives it to Lena."]]; let end = "Lena has the task, and she knows about it."; if (X.gone) { L.push(["3a", "Lena has just left the team. TaskFlow refuses and shows the current members.", "bad"], ["3", "Maya chooses Tom."]); end = "Tom has the task. Maya was not left alone with an error message."; } if (X.moved) { L.push(["3b", "A colleague has just given this task to Ben. TaskFlow shows who has it now.", "bad"]); end = "The task stays with Ben. Without this extension, Maya would have overwritten her colleague’s decision without knowing it."; } else { L.push(["4", `TaskFlow gives the task to ${X.gone ? "Tom" : "Lena"} and shows a notification.`]); if (X.mail) L.push(["4a", `${X.gone ? "Tom" : "Lena"} wants e-mails, so an e-mail is sent as well.`, "now"]); } ul.replaceChildren(...L.map(([n, t, c]) => { const li = el("li", c || ""); li.append(el("b", "", "Step " + n), t); return li; })); s.textContent = end; };
      [["gone", " Lena has left the team"], ["moved", " Somebody else just moved the task"], ["mail", " The new person wants e-mails"]].forEach(([k, t]) => b.append(row(check(t, false, v => { X[k] = v; draw(); })))); b.append(ul, s); draw();
    } };

  S.bag = { at: [6, 8], title: "Pack the release", intro: "You have 20 days. Choose what goes in.",
    run(b) {
      const I = [["Assign a task", 4, "m"], ["Notify the person", 4, "m"], ["Keep teams private", 6, "m"], ["Overview for the lead", 5, "s"], ["Notify by e-mail", 3, "c"], ["Comments on tasks", 4, "c"], ["Chat", 15, "w"]], K = { m: "must", s: "should", c: "could", w: "won’t" }, on = I.map(() => false), g = svg(420, 50, "The 20 days"), s = say();
      const draw = () => { const d = I.reduce((a, x, i) => a + (on[i] ? x[1] : 0), 0), miss = I.filter((x, i) => x[2] === "m" && !on[i]); g.clear(); g.add("rect", { x: 4, y: 10, width: 300, height: 26, class: "empty" }); let x = 4; I.forEach((k, i) => { if (on[i]) { const w = Math.min(k[1] * 15, 414 - x); if (w > 0) g.add("rect", { x, y: 10, width: Math.max(1, w - 2), height: 26, class: x + w > 306 ? "stale" : "db" }); x += k[1] * 15; } }); g.add("line", { x1: 304, x2: 304, y1: 2, y2: 46, class: "l2" }); s.className = "say " + (d > 20 || miss.length ? "bad" : "ok"); s.textContent = d > 20 ? `${d} days do not fit into 20. Something has to go out.` : miss.length ? `${d} of 20 days. Still missing, although it is a must: ${miss.map(m => m[0].toLowerCase()).join(", ")}.` : `${d} of 20 days, and all musts are in. ` + (d > 18 ? "Nearly full. A surprise would hurt." : `${20 - d} days are left for surprises or for another wish.`); };
      I.forEach((x, i) => b.append(row(check(` ${x[0]} (${x[1]} days, ${K[x[2]]})`, false, v => { on[i] = v; draw(); })))); b.append(g, s); draw();
    } };

  S.meanings = { at: [6, 9], title: "Remind me two days before", intro: "Three developers read the same sentence. Choose the day on which the task is due, and see what each of them built.",
    run(b) {
      const W = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], g = svg(420, 150, "Two weeks with the reminders of three developers"), s = say(), R = [["once", d => [d - 2]], ["daily", d => [d - 2, d - 1]], ["working days", d => { let n = 2, x = d; while (n) { x--; if (x % 7 < 5) n--; } return [x]; }]];
      const draw = v => { const due = 7 + v; g.clear(); for (let i = 3; i < 14; i++) { const x = 96 + (i - 3) * 29.3; g.add("text", { x: x + 13, y: 16, "text-anchor": "middle", class: i === due ? "bold" : "soft" }, W[i % 7]); R.forEach(([, f], r) => g.add("rect", { x, y: 26 + r * 40, width: 27, height: 32, class: i === due ? "db" : f(due).includes(i) ? "stale" : "empty" })); } R.forEach(([n], r) => g.add("text", { x: 90, y: 47 + r * 40, "text-anchor": "end", class: "soft" }, n)); const days = R.map(([, f]) => f(due).map(x => W[x % 7]).join(" and ")); s.textContent = `Due on ${W[v]}. Reminders: ${days[0]}; ${days[1]}; ${days[2]}. ` + (days[0] === days[2] ? "The first and the third agree, by luck." : "All three developers were sure that they had understood it."); };
      const key = el("p", "key"); key.innerHTML = '<span><i class="stale"></i> reminder</span> <span><i class="db"></i> due</span>'; b.append(range("Due on", 0, 4, 0, draw, v => ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"][v]), g, key, s); draw(0);
    } };

  S.thread = { at: [6, 10], title: "Follow the thread", intro: "Choose a question, and see which links answer it.",
    run(b) {
      const N = [["A person", "The studio owner: “Strangers must not see client work.”"], ["A requirement", "NFR-PRIV-1: who is not a member gets the answer 404."], ["A task", "Check the membership for each address of a team."], ["The code", "A condition in the class that loads the tasks."], ["A test", "A stranger asks for the page of a team and gets 404."]], Q = [["Why is this condition in the code?", [3, 2, 1, 0], "You go back to the person. Now nobody deletes the condition because it “looks useless”."], ["Is this requirement done?", [1, 2, 3, 4], "You go forward to the test. If it passes, you can say yes. If there is none, you have found a gap."], ["The owner changes her mind. What must we look at?", [0, 1, 2, 3, 4], "You see the requirement, the task, the code and the test before you change the first line."]];
      const ul = el("ul", "trace"), s = say(), draw = v => { const [, p, t] = Q[v]; ul.replaceChildren(...N.map(([h, x], i) => { const k = p.indexOf(i), li = el("li", k < 0 ? "" : k === p.length - 1 ? "end" : "now"); li.append(el("b", "", h + (k < 0 ? "" : ` (${k + 1})`)), x); return li; })); s.textContent = t; };
      b.append(row(pick("Question:", Q.map((q, i) => [i, q[0]]), v => draw(+v))), ul, s); draw(0);
    } };

  S.orbiter = { at: [6, 11], title: "Tiny mistakes add up", intro: "Each push is measured in pound-force seconds, but it is read as newton-seconds. Count the pushes.", tip: "Invented numbers for the pushes, all of the same size. Only the factor 4.45 is real.",
    run(b) {
      const g = svg(420, 150, "The real push and the believed one"), s = say(), f = 4.448;
      const draw = n => { const t = n * f, k = n, X = v => 10 + v * 400 / 180, Y = v => 130 - v * 118 / (180 * f); g.clear(); g.add("line", { x1: 10, x2: 412, y1: 130, y2: 130, class: "axis" }); g.add("line", { x1: X(0), y1: Y(0), x2: X(n), y2: Y(t), class: "l1" }); g.add("line", { x1: X(0), y1: Y(0), x2: X(n), y2: Y(k), class: "l2" }); g.add("circle", { cx: X(n), cy: Y(t), r: 6, class: "dot" }); g.add("circle", { cx: X(n), cy: Y(k), r: 6, class: "dot" }); g.add("text", { x: 14, y: 20, class: "bold" }, "solid line: what really happened"); g.add("text", { x: 14, y: 40, class: "bold" }, "dashed line: what the program believed"); s.textContent = `After ${plural(n, "push").replace("pushs", "pushes")}: in truth ${t.toFixed(0)} newton-seconds, believed ${k}. The difference is ${(t - k).toFixed(0)}` + (n < 15 ? ". Nobody would notice it." : ", and it grows with each push."); };
      b.append(range("Pushes:", 1, 180, 10, draw), g, s); draw(10);
    } };

  /* ---------- chapter 7 ---------- */
  S.readcost = { at: [7, 1], title: "What does a method cost?", intro: "A method is written once and read many times. Compare quick and careful writing.", tip: "Simple assumptions: quick writing takes 1 hour, careful writing takes the time that you choose. Each reading takes 20 minutes for unclear code and 5 for clear code.",
    run(b) {
      let n = 10, w = 2; const o = el("div", "bars"), s = say(), h = m => m < 60 ? `${m} minutes` : `${(m / 60).toFixed(1)} hours`;
      const draw = () => { const a = 60 + 20 * n, c = 60 * w + 5 * n, top = Math.max(a, c); o.replaceChildren(...[["Quick and unclear", a], ["Careful and clear", c]].map(([t, v]) => { const r = el("div", "br" + (v === Math.min(a, c) ? " win" : "")), i = el("i"); i.style.width = 100 * v / top + "%"; r.append(el("span", "", `${t}: ${h(v)} in total`), i); return r; })); const even = Math.ceil((60 * w - 60) / 15); s.textContent = a === c ? "Both cost the same." : c < a ? `Careful writing has paid off. It did so after about ${plural(Math.max(1, even), "reading")}.` : `Not yet. After about ${plural(even, "reading")}, careful writing pays off.`; };
      b.append(range("How often is it read?", 0, 40, 10, v => { n = v; draw(); }), range("Hours for careful writing:", 1, 5, 2, v => { w = v; draw(); }), o, s); draw();
    } };

  S.names = { at: [7, 2], title: "Find the right name", intro: "Which name helps the next reader most?",
    run(b) {
      const Q = [["A bool: has the user confirmed the e-mail address?", ["emailFlag", "isEmailConfirmed", "check2"], 1, "It reads like a question, and you know what “true” means."], ["A list of tasks that nobody works on yet", ["unassignedTasks", "taskList", "tmp"], 0, "It says which tasks they are. That it is a list, the editor knows."], ["A number: seconds until the next try", ["time", "secondsUntilRetry", "x"], 1, "The unit is in the name. Remember the spacecraft."], ["A method that calculates the price with tax", ["DoPrice", "HandleData", "PriceWithTax"], 2, "The name of the result is enough. “Do” and “Handle” say nothing."], ["The position in a loop of two lines", ["currentIndexOfTheLoopVariable", "i", "theIndex"], 1, "In a tiny loop, everybody knows what i is."]]; let k = 0, first = 0, miss = false;
      const p = el("p", "big"), r = el("div", "row2"), s = say(); const draw = () => { if (k === Q.length) { p.textContent = "Done."; r.replaceChildren(btn("Start again", () => { k = first = 0; s.textContent = "Choose a name."; draw(); }, "btn alt")); s.textContent += ` ${first} of ${Q.length} were right on the first try.`; return; } const [t, o, ok, why] = Q[k]; miss = false; p.textContent = t; r.replaceChildren(...o.map((x, i) => btn(x, () => { if (i === ok) { if (!miss) first++; s.className = "say ok"; s.textContent = `${x}: ${why}`; k++; draw(); } else { miss = true; s.className = "say"; s.textContent = `“${x}” does not tell the reader enough, or it tells too much. Try another one.`; } }, "btn alt"))); };
      b.append(p, r, s); s.textContent = "Choose a name."; draw();
    } };

  S.guards = { at: [7, 3], title: "Straighten the arrow", intro: "Turn the questions around one by one, and watch the important line move to the left.",
    run(b) {
      const pre = el("pre"), s = say(), Q = [["task != null", "task is null"], ["!task.Done", "task.Done"], ["task.Due != null", "task.Due is null"]];
      const draw = n => { const L = Q.slice(0, n).map(q => `if (${q[1]}) return;`); if (n) L.push(""); Q.slice(n).forEach((q, i) => { L.push("    ".repeat(i) + `if (${q[0]})`, "    ".repeat(i) + "{"); }); L.push("    ".repeat(3 - n) + "Remind(task);"); for (let i = 2 - n; i >= 0; i--) L.push("    ".repeat(i) + "}"); pre.textContent = L.join("\n"); s.textContent = `${L.filter(Boolean).length} lines. Remind(task) is nested ${plural(3 - n, "level")} deep. ` + (n === 3 ? "The special cases are done first, and the normal case stands alone." : ""); };
      b.append(range("Guard clauses:", 0, 3, 0, draw), pre, s); draw(0);
    } };

  S.drift = { at: [7, 4], title: "Two places, one rule", intro: "The page and the e-mail both show what is “due soon”. Change the rule. In the first program, it is written in both places. In the second, both read the same constant.",
    run(b) {
      let page = 2, mail = 2, one = false; const o = el("div", "cols"), s = say(), D = ["today", "tomorrow", "in 2 days", "in 3 days", "in 4 days", "in 5 days"];
      const draw = () => { const f = (t, n) => box(page === mail ? "ok" : "bad", t, ...D.map((d, i) => P(`${i <= n ? "✓" : "–"} due ${d}`, "small"))); o.replaceChildren(f("The page says “soon”", page), f("The e-mail says “soon”", mail)); s.className = "say " + (page === mail ? "ok" : "bad"); s.textContent = page === mail ? `Both say the same: within ${plural(page, "day")}.` : `For a task that is due in ${plural(Math.min(page, mail) + 1, "day")}, the page and the e-mail disagree. Your users will notice it before you do.`; };
      const a = range("Days in the code of the page:", 0, 5, 2, v => { page = v; if (one) c.set(v); draw(); }), c = range("Days in the code of the e-mail:", 0, 5, 2, v => { mail = v; draw(); });
      b.append(row(check(" Both use one constant", false, v => { one = v; c.querySelector("input").disabled = v; if (v) c.set(page); draw(); })), a, c, o, s); draw();
    } };

  S.clock = { at: [7, 5], title: "The hidden guest", intro: "You ask for the summary of a certain day. The real date is November 18. Choose the day, and compare which days count as “soon”.",
    run(b) {
      const g = svg(420, 124, "Days from November 8 to November 21"), s = say(), X = d => 6 + (d - 8) * 29.3;
      const draw = v => { g.clear(); for (let d = 8; d <= 21; d++) { g.add("text", { x: X(d) + 13, y: 16, "text-anchor": "middle", class: d === 18 ? "bold" : "soft" }, d); g.add("rect", { x: X(d), y: 24, width: 27, height: 34, class: d === v ? "db" : d > v && d <= 20 ? "stale" : "empty" }); g.add("rect", { x: X(d), y: 80, width: 27, height: 34, class: d === v ? "db" : d > v && d <= v + 2 ? "stale" : "empty" }); } g.add("text", { x: 6, y: 74, class: "soft" }, "above: with the hidden clock, below: with the given day"); const x = Math.max(0, 20 - v); s.className = "say " + (v === 18 ? "ok" : "bad"); s.textContent = v === 18 ? "You ask for today, so both agree. This is the only day on which people tested it." : `For November ${v}, the method with the clock counts ${plural(x, "day")} after it as “soon”. It should be 2.`; };
      const key = el("p", "key"); key.innerHTML = '<span><i class="db"></i> the day you asked for</span> <span><i class="stale"></i> also “soon”</span>'; b.append(range("Summary for November", 8, 19, 18, draw), g, key, s); draw(18);
    } };

  S.smells = { at: [7, 6], title: "What do you notice?", intro: "Name the sign of trouble in each line.",
    run: sorter([["m", "Magic number"], ["r", "Repeated knowledge"], ["b", "Unclear true or false"], ["q", "A question that also acts"]], [
      ["if (retries > 3) { ... }", "m", "Why three? A constant such as MaxRetries would say what it means.", { r: "It would be, if the 3 were in several files too.", b: "There is no parameter here.", q: "The condition changes nothing." }],
      ["OpenDoor(true, false);", "b", "Nobody can tell what is true and what is false here.", { m: "There is no number.", r: "Nothing is written twice.", q: "It does something, and it does not claim to be a question." }],
      ["bool IsValid(order)   // also saves the order", "q", "Somebody will call it twice and wonder about the second order.", { m: "There is no number.", r: "Nothing is written twice.", b: "The problem is what happens inside." }],
      ["The text “at most 80 characters” in the page, and the check title.Length > 80 in the code", "r", "When the limit changes, one of them will be forgotten.", { m: "80 has no name either, but there is a worse problem: it is in two places.", b: "There is no parameter.", q: "The check changes nothing." }]]) };

  S.steps7 = { at: [7, 7], title: "Step by step, with a net", intro: "Make the steps one by one. Decide how often you run the test. In one of the steps, a mistake slips in.",
    run(b) {
      const N = ["Rename the variables", "Loops become Where", "One method for the order", "One method for both sections", "A name for the number 2"]; let done, bad, each = true; const ul = el("ul", "trace"), s = say(); let wrong = 2;
      const draw = t => { ul.replaceChildren(...N.map((x, i) => { const li = el("li", i < done ? i === bad ? "bad" : "now" : ""); li.append(el("b", "", `Step ${i + 1}`), x); return li; })); go.disabled = done === 5 || (bad >= 0 && each); fix.disabled = !(bad >= 0 && (each || done === 5)); s.textContent = t; };
      const again = () => { done = 0; bad = -1; wrong = 2; draw("The old result is written down in a test."); }, go = btn("Next step", () => { const i = done++; if (i === wrong) bad = i; if (each) draw(bad === i ? "The test fails. Only the last step can be the cause: “medium” got the wrong place in the order." : "The test passes. Go on."); else draw(done < 5 ? "You did not run the test." : bad >= 0 ? "Now you run the test, and it fails. Five steps could be the cause." : "The test passes."); }, "btn"), fix = btn("Find and repair the mistake", () => { const n = each ? 1 : 5; bad = -1; wrong = -1; draw(`Repaired. You had to look at ${plural(n, "step")}.` + (done === 5 ? " All steps are done, and the result is the old one." : " The test passes again.")); }, "btn alt");
      b.append(row(check(" Run the test after each step", true, v => { each = v; again(); })), row(go, fix, btn("Start again", again, "btn alt")), ul, s); again();
    } };

  S.comments = { at: [7, 8], title: "Keep it or not?", intro: "Decide for each comment.",
    run: sorter([["k", "Keep"], ["d", "Delete"], ["n", "Turn into a name"]], [
      ["// The API of the bank accepts at most 50 payments in one call.", "k", "A fact from outside. The code alone cannot tell you why it stops at 50.", { d: "Then the next person wonders about the 50.", n: "A constant with a name is good too, but the reason should stay." }],
      ["// set the name\\ncustomer.Name = name;".replace("\\n", "  "), "d", "The line says exactly the same.", { k: "What does it tell you that the line does not?", n: "The names are fine already." }],
      ["// is it a working day? — above the line: if (d != Saturday && d != Sunday && !holidays.Contains(d))", "n", "if (IsWorkingDay(d)) needs no comment, and other places can use it too.", { k: "It helps, but a name can say the same and cannot get lost.", d: "Then the reader has to work out the condition." }],
      ["// Sorted twice on purpose: the second sort keeps the order of the first one.", "k", "Without it, somebody will delete the first sort as “unnecessary”.", { d: "It looks strange, so the reason is needed.", n: "A name cannot explain why this is done." }]]) };

  S.triage = { at: [7, 9], title: "87 warnings", intro: "Decide for each group. The best answer depends on the project, and these are TaskFlow’s warnings.",
    run: sorter([["r", "Repair the code"], ["o", "Switch off, with a reason"], ["h", "Only a hint"]], [
      ["50 names of tests contain an underscore, such as Search_ShowsOnlyMatchingTasks.", "o", "The names are like this on purpose. So the rule is off, but only for tests.", { r: "You could, but the names would be harder to read.", h: "Then 50 hints would stay in the editor for something that you want." }],
      ["2 places look into a dictionary twice for the same key.", "r", "It is a small change, and the new code is shorter and clearer.", { o: "The rule is right here.", h: "It takes two minutes to repair." }],
      ["13 log lines could be written in a faster way. TaskFlow writes a line now and then.", "h", "The rule is right for very busy programs. Perhaps TaskFlow is one some day.", { r: "The faster way is harder to read, and nobody would notice the gain.", o: "Possible. But a hint keeps the idea alive." }],
      ["A number is turned into text without saying which country’s rules apply. The text goes into the sign-in cookie.", "r", "An id in a cookie must look the same everywhere, whatever the language of the server is.", { o: "It would work on most servers. On some, it would not.", h: "Data that programs exchange should not depend on a language." }]]) };

  S.balance = { at: [7, 10], title: "How many parts?", intro: "The same summary, cut into more and more parts. Move the slider.", tip: "The two costs are drawn by hand to show the idea. They are not measured.",
    run(b) {
      const g = svg(420, 150, "Two costs for the reader"), s = say(), A = v => 100 / v, B = v => 4.2 * v, X = v => 14 + (v - 1) * 20.7, Y = c => 128 - c * 1.1;
      const line = (f, c) => { const p = []; for (let v = 1; v <= 20; v += .5) p.push(`${X(v)},${Y(f(v))}`); g.add("polyline", { points: p.join(" "), class: c, fill: "none" }); };
      const draw = v => { g.clear(); g.add("line", { x1: 14, x2: 412, y1: 128, y2: 128, class: "axis" }); line(A, "l1"); line(B, "l2"); g.add("circle", { cx: X(v), cy: Y(A(v)), r: 6, class: "dot" }); g.add("circle", { cx: X(v), cy: Y(B(v)), r: 6, class: "dot" }); g.add("text", { x: 66, y: 22, class: "bold" }, "size of each part"); g.add("text", { x: 340, y: 22, "text-anchor": "end", class: "bold" }, "jumping around"); g.add("text", { x: 412, y: 146, "text-anchor": "end", class: "soft" }, "more parts →"); s.textContent = v < 3 ? "One huge method. You must keep everything in mind at once." : v < 9 ? "A handful of parts with good names. You read the first one and look up the others when you need them." : v < 14 ? "Now you jump more than you read." : "Interfaces, factories, a class for each line. Each part is simple, and nobody sees the whole any more."; };
      b.append(range("Parts:", 1, 20, 1, draw), g, s); draw(1);
    } };

  S.globals = { at: [7, 11], title: "Who changed it?", intro: "A value is wrong. How many places do you have to look at? Compare a global variable with a parameter.",
    run(b) {
      const o = el("div", "cols"), s = say(), f = x => x.toLocaleString("en-US"); const draw = v => { const n = [5, 20, 100, 500, 2000, 10000][v]; o.replaceChildren(box(n > 50 ? "bad" : "", "Global variable", P(`${f(n)} functions could have changed it`)), box("ok", "Parameter", P("1 place: the call that handed it in"))); s.textContent = n <= 20 ? "In a tiny program, you can still keep an eye on it." : `With 5 minutes for each function, looking at all of them would take ${n * 5 < 960 ? Math.round(n / 12) + " hours" : f(Math.round(n * 5 / 480)) + " working days"}.`; };
      b.append(range("Functions in the program:", 0, 5, 2, draw, v => f([5, 20, 100, 500, 2000, 10000][v])), o, s); draw(2);
    } };

  /* ---------- chapter 8 ---------- */
  S.coupling = { at: [8, 1], title: "Cut the class loose", intro: "Choose for each helper how the class gets it. See what a test needs.",
    run(b) {
      const H = [["the date", "it must be run on Black Friday"], ["the card gateway", "it moves real money"], ["the mailer", "it writes to real customers"], ["the stock", "it disturbs all other tests"]], on = H.map(() => false), o = el("div", "servers"), s = say();
      const draw = () => { o.replaceChildren(...H.map(([n], i) => { const d = el("div", "srv" + (on[i] ? " two" : " bad")); d.append(el("b", "", n), el("span", "", on[i] ? "is handed in" : "is built in")); return d; })); const L = H.filter((h, i) => !on[i]).map(h => h[1]); s.className = "say " + (L.length ? "bad" : "ok"); s.textContent = L.length ? `A test of this class has a problem: ${L.join(", ")}.` : "A test can choose the day, use a stand-in for the card and the mail, and has a stock of its own. It takes a few thousandths of a second."; };
      H.forEach(([n], i) => b.append(row(check(` Hand in ${n}`, false, v => { on[i] = v; draw(); })))); b.append(o, s); draw();
    } };

  S.whoasks = { at: [8, 2], title: "Who wants the change?", intro: "Choose a wish. See which classes must be opened in each version.",
    run(b) {
      const C = ["OrderService", "PriceCalculator", "Stock", "Gateway", "Notifier"], W = [["The owner: 15 percent for gold customers", [1]], ["The payment company: a new way to sign in", [3]], ["The office: a friendlier mail", [4]], ["The warehouse: count reserved goods too", [2]], ["The owner: send the mail before charging the card", [0]]], o = el("div", "cols"), s = say();
      const draw = v => { const [, h] = W[v]; o.replaceChildren(box("bad", "Everything in one class", P("OrderProcessor"), P("The code for cards, prices, stock and mail is all in this file, so all of it must be tested again.", "small")), box("ok", "One reason for each class", ...C.map((c, i) => P((h.includes(i) ? "✎ " : "– ") + c, h.includes(i) ? "" : "small")))); s.textContent = `In the second version, only ${C[h[0]]} is opened.` + (h[0] === 0 ? " The order of the steps is its only job. (Is this a good wish? Then people get a mail although their card may be declined.)" : ""); };
      b.append(row(pick("Wish:", W.map((w, i) => [i, w[0]]), v => draw(+v))), o, s); draw(0);
    } };

  S.sockets = { at: [8, 3], title: "Plug in the discounts", intro: "One mug costs 10.00. Choose the number of mugs, and switch the discounts on and off. The calculator goes through them from top to bottom.",
    run(b) {
      let n = 3; const D = [["Gold customer: 10 percent", t => t * .9], ["Black Friday: 20 percent", t => t * .8], ["Coupon: 5.00 off, from 20.00 on", t => t >= 20 ? t - 5 : t], ["From 10 pieces on: 5 percent", t => n >= 10 ? t * .95 : t]], on = [true, false, false, false], ul = el("ul", "pipe"), s = say(); let turn = false;
      const draw = () => { let t = n * 10; const L = [["", `${plural(n, "mug")}`, t]], ix = turn ? [3, 2, 1, 0] : [0, 1, 2, 3]; ix.forEach(i => { if (on[i]) { t = D[i][1](t); L.push(["", D[i][0], t]); } }); ul.replaceChildren(...L.map(([, a, c], i) => { const li = el("li", "step" + (i === L.length - 1 ? " hot" : "")); li.append(el("span", "grow", a), el("strong", "", c.toFixed(2))); return li; })); s.textContent = `Total: ${t.toFixed(2)}. ` + (on.filter(Boolean).length ? `${plural(on.filter(Boolean).length, "class").replace("classs", "classes")} in the list, and the calculator is the same for all of them.` : "The list is empty, and the calculator still works.") + (on[2] && on.filter(Boolean).length > 1 ? " Turn the order around and compare." : ""); };
      b.append(range("Mugs:", 1, 12, 3, v => { n = v; draw(); })); D.forEach(([t], i) => b.append(row(check(" " + t, on[i], v => { on[i] = v; draw(); })))); b.append(row(check(" Turn the order of the list around", false, v => { turn = v; draw(); })), ul, s); draw();
    } };

  S.promises = { at: [8, 4], title: "Does it keep the promise?", intro: "Each card says what the parent type promises and what the subclass does.",
    run: sorter([["k", "Keeps it"], ["b", "Breaks it"]], [
      ["Parent: Save stores the text. Subclass: Save stores the text in two places.", "k", "The caller gets what was promised, and a second copy on top.", { b: "Is anything missing for the caller?" }],
      ["Parent: Send delivers any text. Subclass: Send throws an exception for more than 160 characters.", "b", "It asks for more than the parent did. A caller with a long text crashes.", { k: "What happens to a caller who sends 200 characters?" }],
      ["Parent: Next gives back the next number, larger than the one before. Subclass: the numbers go up in steps of 10.", "k", "10, 20, 30: each one is larger than the one before. That was the promise.", { b: "Nobody had promised steps of 1." }],
      ["Parent: Find gives back the task, or null if it is not there. Subclass: Find throws an exception if it is not there.", "b", "Callers check for null. They do not expect an exception.", { k: "A caller that checks for null is not prepared for this." }],
      ["Parent: Delete removes the file. Subclass: Delete does nothing, because the disk is read-only.", "b", "The caller believes that the file is gone. It is the most dangerous kind.", { k: "There is no crash, but is the file gone?" }]]) };

  S.keyring = { at: [8, 5], title: "How large is the ring?", intro: "Put methods into one large interface. The order service needs only two of them, Charge and SendMail.",
    run(b) {
      const g = svg(420, 96, "Methods of the interface"), s = say(); const draw = n => { g.clear(); for (let i = 0; i < n; i++) g.add("rect", { x: 6 + (i % 12) * 34, y: 10 + Math.floor(i / 12) * 42, width: 30, height: 34, class: i < 2 ? "stale" : "hit" }); s.textContent = n === 2 ? "Both methods are used. A stand-in for a test needs 2 methods." : `A stand-in needs ${n} methods, and ${n - 2} of them are of no use to this test. If one of the ${n - 2} changes, the stand-in must change too.`; };
      const key = el("p", "key"); key.innerHTML = '<span><i class="stale"></i> used by the order service</span> <span><i class="hit"></i> not used</span>'; b.append(range("Methods:", 2, 24, 7, draw), g, key, s); draw(7);
    } };

  S.plug = { at: [8, 6], title: "Three ways to get a helper", intro: "Choose how the class gets its payment gateway, and what you want to do.",
    run(b) {
      let w = "n", q = "t"; const pre = el("pre"), s = say(), C = { n: "class OrderService\n{\n    public void Place(Order order)\n    {\n        var gateway = new CardGateway();", r: "class OrderService\n{\n    public void Place(Order order)\n    {\n        var gateway = Services.Get<IPaymentGateway>();", c: "class OrderService(IPaymentGateway gateway)\n{\n    public void Place(Order order)\n    {" }, A = { nt: [0, "Not possible. The class makes the real gateway itself, so the test moves real money."], rt: [1, "Possible, if you know that you must register a stand-in first. If you forget it, the test fails while it runs, and you have to find out why."], ct: [2, "Easy: new OrderService(new FakeGateway()). If you forget it, the program does not compile."], ns: [0, "You must read the whole class to find out that it needs a gateway."], rs: [0, "You must read the whole class here too. From outside, it looks as if it needed nothing."], cs: [2, "The first line tells you."], nc: [0, "You must edit this class, and each other class that makes a gateway."], rc: [2, "You change the one place where it is registered."], cc: [2, "You change the one place where the parts are put together."] };
      const draw = () => { pre.textContent = C[w]; const [k, t] = A[w + q]; s.className = "say " + ["bad", "", "ok"][k]; s.textContent = t; };
      b.append(row(pick("The class", [["n", "makes it itself"], ["r", "asks a register"], ["c", "gets it handed in"]], v => { w = v; draw(); })), row(pick("I want to", [["t", "write a test"], ["s", "see what the class needs"], ["c", "change the company"]], v => { q = v; draw(); })), pre, s); draw();
    } };

  S.fakes = { at: [8, 7], title: "Place an order with stand-ins", intro: "Change the situation and place the order. The stand-ins remember what happened. There are 3 mugs in stock.",
    run(b) {
      let n = 2, no = false; const o = el("div", "cols"), s = say(); const draw = () => { const L = ["Is it in stock?"]; let ch = [], left = 3, mail = 0, r; if (n > 3) r = "refused: not enough mugs"; else { L.push("Work out the price", "Charge the card"); if (no) r = "refused: the card was declined"; else { ch = [n * 10]; left = 3 - n; mail = 1; L.push("Take the mugs", "Tell the customer"); r = "placed"; } } o.replaceChildren(box("", "Steps", ...L.map((x, i) => P(`${i + 1}. ${x}`, "small"))), box("", "What the stand-ins saw", P(`Charges: ${ch.length ? ch.map(x => x.toFixed(2)).join(", ") : "none"}`), P(`Mugs left: ${left}`), P(`Messages: ${mail}`))); s.className = "say " + (r === "placed" ? "ok" : ""); s.textContent = `The order was ${r}. ` + (r === "placed" ? "Check each effect in the test." : "Check in the test that nothing else happened: no charge, all 3 mugs still there, no message."); };
      b.append(range("Mugs:", 1, 5, 2, v => { n = v; draw(); }), row(check(" The card will be declined", false, v => { no = v; draw(); })), o, s); draw();
    } };

  S.wrap = { at: [8, 8], title: "Count the classes", intro: "Choose how many kinds of message there are, and how many extras each of them can have.",
    run(b) {
      let k = 2, e = 1; const X = ["a log", "quiet at night", "a second try", "a limit per day"], o = el("div", "cols"), s = say(); const draw = () => { const i = k * 2 ** e, c = k + e; o.replaceChildren(box(i > 12 ? "bad" : "", "With inheritance", P(`${k} × ${"2 × ".repeat(Math.max(0, e - 1))}${e ? "2" : "1"} = ${plural(i, "class").replace("classs", "classes")}`)), box("ok", "With wrappers", P(`${k} + ${e} = ${plural(c, "class").replace("classs", "classes")}`))); s.textContent = (e ? `Extras: ${X.slice(0, e).join(", ")}. ` : "Without extras, both ways are the same. ") + (e ? `One more extra would make ${i * 2} classes on the left and ${c + 1} on the right.` : ""); };
      b.append(range("Kinds of message:", 1, 6, 2, v => { k = v; draw(); }), range("Extras:", 0, 4, 1, v => { e = v; draw(); }), o, s); draw();
    } };

  S.doors8 = { at: [8, 9], title: "Try both doors", intro: "Choose a date, a door and a version of TaskFlow. Today is November 18, 2026.",
    run(b) {
      const D = [["2020-01-15", "p"], ["2026-11-18", ""], ["2027-03-01", ""], ["2031-11-18", ""], ["2031-11-19", "f"], ["2062-11-18", "f"]]; let d = 0, door = "a", now = false; const s = say(), R = { p: "A new task can’t be due in the past.", f: "The date is more than five years away. Please check the year." };
      const draw = () => { const k = D[d][1], asked = now || (door === "f" && k !== "f"), no = k && asked; s.className = "say " + (k ? no ? "ok" : "bad" : "ok"); s.textContent = no ? `Refused: “${R[k]}”` : k ? `Accepted, and this is wrong. ${door === "a" && k === "p" ? "The rule stood only in the method for the form." : "This rule did not exist yet."}` : "Accepted. This date is fine."; };
      b.append(range("Due:", 0, 5, 0, v => { d = v; draw(); }, v => D[v][0]), row(pick("Door:", [["a", "the API"], ["f", "the form"]], v => { door = v; draw(); })), row(check(" With the rules in classes of their own", false, v => { now = v; draw(); })), s); draw();
    } };

  S.openstack = { at: [8, 10], title: "A stack with too many doors", intro: "A pile of three plates. Use the methods of a stack, and then the ones that came along from the parent class.",
    run(b) {
      let A, n; const o = el("div"), s = say(), draw = t => { o.replaceChildren(...[...A].reverse().map((x, i) => P((i ? "" : "top: ") + x, "plate"))); if (!A.length) o.append(P("empty", "small")); [pop, bot].forEach(k => { k.disabled = !A.length; }); mid.disabled = A.length < 2; push.disabled = A.length > 7; s.textContent = t; };
      const again = () => { A = ["plate 1", "plate 2", "plate 3"]; n = 4; draw("Three plates, and number 3 is on top."); }, push = btn("push", () => { A.push(`plate ${n++}`); draw("A new plate on top, as it should be."); }, "btn"), pop = btn("pop", () => { const x = A.pop(); draw(`${x} was on top and is gone, as it should be.`); }, "btn"), mid = btn("insert in the middle", () => { A.splice(1, 0, `plate ${n++}`); draw("A plate appeared in the middle. No stack should allow this, but the method was inherited."); }, "btn alt"), bot = btn("remove at the bottom", () => { const x = A.shift(); draw(`${x} was pulled out from the bottom. The promise “last in, first out” is worth nothing any more.`); }, "btn alt");
      b.append(P("From the stack itself:", "small"), row(push, pop), P("Inherited from the list:", "small"), row(mid, bot), o, s, row(btn("Start again", again, "btn alt"))); again();
    } };

  /* ---------- chapter 9 ---------- */
  S.isit = { at: [9, 1], title: "Refactoring or not?", intro: "Decide for each change.",
    run: sorter([["r", "Refactoring"], ["c", "Changes the result"]], [
      ["You give the variable x the name daysLate.", "r", "Nobody outside can notice it.", { c: "Which user or program could see the difference?" }],
      ["You notice that the discount is missing for children, and add it.", "c", "A useful repair. It changes prices, so it gets a step and a test of its own.", { r: "Children pay another price afterwards." }],
      ["Two methods contain the same rule. You put it into one place, and both ask it.", "r", "If both copies did the same, no result changes.", { c: "Do the callers get other answers? No." }],
      ["Two methods contain nearly the same rule: one says >, the other says >=. You put it into one place.", "c", "For one value, one of the callers now gets another answer. First decide which rule is right.", { r: "Look closely: the two copies were not equal." }],
      ["The list is loaded in one query and not in a hundred. The same rows come back in the same order.", "r", "The result is the same. It is faster too, so measure it.", { c: "The same rows in the same order: what could a user notice, except the speed?" }]]) };

  S.net = { at: [9, 2], title: "How tight is the net?", intro: "Somebody makes a slip in the new version: weight >= 20 in place of weight > 20. Choose your test weights, and see whether the net notices it.",
    run(b) {
      const W = [1, 5, 10, 19.99, 20, 20.01, 25, 35], on = W.map((_, i) => i === 1 || i === 6), g = svg(420, 70, "Test weights"), r = el("div", "row2"), s = say(); let m = 40;
      const draw = () => { g.clear(); g.add("line", { x1: 10, x2: 410, y1: 36, y2: 36, class: "axis" }); const X = w => w > 19 && w < 21 ? 200 + (w - 20) * 2500 : 10 + w * 10.5 + (w > 21 ? 20 : -10 * (w / 20)); W.forEach((w, i) => { g.add("circle", { cx: X(w), cy: 36, r: 7, class: on[i] ? "stale" : "hit" }); g.add("text", { x: X(w), y: 60, "text-anchor": "middle", class: "soft" }, w); }); const n = on.filter(Boolean).length, hit = on[4]; s.className = "say " + (hit ? "ok" : "bad"); s.textContent = !n ? "Without test weights, there is no net." : hit ? `The slip is found. Only the weight 20 shows it: the old version adds no surcharge, the new one adds 10.` : `${plural(n, "weight")}, and the slip slips through. Old and new give the same answers for all of them.`; };
      W.forEach((w, i) => r.append(check(` ${w} kg`, on[i], v => { on[i] = v; draw(); }))); b.append(r, g, s); draw();
    } };

  S.extract = { at: [9, 3], title: "Extract a method, step by step", intro: "Go through the steps, and watch both places.",
    run(b) {
      const F = [["double total = BasePrice(...);\n\n// heavy parcels cost more\nif (weight > 20)\n{\n    total = total + 10;\n}\n\nreturn total;", "", "Find lines that do one job. The comment marks the place."],
        ["double total = BasePrice(...);\n\n// heavy parcels cost more\nif (weight > 20)\n{\n    total = total + 10;\n}\n\nreturn total;", "static ... AddHeavySurcharge(...)\n{\n    if (weight > 20)\n    {\n        total = total + 10;\n    }\n}", "Copy the lines into a new method. Its name says what the comment said."],
        ["double total = BasePrice(...);\n\n// heavy parcels cost more\nif (weight > 20)\n{\n    total = total + 10;\n}\n\nreturn total;", "static double AddHeavySurcharge(double total, double weight)\n{\n    if (weight > 20)\n    {\n        total = total + 10;\n    }\n    return total;\n}", "The lines read total and weight, so both become parameters. They change total, so it is given back."],
        ["double total = BasePrice(...);\ntotal = AddHeavySurcharge(total, weight);\nreturn total;", "static double AddHeavySurcharge(double total, double weight)\n{\n    if (weight > 20)\n    {\n        total = total + 10;\n    }\n    return total;\n}", "Put the call where the lines were. The comment is gone, because the name says the same."],
        ["double total = BasePrice(...);\ntotal = AddHeavySurcharge(total, weight);\nreturn total;", "static double AddHeavySurcharge(double total, double weight)\n{\n    if (weight > 20)\n    {\n        total = total + 10;\n    }\n    return total;\n}", "Run the tests. All answers are the same: save the step in Git."]], a = el("pre"), c = el("pre"), s = say();
      const draw = v => { const f = F[v - 1]; a.textContent = f[0]; c.textContent = f[1] || "// (no new method yet)"; s.textContent = f[2]; }; b.append(range("Step:", 1, 5, 1, draw), a, c, s); draw(1);
    } };

  S.hats = { at: [9, 4], title: "Which hat are you wearing?", intro: "Four changes were made in the coupon code. Decide which ones go into this step, and run the comparison.", tip: "The numbers come from the program in lesson 7. If the first change that alters results is in, it covers the same cases as before.",
    run(b) {
      const C = [["Replace “== true” by nothing", 0], ["Turn the chain of ifs into a switch", 0], ["Give the number 30 a name", 0], ["Let “half” count like “HALF”", 1560]], on = C.map(() => false), s = say(); const run = btn("Compare 11,520 answers", () => { const n = on.filter(Boolean).length, d = C.reduce((a, c, i) => a + (on[i] ? c[1] : 0), 0); s.className = "say " + (d ? "bad" : "ok"); s.textContent = !n ? "Nothing has changed yet: 11,520 the same, 0 different." : d ? `${(11520 - d).toLocaleString("en-US")} the same, ${d.toLocaleString("en-US")} different. ` + (n > 1 ? "The step mixes two hats. If you did not know the answer already, you would now have to search all changes for the cause." : "This is a change for the feature hat. Ask the owner first.") : `11,520 the same, 0 different. ${n === 1 ? "This change belongs" : "These changes belong"} to the refactoring hat.`; }, "btn");
      C.forEach(([t], i) => b.append(row(check(" " + t, false, v => { on[i] = v; s.className = "say"; s.textContent = "Not compared yet."; })))); b.append(row(run), s); s.textContent = "Not compared yet.";
    } };

  S.zones = { at: [9, 5], title: "Work with the price list", intro: "The table holds the prices, and there is one calculation. Choose a country and a weight.",
    run(b) {
      const Z = [["US, CA", 5, 1.2, "3-5 days", 15, 2.5, "1-2 days"], ["UK, DE, FR", 9, 2, "5-8 days", 25, 4, "2-3 days"], ["all others", 20, 3.5, "10-15 days"]]; let c = 0, w = 5, e = false; const t = el("table", "tbl"), s = say();
      const draw = () => { const h = el("tr"); ["Zone", "Standard", "Express"].forEach(x => h.append(el("th", "", x))); t.replaceChildren(h, ...Z.map((z, i) => { const r = el("tr", i === c ? "hit" : ""); r.append(el("td", "", z[0]), el("td", "", `${z[1]} + ${z[2]} × kg`), el("td", "", z[4] ? `${z[4]} + ${z[5]} × kg` : "–")); return r; })); const z = Z[c], a = e ? z[4] : z[1], p = e ? z[5] : z[2]; s.textContent = a == null ? "There is no express in this row, so the answer is: not available." : `${a} + ${p} × ${w} = ${(a + p * w).toFixed(2)}, ${e ? z[6] : z[3]}. The same line of code for each row.`; };
      b.append(row(pick("Country:", [[0, "US"], [1, "DE"], [2, "JP"]], v => { c = +v; draw(); })), range("Weight:", 1, 20, 5, v => { w = v; draw(); }, v => v + " kg"), row(check(" Express", false, v => { e = v; draw(); })), t, s); draw();
    } };

  S.parallel = { at: [9, 6], title: "Add, move, remove", intro: "Six places call the old method. Move them one by one. When may you delete it?",
    run(b) {
      let add = false, moved = 0, gone = false, dead = false; const o = el("div", "servers"), s = say();
      const draw = t => { o.replaceChildren(...[..."ABCDEF"].map((c, i) => { const d = el("div", "srv" + (dead && i >= moved ? " bad" : i < moved ? " two" : "")); d.append(el("b", "", "Caller " + c), el("span", "", i < moved ? "asks the new method" : dead ? "does not work" : "asks the old method")); return d; })); a.disabled = add; m.disabled = !add || moved === 6 || dead; r.disabled = gone || dead; s.className = "say " + (dead ? "bad" : "ok"); s.textContent = t; };
      const a = btn("Add the new method", () => { add = true; draw("Both methods exist. The old one asks the new one. The program works."); }, "btn"), m = btn("Move the next caller", () => { moved++; draw(moved < 6 ? `${plural(6 - moved, "caller")} still ${moved === 5 ? "uses" : "use"} the old method. The program works, and you could release it now.` : "Nobody uses the old method any more."); }, "btn"), r = btn("Delete the old method", () => { if (moved < 6) { dead = true; draw(`Too early. ${plural(6 - moved, "caller")} ${moved === 5 ? "is" : "are"} broken. Undo it.`); } else { gone = true; draw("Done. One method, one way, and there was no day on which the program did not work."); } }, "btn alt"), again = () => { add = gone = dead = false; moved = 0; draw("All callers use the old method."); }; b.append(row(a, m, r, btn("Start again", again, "btn alt")), o, s); again();
    } };

  S.cent = { at: [9, 7], title: "Where does the cent come from?", intro: "Choose a value with three digits after the point. See how double and decimal are rounded to cents.", tip: "The second line shows the value that a double really stores, with 17 digits.",
    run(b) {
      const o = el("div", "cols"), s = say(); const draw = k => { const v = k * 10 + 5, t = `${Math.floor(v / 1000)}.${String(v % 1000).padStart(3, "0")}`, d = Number(t), real = d.toPrecision(20), dd = Number(real.slice(0, 19)), cents = Math.floor(v / 10), ev = cents % 2 ? cents + 1 : cents, x = BigInt(Math.round(d * 2 ** 45)) * 1000n, y = BigInt(v) * (2n ** 45n), dc = x > y ? cents + 1 : x < y ? cents : ev, f = c => (c / 100).toFixed(2); o.replaceChildren(box("", "As a double", P(d.toPrecision(17)), P(`${x > y ? "a bit above" : x < y ? "a bit below" : "exactly in"} the middle → ${f(dc)}`)), box("", "As a decimal", P(t), P(`exactly in the middle, to the even digit → ${f(ev)}`))); s.className = "say " + (dc === ev ? "ok" : "bad"); s.textContent = dc === ev ? "Here, both give the same result." : "One cent of difference. Nobody made a mistake in the arithmetic. The two types store the number differently."; };
      b.append(range("Value:", 100, 260, 102, draw, k => { const v = k * 10 + 5; return `${Math.floor(v / 1000)}.${String(v % 1000).padStart(3, "0")}`; }), o, s); draw(102);
    } };

  S.payback = { at: [9, 8], title: "Does the repair pay off?", intro: "Compare what a debt costs in a year with what the repair costs.",
    run(b) {
      let i = 1, n = 6, r = 4; const g = svg(420, 150, "Costs over a year"), s = say(), X = m => 34 + m * 31, Y = d => 128 - Math.min(116, d * 116 / 30);
      const draw = () => { g.clear(); g.add("line", { x1: 34, x2: 408, y1: 128, y2: 128, class: "axis" }); g.add("line", { x1: 34, x2: 34, y1: 10, y2: 128, class: "axis" }); [0, 6, 12].forEach(m => g.add("text", { x: X(m) - (m === 12 ? 14 : 0), y: 146, "text-anchor": "middle", class: "soft" }, m ? `month ${m}` : "today")); const y = i * n; g.add("line", { x1: X(0), y1: Y(0), x2: X(y > 30 ? 12 * 30 / y : 12), y2: Y(Math.min(30, y)), class: "l1" }); g.add("line", { x1: X(0), y1: Y(r), x2: X(12), y2: Y(r), class: "l2" }); const k = y ? 12 * r / y : 99; s.textContent = `Interest: ${plural(y, "day")} a year (solid line). Repair: ${plural(r, "day")} (dashed line). ` + (k <= 12 ? `The repair has paid off after about ${k < 1 ? "a few weeks" : plural(Math.ceil(k), "month")}.` : y ? `It would take ${(k / 12).toFixed(1)} years to pay off. Accept it for now, and write it down.` : "Nobody touches this code, so the debt costs nothing."); };
      b.append(range("Extra days for each change:", 0, 5, 1, v => { i = v; draw(); }), range("Changes a year:", 0, 24, 6, v => { n = v; draw(); }), range("Days for the repair:", 1, 25, 4, v => { r = v; draw(); }), g, s); draw();
    } };

  S.slip = { at: [9, 9], title: "Find the slip", intro: "The task list, sorted by priority, before and after the move. Choose which version of the new line is used.",
    run(b) {
      const T = [["Write report", 0, 0], ["Call supplier", 0, 0], ["Login report", 0, 1], ["Fix the login", 1, 0], ["Plan team lunch", 2, 0]], N = ["High", "Medium", "Low"], o = el("div", "cols"), s = say(); let v = "a";
      const old = [...T].sort((x, y) => x[2] - y[2] || x[1] - y[1]), draw = () => { const now = [...T].sort((x, y) => v === "a" ? x[1] - y[1] : x[2] - y[2] || x[1] - y[1]), f = (t, L, c) => box("", t, ...L.map((x, i) => P(`${c && old[i] !== x ? "≠ " : ""}${x[0]} (${N[x[1]]}${x[2] ? ", done" : ""})`, "small"))); o.replaceChildren(f("Approved", old), f("Received", now, 1)); const d = now.filter((x, i) => x !== old[i]).length; s.className = "say " + (d ? "bad" : "ok"); s.textContent = d ? `${d} rows are different. “Login report” is done and stands among the open tasks.` : "No difference. Finished tasks come last, as before."; };
      b.append(row(pick("The new line:", [["a", "OrderBy(priority)"], ["b", "OrderBy(done), then priority"]], x => { v = x; draw(); })), o, s); draw();
    } };

  S.rewrite = { at: [9, 10], title: "Two ways to a new program", intro: "An old program has ten parts. Compare what the users have after some months.", tip: "Simple assumptions: replacing one part takes 2 months. The rewrite needs 2 months for each part too, and can be used when all ten are ready.",
    run(b) {
      const g = svg(420, 116, "Ten parts of the program in both ways"), s = say(); const draw = m => { g.clear(); const a = Math.floor(m / 2); [0, 1].forEach(k => { g.add("text", { x: 6, y: 18 + k * 56, class: "bold" }, k ? "Part by part" : "Start again from nothing"); for (let i = 0; i < 10; i++) { const live = k ? i < a : a >= 10; g.add("rect", { x: 6 + i * 41, y: 26 + k * 56, width: 38, height: 24, class: live ? "stale" : "hit" }); } }); s.textContent = m === 0 ? "Users have ten old parts in both cases." : a < 10 ? `After ${plural(m, "month")}, the users have ${plural(a, "new part")} in the second way. In the first way, ${plural(a, "part")} ${a === 1 ? "is" : "are"} written, and nobody can use ${a === 1 ? "it" : "them"} yet.` : "Now both are new. In the first way, all mistakes show up in the same week."; };
      const key = el("p", "key"); key.innerHTML = '<span><i class="stale"></i> new, and in use</span> <span><i class="hit"></i> old, still in use</span>'; b.append(range("Months:", 0, 20, 6, draw), g, key, s); draw(6);
    } };

  /* ---------- chapter 10 ---------- */
  S.parts = { at: [10, 1], title: "Which part is missing?", intro: "Each card tells one part of a pattern. Name the part.",
    run: sorter([["p", "Problem"], ["s", "Solution"], ["c", "Price"]], [
      ["“There will be more kinds of messages, and each is delivered differently.”", "p", "This describes the situation, and not yet an answer.", { s: "Does it say what to build?", c: "Does it say what it costs?" }],
      ["“The reader has to open one more file to see what happens.”", "c", "Each pattern costs something. Here it is the time of the reader.", { p: "This appears only after the pattern was built.", s: "It does not say what to build." }],
      ["“One interface, and a class for each kind.”", "s", "This is the shape that you build.", { p: "It already gives an answer.", c: "It does cost something, but this sentence says what to build." }],
      ["“If one observer is slow, the user waits for it.”", "c", "Good to know before you decide.", { p: "It is a result of the pattern.", s: "It is no instruction." }],
      ["“The class of the vendor has other names and units than our program.”", "p", "The answer to this is often an adapter.", { s: "What should be built is not said.", c: "This is so before any pattern." }]]) };

  S.lightest = { at: [10, 2], title: "How heavy must it be?", intro: "Answer the questions about your case, and see which form fits.",
    run(b) {
      let n = 2, p = 1, d = false; const s = say(), o = el("div", "cols"); const draw = () => { const k = n === 1 ? 0 : d || (n > 3 && p > 1) ? 3 : p > 1 || n > 3 ? 2 : 1, T = [["Nothing", "Just write it. There is no choice yet."], ["switch", "A few cases, chosen in one place. Everybody can read it."], ["Functions in a dictionary", "A new way is a new line, and all places use the same dictionary."], ["Classes with an interface", d ? "The ways need things of their own. A constructor can take them." : "Many ways, used in several places: each gets a class of its own."]]; o.replaceChildren(...T.map((t, i) => box(i === k ? "ok" : "", t[0]))); s.className = "say ok"; s.textContent = T[k][1]; };
      b.append(range("How many ways are there?", 1, 8, 2, v => { n = v; draw(); }), range("In how many places is it chosen?", 1, 6, 1, v => { p = v; draw(); }), row(check(" One of the ways needs a database or a clock", false, v => { d = v; draw(); })), o, s); draw();
    } };

  S.radio = { at: [10, 3], title: "Who is listening?", intro: "Register the observers, and complete tasks. Watch what each of them has heard.",
    run(b) {
      const N = ["Log", "Counter", "Mail"], on = [true, false, false], heard = [0, 0, 0]; let n = 0; const o = el("div", "servers"), s = say();
      const draw = t => { o.replaceChildren(...N.map((x, i) => { const d = el("div", "srv" + (on[i] ? " two" : "")); d.append(el("b", "", x), el("span", "", `heard ${heard[i]} of ${n}`)); return d; })); s.textContent = t; };
      N.forEach((x, i) => b.append(row(check(` ${x} listens`, on[i], v => { on[i] = v; draw(v ? `${x} has registered. It hears only what comes from now on.` : `${x} has said goodbye.`); })))); b.append(row(btn("Complete a task", () => { n++; on.forEach((v, i) => { if (v) heard[i]++; }); const c = on.filter(Boolean).length; draw(c ? `Task ${n} was announced, and ${plural(c, "observer")} heard it. The line in the program is the same each time.` : `Task ${n} was announced. Nobody was listening, and nothing broke.`); }, "btn")), o, s); draw("No task has been completed yet.");
    } };

  S.kitchen = { at: [10, 4], title: "One more kind of sender", intro: "Several places create senders. A new kind comes: chat. How many places must you change, and what if you miss one?",
    run(b) {
      let n = 5, f = false, m = 1; const g = svg(420, 130, "Places that create senders"), s = say(); const draw = () => { const miss = f ? 0 : Math.min(m, n); g.clear(); for (let i = 0; i < n; i++) { const x = 10 + i * 50; g.add("rect", { x, y: 10, width: 42, height: 30, class: f ? "hit" : i >= n - miss ? "badhead" : "stale" }); if (f) g.add("line", { x1: x + 21, y1: 40, x2: 210, y2: 84, class: "thin" }); } if (f) { g.add("rect", { x: 160, y: 84, width: 100, height: 34, class: "stale" }); g.add("text", { x: 210, y: 106, "text-anchor": "middle", class: "w" }, "Factory"); } s.className = "say " + (miss ? "bad" : "ok"); s.textContent = f ? `You change 1 place, the factory. ${n === 1 ? "The other place asks" : `The ${n} places ask`} it and stay as they are.` : miss ? `${n} places must change, and ${miss} ${miss === 1 ? "was" : "were"} forgotten. There, chat does not work, and no compiler tells you.` : `${plural(n, "place")} must change. This time, nothing was forgotten.`; };
      b.append(range("Places that create a sender:", 1, 8, 5, v => { n = v; draw(); }), range("You forget:", 0, 3, 1, v => { m = v; draw(); }), row(check(" Use a factory", false, v => { f = v; draw(); })), g, s); draw();
    } };

  S.plug10 = { at: [10, 5], title: "The vendor changes", intro: "Two vendors report the same temperature in their own way. Choose the vendor, and see what the program reads.",
    run(b) {
      let t = 22, v = "a", ad = true; const o = el("div", "cols"), s = say(); const draw = () => { const raw = v === "a" ? `"${(t * 9 / 5 + 32).toFixed(1)}"` : `${Math.round((t + 273.15) * 100)}`, wrong = v === "a" ? (t * 9 / 5 + 32).toFixed(1) : Math.round((t + 273.15) * 100); o.replaceChildren(box("", "The vendor says", P(raw), P(v === "a" ? "a text, in Fahrenheit" : "a whole number, in hundredths of a kelvin", "small")), box("", ad ? "The adapter" : "No adapter", P(ad ? (v === "a" ? "(number − 32) × 5 / 9" : "number / 100 − 273.15") : "–")), box(ad ? "ok" : "bad", "The program reads", P(`${ad ? t : wrong} °C`))); s.className = "say " + (ad ? "ok" : "bad"); s.textContent = ad ? `The program reads ${t} °C with both vendors. Only the adapter is different.` : `${wrong} degrees Celsius? The value was taken over without translating it.`; };
      b.append(range("Real temperature:", -10, 40, 22, x => { t = x; draw(); }, x => x + " °C"), row(pick("Vendor:", [["a", "North"], ["b", "South"]], x => { v = x; draw(); })), row(check(" With an adapter", true, x => { ad = x; draw(); })), o, s); draw();
    } };

  S.layers = { at: [10, 6], title: "Layers around a service", intro: "Put wrappers around a service that needs 300 ms. Then ask the same question 100 times.",
    run(b) {
      let c = true, t = true, out = true; const o = el("div", "pipe"), s = say(); const draw = () => { const L = [["The caller", ""]]; const T = ["Timer", "hot"], C = ["Cache", "hot"]; if (t && c) L.push(...(out ? [T, C] : [C, T])); else { if (t) L.push(T); if (c) L.push(C); } L.push(["The service", ""]); o.replaceChildren(...L.map(([x, k]) => el("span", "step " + k, x))); const real = c ? 1 : 100, seen = t ? (c && !out ? 1 : 100) : 0; s.textContent = `The service was called ${real === 1 ? "once" : "100 times"}, and the waiting took ${(real * 0.3).toFixed(1)} seconds in total. ` + (t ? (seen === 1 ? "The timer saw 1 call of 300 ms. It tells how slow the service is." : c ? "The timer saw 100 calls, 3 ms on average. It tells how long the callers wait." : "The timer saw 100 calls of 300 ms.") : "Nobody measures."); };
      b.append(row(check(" Cache", true, v => { c = v; draw(); })), row(check(" Timer", true, v => { t = v; draw(); })), row(pick("The timer is:", [["o", "outside the cache"], ["i", "inside the cache"]], v => { out = v === "o"; draw(); })), o, s); draw();
    } };

  S.desk = { at: [10, 7], title: "How many rows travel?", intro: "Choose the size of the table and how many tasks you need.", tip: "Assumptions: one row is 200 bytes, and the line carries 10 megabytes a second.",
    run(b) {
      const R = [100, 1000, 10000, 100000, 1000000]; let r = 1, k = 5; const g = svg(420, 92, "Rows that travel"), s = say(); const draw = () => { const n = R[r], F = x => x.toLocaleString("en-US"), w = x => Math.max(2, 400 * Math.log10(x + 1) / 6.1), time = x => { const m = x * 200 / 1e7 * 1000; return m < 1 ? "less than 1 ms" : m < 1000 ? `${Math.round(m)} ms` : `${Math.round(m / 1000)} s`; }; g.clear(); g.add("text", { x: 6, y: 16 }, `GetAll, then filter: ${F(n)} rows`); g.add("rect", { x: 6, y: 22, width: w(n), height: 16, class: "badhead" }); g.add("text", { x: 6, y: 62 }, `FirstOpen(${k}): ${F(k)} rows`); g.add("rect", { x: 6, y: 68, width: w(k), height: 16, class: "stale" }); s.textContent = `GetAll throws ${F(n - k)} rows away. Only the travel takes ${time(n)}, in place of ${time(k)}.`; };
      b.append(range("Rows in the table:", 0, 4, 1, v => { r = v; draw(); }, v => R[v].toLocaleString("en-US")), range("Rows that you need:", 1, 50, 5, v => { k = v; draw(); }), g, el("p", "small", "Each step of the same length means about ten times as many rows."), s); draw();
    } };

  S.names10 = { at: [10, 8], title: "Which small pattern?", intro: "Read the situation and choose the name.",
    run: sorter([["c", "Composite"], ["n", "Null object"], ["k", "Command"], ["t", "Template method"]], [
      ["A menu entry can be a single dish or a whole menu. Both have a price.", "c", "A menu is a group, and it can be asked like a single dish.", { n: "Something happens here: the prices are added.", k: "Nobody stores a wish.", t: "No step is filled in." }],
      ["Each drawing step is stored, so that it can be taken back.", "k", "A stored wish that knows the way back.", { c: "The steps are a list, but the point is that each can be undone.", n: "The steps do something.", t: "No base class is mentioned." }],
      ["The game has a setting “no sound”. The program still calls Play().", "n", "The silent player does nothing, and no line has to check the setting.", { c: "There is no group.", k: "Nothing is stored.", t: "No step is filled in." }],
      ["The framework opens and closes the file. You only write the method that handles one line.", "t", "The steps are fixed, and you fill one gap.", { c: "There is no group.", n: "Your method does something.", k: "Nobody stores a wish." }]]) };

  S.news = { at: [10, 9], title: "Follow the news", intro: "“Call supplier” is due tomorrow. Let the check run as often as you like, and change the situation in between.",
    run(b) {
      let mail = true, down = false, date = 20, app = [], sent = 0, log = []; const keys = new Set(), o = el("div", "cols"), s = say();
      const draw = t => { o.replaceChildren(box("", "In TaskFlow", ...(app.length ? app.map(x => P(x, "small")) : [P("no news", "small")])), box("", "E-mails", P(`${sent} sent`, "small")), box(log.length ? "bad" : "", "Log", ...(log.length ? log.map(x => P(x, "small")) : [P("empty", "small")]))); s.textContent = t; };
      b.append(row(check(" Ana wants e-mails", true, v => { mail = v; draw(v ? "From now on, e-mails too." : "From now on, only in TaskFlow."); })), row(check(" The mail server is down", false, v => { down = v; draw(v ? "The mail server does not answer any more." : "The mail server works again."); })),
        row(btn("Run the check", () => { const k = `due:7:2026-11-${date}`; if (keys.has(k)) return draw(`The key ${k} is known. Nothing is sent.`); keys.add(k); app.push(`Due November ${date}: Call supplier`); let t = `New key ${k}. The message appears in TaskFlow`; if (mail) { if (down) { log.push("e-mail failed after 3 attempts"); t += ", but the e-mail fails three times. The log says so."; } else { sent++; t += " and goes out as an e-mail."; } } else t += "."; draw(t); }, "btn"), btn("Move the date by a day", () => { if (date < 25) date++; draw(`The task is due on November ${date} now. That makes a new key.`); }, "btn alt")), o, s); draw("The check has not run yet.");
    } };

  S.earn = { at: [10, 10], title: "Has it earned its place?", intro: "Decide for each case.",
    run: sorter([["y", "Earned"], ["n", "Leave it out"]], [
      ["An interface for the clock. The app uses the real one, and the tests use a fake one.", "y", "There are two real users, and without it the tests would depend on the time of day.", { n: "Look at the tests: how else would they set the time?" }],
      ["A factory for invoices. There is one kind of invoice.", "n", "Nothing is chosen. “new Invoice(…)” says the same.", { y: "Which decision does it hide?" }],
      ["A wrapper that logs calls, around four different payment services.", "y", "One class in place of the same lines in four places.", { n: "Then the log lines stand in four classes." }],
      ["A general repository with GetAll and Add for each table, above Entity Framework.", "n", "It does less than the layer below it, and it loads too much.", { y: "What can it do that DbSet cannot?" }],
      ["An interface for reports, because “there may be a second kind some day”.", "n", "Wait for the second kind. Then you also know what both have in common.", { y: "Most guesses about the future are wrong." }]]) };

  S.doors10 = { at: [10, 11], title: "Run out of doors", intro: "A program sends requests. Each new client takes a door, and the door stays taken for some time after use.", tip: "Simple model: 16,000 doors, and a used door is free again after 120 seconds. The real numbers depend on the system.",
    run(b) {
      let r = 50, w = "new", mv = false; const g = svg(420, 60, "Doors in use"), s = say(); const draw = () => { const used = w === "new" ? Math.min(16000, r * 120) : Math.min(r, 20), full = w === "new" && r * 120 > 16000, lost = w === "one" && mv; g.clear(); g.add("rect", { x: 6, y: 12, width: 408, height: 30, class: "hit" }); g.add("rect", { x: 6, y: 12, width: Math.max(2, 408 * used / 16000), height: 30, class: full ? "badhead" : "stale" }); s.className = "say " + (full || lost ? "bad" : "ok"); s.textContent = (full ? `All 16,000 doors are taken after about ${Math.round(16000 / r)} seconds. Further requests fail.` : w === "new" ? `About ${used.toLocaleString("en-US")} of 16,000 doors are taken, for ${r} requests a second.` : `About ${used} doors are enough, because the connections are used again.`) + (mv ? (lost ? " But the service has moved, and the open connection still goes to the old computer." : w === "fac" ? " The service has moved. After two minutes at most, new connections find it." : " The service has moved, and new connections find it at once.") : ""); };
      b.append(row(pick("How:", [["new", "a new client each time"], ["one", "one client forever"], ["fac", "the factory"]], v => { w = v; draw(); })), range("Requests a second:", 10, 500, 50, v => { r = v; draw(); }), row(check(" The service moves to another computer", false, v => { mv = v; draw(); })), g, s); draw();
    } };

  /* ---------- chapter 11 ---------- */
  S.ripple = { at: [11, 1], title: "How far does a change spread?", intro: "Eight parts. Choose how many others each part knows, and change one. A part that knows the changed one may have to change too.", tip: "Here, each part knows the next ones in the circle. The worst case is shown: each change spreads to all who know about it.",
    run(b) {
      let k = 1, hit = null; const g = svg(420, 260, "Eight parts and who knows whom"), s = say(), P8 = [...Array(8)].map((_, i) => [210 + 105 * Math.cos(i * Math.PI / 4 - Math.PI / 2), 130 + 100 * Math.sin(i * Math.PI / 4 - Math.PI / 2)]);
      const E = () => { const e = []; for (let i = 0; i < 8; i++) for (let j = 1; j <= k; j++) if (k > 1 || i % 2 === 0) e.push([i, (i + j) % 8]); return e; };
      const draw = () => { const e = E(), set = new Set(hit == null ? [] : [hit]); let more = hit != null; while (more) { more = false; e.forEach(([a, c]) => { if (set.has(c) && !set.has(a)) { set.add(a); more = true; } }); } g.clear(); if (k) e.forEach(([a, c]) => g.add("line", { x1: P8[a][0], y1: P8[a][1], x2: P8[c][0], y2: P8[c][1], class: "thin" })); P8.forEach(([x, y], i) => { g.add("circle", { cx: x, cy: y, r: 16, class: i === hit ? "badhead" : set.has(i) ? "stale" : "hit" }); g.add("text", { x, y: y + 5, "text-anchor": "middle", class: set.has(i) ? "w" : "" }, "ABCDEFGH"[i]); }); s.textContent = hit == null ? "Change a part." : set.size === 1 ? `${"ABCDEFGH"[hit]} changes, and nobody else notices.` : `${"ABCDEFGH"[hit]} changes, and up to ${set.size - 1} of the 7 others may have to change too.`; };
      b.append(range("Each part knows:", 0, 3, 1, v => { k = v; draw(); }, v => v === 0 ? "nobody" : v === 1 ? "half of them know one other" : `${v} others`), row(btn("Change a part", () => { hit = hit == null ? 1 : (hit + 1) % 8; draw(); }, "btn")), g, s); draw();
    } };

  S.deep = { at: [11, 2], title: "Deep or shallow?", intro: "The width is the door: what callers must learn. The depth is what the module does for them. Compare some real ones.",
    run(b) {
      const M = [["File.WriteAllText", 1, 5, "One call opens, writes and closes the file. Deep."], ["Open, set mode, write, flush, close", 5, 2, "Five calls in the right order. Each caller must know the order. Shallow."], ["TaskFlow’s Notifier", 1, 6, "One method. Behind it: known news, wishes of the user, channels, errors. Deep."], ["A class that only passes calls on", 4, 1, "Four methods, and each calls another one with the same name. It is all door and no room."], ["List<T>", 4, 6, "Many methods, but each is easy, and much happens inside. Wide and deep is fine too."]];
      const g = svg(420, 200, "Width and depth of a module"), s = say(); const draw = v => { const [, w, d, t] = M[v]; g.clear(); g.add("line", { x1: 10, x2: 410, y1: 26, y2: 26, class: "axis" }); g.add("rect", { x: 210 - w * 32, y: 26, width: w * 64, height: 8, class: "badhead" }); g.add("rect", { x: 210 - w * 32, y: 34, width: w * 64, height: d * 26, class: "stale" }); g.add("text", { x: 210, y: 16, "text-anchor": "middle" }, w === 1 ? "the door: 1 thing to learn" : `the door: ${w} things to learn`); s.textContent = t; };
      b.append(row(pick("Module:", M.map((m, i) => [i, m[0]]), v => draw(+v))), g, s); draw(0);
    } };

  S.floors = { at: [11, 3], title: "On which floor?", intro: "A method tells how an order is handled. Decide whether each line belongs to the story or one floor below.",
    run: sorter([["u", "The story"], ["d", "One floor below"]], [
      ["CheckStock(order);", "u", "A step that you can read like a sentence.", { d: "How it checks stands below. That it checks belongs to the story." }],
      ["for (int i = 0; i < order.Lines.Count; i++)", "d", "A detail of some step. Which step is it? Give it a name.", { u: "Would you tell this to a colleague who asks what happens with an order?" }],
      ["total = Math.Round(total * 1.19m, 2);", "d", "This is how the tax is added. In the story, it says AddTax(total).", { u: "The reader of the story does not need the formula." }],
      ["SendConfirmation(order);", "u", "What happens, and not how.", { d: "You do not see a mail server here. That is a good sign." }]]) };

  S.bank = { at: [11, 4], title: "The notebook or the counter?", intro: "Several people add and complete tasks. Some of them forget to change the counter. Compare both classes.",
    run(b) {
      let f = 20, kind = "o"; const s = say(), o = el("div", "cols"); let real = 0, cnt = 0, calls = 0, slips = 0; const rnd = n => { let x = Math.sin(n * 91.7) * 1e4; return x - Math.floor(x); };
      const reset = () => { real = cnt = calls = slips = 0; draw(); }, draw = () => { const c = kind === "o" ? cnt : real; o.replaceChildren(box("", "Really open", P(real)), box(c === real ? "ok" : "bad", "The counter says", P(c))); s.className = "say " + (c === real ? "ok" : "bad"); s.textContent = !calls ? "Nothing has happened yet." : kind === "o" ? `${plural(calls, "change")}, and the counter was forgotten ${slips === 1 ? "once" : slips + " times"}. ${c === real ? "It is still right, for now." : "Nobody gets an error message."}` : `${plural(calls, "change")}. The counter is calculated, so there is nothing to forget.`; };
      b.append(row(pick("Class:", [["o", "everybody may change everything"], ["c", "private data and methods"]], v => { kind = v; reset(); })), range("Forgotten:", 0, 50, 20, v => { f = v; reset(); }, v => v + " of 100 times"), row(btn("20 people work with it", () => { for (let i = 0; i < 20; i++) { calls++; const add = real === 0 || rnd(calls) < 0.6, d = add ? 1 : -1; real += d; if (rnd(calls + 500) * 100 < f) slips++; else cnt += d; } draw(); }, "btn"), btn("Start again", reset, "btn alt")), o, s); draw();
    } };

  S.rooms = { at: [11, 5], title: "Which kind of coupling?", intro: "Decide for each example whether the two parts are coupled tightly or loosely.",
    run: sorter([["t", "Tightly"], ["l", "Loosely"]], [
      ["The shop and the report both write into the global variable CurrentOrder.", "t", "Shared data. Each can destroy the work of the other.", { l: "What happens if the report changes the order?" }],
      ["The shop calls Distance(\"Boston\", \"Denver\") and gets a number.", "l", "Only values go in and out.", { t: "What does the shop know about the inside of Distance? Nothing." }],
      ["The page calls Save(task, withLog: true, retry: 3, useOldFormat: false).", "t", "The page tells the other part how to do its job.", { l: "Each of these settings is knowledge about the inside." }],
      ["The tax module gets the whole customer with orders and passwords, and reads the country.", "t", "It needs one word and now depends on the whole class. And it sees things that are none of its business.", { l: "Much more is handed over than is needed." }],
      ["TaskFlow’s observer calls NotifyAsync(message).", "l", "A small interface. It does not know which channels exist.", { t: "Which details must the observer know? None." }]]) };

  S.parnas = { at: [11, 6], title: "Four changes, two cuts", intro: "Choose a change. Which classes must be opened in each version?",
    run(b) {
      const A = ["Store", "Reader", "Rotator", "Sorter", "Printer"], B = ["Lines", "Reader", "Rotator", "Sorter", "Printer"], C = [["Store lines as lists of words", [0, 1, 2, 3, 4], [0], "We built this one."], ["Titles come with a comma between the words", [1, 2, 3, 4], [1], "In cut 1, the others look for spaces in the shared letters too."], ["Print a web page", [4], [4], "Both cuts have a class for the output. Here they are equally good."], ["Store a turned line as a text", [0, 2, 3, 4], [2], "In cut 1, the turned lines are shared data as well."], ["No line may start with “the” or “of”", [2], [2], "Nobody had thought of this decision. In cut 1, the words must first be found among the letters, but it is one class in both."]], o = el("div", "cols"), s = say();
      const draw = v => { const [, a, c, t] = C[v]; o.replaceChildren(box(a.length > 1 ? "bad" : "ok", "Cut by steps", ...A.map((n, i) => P((a.includes(i) ? "✎ " : "– ") + n, a.includes(i) ? "" : "small"))), box("ok", "Cut by decisions", ...B.map((n, i) => P((c.includes(i) ? "✎ " : "– ") + n, c.includes(i) ? "" : "small")))); s.textContent = `${a.length} ${a.length === 1 ? "class" : "classes"} against ${c.length}. ${t}`; };
      b.append(row(pick("Change:", C.map((c, i) => [i, c[0]]), v => draw(+v))), o, s); draw(0);
    } };

  S.erosion = { at: [11, 7], title: "How long does a border hold?", intro: "Each month, some changes are made in a hurry. Choose the fence and let time pass.", tip: "Simple model: in 20 changes a month, one in ten would be quicker with a shortcut. A reviewer notices seven out of ten of them.",
    run(b) {
      let f = "n"; const g = svg(420, 130, "Shortcuts over two years"), s = say(); const draw = () => { const r = { n: 2, r: 0.6, t: 0 }[f]; g.clear(); g.add("line", { x1: 30, x2: 410, y1: 104, y2: 104, class: "axis" }); for (let m = 0; m < 24; m++) { const n = Math.round(r * (m + 1)); if (n) g.add("rect", { x: 32 + m * 15.7, y: 104 - n * 1.9, width: 12, height: n * 1.9, class: "stale" }); } g.add("text", { x: 30, y: 122, class: "soft" }, "today"); g.add("text", { x: 410, y: 122, "text-anchor": "end", class: "soft" }, "in two years"); const e = Math.round(r * 24); s.className = "say " + (e > 20 ? "bad" : "ok"); s.textContent = e ? `After two years: ${e} shortcuts across the border.` + (f === "r" ? " A careful reviewer helps, but he is a human being." : " Nobody can say any more where the border was.") : "No shortcuts. Each one was stopped within minutes, while the developer still had the file open."; };
      b.append(row(pick("Fence:", [["n", "a sentence in the handbook"], ["r", "a careful reviewer"], ["t", "a test in each run"]], v => { f = v; draw(); })), g, s); draw();
    } };

  S.modules = { at: [11, 8], title: "Draw an arrow", intro: "You are about to write a line with “using”. Which module uses which? See what the test says.",
    run(b) {
      const N = ["Controllers", "Notifications", "Services", "Data", "Models", "Common"], A = { Controllers: ["Notifications", "Services", "Models", "Common"], Notifications: ["Services", "Data", "Models", "Common"], Services: ["Data", "Models", "Common"], Data: ["Models", "Common"], Models: [], Common: [] }; let f = "Controllers", t = "Data"; const s = say();
      const draw = () => { const ok = A[f].includes(t), up = A[t].includes(f); s.className = "say " + (f === t || ok ? "ok" : "bad"); s.textContent = f === t ? "Inside a module, everything may use everything." : ok ? `${f} uses ${t}: allowed.` : `Not allowed by the design: ${f} uses ${t}. ` + (up ? `${t} uses ${f} already, so this would close a circle.` : f === "Controllers" ? "Ask a service." : `The arrow points up. ${f} should know nothing about ${t}.`); };
      b.append(row(pick("This module:", N.map(n => [n, n]), v => { f = v; draw(); })), row(pick("uses:", ["Data", "Services", "Notifications", "Models", "Common", "Controllers"].map(n => [n, n]), v => { t = v; draw(); })), s); draw();
    } };

  S.replay = { at: [11, 9], title: "Prepare now, or later?", intro: "Preparing for a change costs something each month. Changing later costs more at once. Compare.",
    run(b) {
      let p = 20, now = 2, each = 1, late = 5; const s = say(), o = el("div", "cols"); const f = x => x.toFixed(1); const draw = () => { const a = now + each * 24 / 10, c = p / 100 * late; o.replaceChildren(box(a <= c ? "ok" : "", "Prepare now", P(`${f(a)} days`), P(`${now} to build, ${f(each * 2.4)} for reading it in two years`, "small")), box(c < a ? "ok" : "", "Not yet", P(`${f(c)} days on average`), P(`${late} days, in ${p} of 100 cases`, "small"))); s.textContent = a <= c ? "Preparing pays off here. The change is likely enough." : `Wait. Most of the time, in ${100 - p} of 100 cases, the change never comes, and you would have paid for nothing.`; };
      b.append(range("How likely is the change in two years?", 0, 100, 20, v => { p = v; draw(); }, v => v + " %"), range("Changing it later costs:", 1, 30, 5, v => { late = v; draw(); }, v => plural(v, "day")), range("Extra reading each month:", 0, 5, 1, v => { each = v; draw(); }, v => f(v / 10) + " days"), o, s, el("p", "small", "The preparation itself costs 2 days here. Move the second slider to 30: this is what stored data or public addresses feel like.")); draw();
    } };

  S.mandate = { at: [11, 10], title: "When does it pay off?", intro: "Each team that reads foreign tables may be disturbed by each other team. Interfaces over the network cost a fixed effort for each team.", tip: "A simple model with invented numbers: each pair of teams costs 2 hours a month with shared tables, and each team costs 30 hours a month for its interface.",
    run(b) {
      const g = svg(420, 170, "Costs with shared tables and with interfaces"), s = say(), X = n => 34 + n * 9.3, Y = h => 146 - Math.min(132, h * 132 / 1600); const sh = n => n * (n - 1) / 2 * 2, it = n => n * 30; const draw = n => { g.clear(); g.add("line", { x1: 34, x2: 410, y1: 146, y2: 146, class: "axis" }); g.add("line", { x1: 34, x2: 34, y1: 10, y2: 146, class: "axis" }); [["l1", sh], ["l2", it]].forEach(([c, f]) => g.add("polyline", { class: c, fill: "none", points: [...Array(41)].map((_, i) => `${X(i)},${Y(f(i))}`).join(" ") })); g.add("line", { x1: X(n), x2: X(n), y1: 10, y2: 146, class: "thin" }); g.add("text", { x: 410, y: 164, "text-anchor": "end", class: "soft" }, "40 teams"); g.add("text", { x: 34, y: 164, class: "soft" }, "0"); s.textContent = `${plural(n, "team")}: ${sh(n).toLocaleString("en-US")} hours a month with shared tables (solid line), ${it(n).toLocaleString("en-US")} with interfaces (dashed line). ` + (sh(n) > it(n) ? "The interfaces are cheaper now." : sh(n) === it(n) ? "Both cost the same." : "Shared tables are cheaper."); };
      b.append(range("Teams:", 1, 40, 5, draw), g, s); draw(5);
    } };

  /* ---------- chapter 12 ---------- */
  S.endure = { at: [12, 1], title: "What matters most?", intro: "Choose a program. Which demands would you put first?",
    run(b) {
      const D = ["Easy to change", "Easy to test", "Fast", "Safe", "Can grow", "Quickly finished"], P = [["A program that buys and sells shares in a millionth of a second", [2, 3], "Here, speed decides, and mistakes cost money. People accept code that is harder to read."], ["TaskFlow: it will get new wishes for years", [0, 1], "Each change must be cheap, and you must see at once whether something broke."], ["A page for a party next Saturday", [5], "On Sunday, it is thrown away. Each wall would be a waste."], ["A new game that may have ten million players on the first day", [4, 2], "If it cannot grow, the first day is also the last."], ["Patient files of a hospital", [3, 1], "Nobody else may see them, and nothing may get lost."]]; let p = 1; const on = new Set(), o = el("div"), s = say();
      const draw = () => { o.replaceChildren(...D.map((d, i) => row(check(" " + d, on.has(i), v => { v ? on.add(i) : on.delete(i); judge(); })))); judge(); }, judge = () => { const [, g, t] = P[p], hit = g.filter(x => on.has(x)).length, n = on.size; s.className = "say " + (n && hit === g.length && n <= 3 ? "ok" : ""); s.textContent = !n ? "Choose one to three." : n > 3 ? "If everything is important, nothing decides. Choose at most three." : hit === g.length ? t : `${hit} of the ${g.length} that we would name.`; };
      b.append(row(pick("Program:", P.map((x, i) => [i, x[0]]), v => { p = +v; on.clear(); draw(); })), o, s); b.querySelector("select").value = 1; draw();
    } };

  S.floorplan = { at: [12, 2], title: "On which floor does it belong?", intro: "Put each piece of TaskFlow on its floor.",
    run: sorter([["w", "Web"], ["a", "Application"], ["d", "Domain"], ["i", "Infrastructure"]], [
      ["IsDueSoon(today, days)", "d", "A rule about one task.", { w: "Each page would have its own version.", a: "It concerns only one task, so it can stand on the task.", i: "It has nothing to do with technology." }],
      ["The redirect back to the list after a click", "w", "Only browsers know redirects.", { a: "The API would not want a redirect.", d: "A task knows nothing about pages.", i: "It is the answer to the visitor." }],
      ["Mark the task, then announce it", "a", "A thing that TaskFlow does, in steps.", { w: "Then the API would have to repeat it.", d: "A task does not know who listens.", i: "No technology is decided here." }],
      ["INSERT INTO Notifications …", "i", "The language of one certain kind of database.", { w: "The page would depend on the database.", a: "It says what it needs, and not how it is stored.", d: "The domain knows no storage." }],
      ["“The first account becomes the administrator.”", "a", "A rule that must know whether there are other accounts.", { w: "It would be lost with a second door.", d: "One account cannot know whether it is the first.", i: "The database stores it, but does not decide it." }]]) };

  S.flip = { at: [12, 3], title: "The detail changes", intro: "The company takes a new mail program with other commands. Which classes must be changed?",
    run(b) {
      let t = false, n = 4; const o = el("div", "servers"), s = say(); const draw = () => { const L = [...Array(n)].map((_, i) => [`Rule ${i + 1}`, !t]); if (t) L.push(["IMessages", false], ["MailMessages", true]); o.replaceChildren(...L.map(([x, c]) => { const d = el("div", "srv" + (c ? " bad" : "")); d.append(el("b", "", x), el("span", "", c ? "must change" : "stays")); return d; })); s.className = "say " + (t || n === 1 ? "ok" : "bad"); s.textContent = t ? "One adapter changes. No rule is touched, and no rule must be tested again." : n === 1 ? "With one rule, this is no drama. It is still a rule that changes because of a detail." : `${n} rules must be opened, although no rule has changed.`; };
      b.append(range("Rules that send messages:", 1, 7, 4, v => { n = v; draw(); }), row(check(" The arrow is turned around", false, v => { t = v; draw(); })), o, s); draw();
    } };

  S.sockets12 = { at: [12, 4], title: "Plug something in", intro: "The use case LendBook is in the middle. Choose what stands on the left and on the right.",
    run(b) {
      let l = "page", r = "db"; const o = el("div", "pipe"), s = say(); const L = { page: ["A page", "the library desk"], app: ["A request from a phone", "the app for members"], test: ["A test", "checks the rules"] }, R = { mem: ["A list in memory", "gone when the program ends"], file: ["A file", "one computer, one user"], db: ["A database", "many users at the same time"], err: ["One that fails", "to see what the user gets to read"] };
      const draw = () => { o.replaceChildren(el("span", "step hot", L[l][0]), el("span", "step", "LendBook (unchanged)"), el("span", "step", "ILoans (unchanged)"), el("span", "step hot", R[r][0])); s.className = "say ok"; s.textContent = `On the left: ${L[l][1]}. On the right: ${R[r][1]}. ` + (l === "test" && r === "mem" ? "Together: thousands of checks in a second." : l === "test" && r === "err" ? "You can see what happens when the disk is full, without filling a disk." : l === "test" ? "This test checks the adapter as well. It is slower, and you need a few of them." : r === "mem" ? "Good for a demonstration. After a restart, all books are back on the shelf." : r === "err" ? "Not for real visitors, please." : "The program in real use."); };
      b.append(row(pick("Left:", Object.keys(L).map(k => [k, L[k][0]]), v => { l = v; draw(); })), row(pick("Right:", Object.keys(R).map(k => [k, R[k][0]]), v => { r = v; draw(); })), o, s); b.querySelectorAll("select")[1].value = "db"; draw();
    } };

  S.whererule = { at: [12, 5], title: "Who notices it?", intro: "Something wrong arrives. Which of the four guards notices it first?",
    run(b) {
      const G = ["Web", "Application", "Domain", "Database"], C = [["The title is empty", 0, "The form says it at once, next to the field."], ["The date is “tomorrow-ish”", 0, "This is no date. Nobody further inside has to think about it."], ["The project belongs to somebody else", 1, "The form is filled in correctly. Only the application knows who owns what."], ["Two people register the same address in the same moment", 3, "Both checks said “free”. Only the database sees both of them."], ["A new job in the program creates a loan without a book", 2, "No form was involved here. The thing itself refuses."]], o = el("div", "pipe"), s = say(); const draw = v => { const [, g, t] = C[v]; o.replaceChildren(...G.map((x, i) => el("span", "step" + (i === g ? " hot" : ""), i < g ? x + ": lets it pass" : i === g ? x + ": stops it" : x + ": never sees it"))); s.textContent = t; };
      b.append(row(pick("What arrives:", C.map((c, i) => [i, c[0]]), v => draw(+v))), o, s); draw(0);
    } };

  S.thirddoor = { at: [12, 6], title: "Three doors", intro: "Completing a task has three steps. Open more doors, and add a fourth step. Where must you remember it?",
    run(b) {
      let d = 2, u = false, f = false; const o = el("div", "cols"), s = say(), D = ["The page", "The API", "An answer by e-mail", "A voice command"]; const draw = () => { const st = ["mark", "log", "announce", ...(f ? ["thank Ana"] : [])]; o.replaceChildren(...D.slice(0, d).map(x => box("", x, P(u ? "calls CompleteTask" : st.join(" → "), "small"))), ...(u ? [box("ok", "CompleteTask", P(st.join(" → "), "small"))] : [])); s.className = "say " + (u || d === 1 ? "ok" : "bad"); s.textContent = u ? `The ${st.length} steps stand in one place, for ${plural(d, "door")}.` : d === 1 ? "One door: the steps may simply stand there." : `The ${st.length} steps are written down ${d} times. If you forget one of them in one door, no compiler tells you.`; };
      b.append(range("Doors:", 1, 4, 2, v => { d = v; draw(); }), row(check(" A new step: thank Ana", false, v => { f = v; draw(); })), row(check(" Use a class for the use case", false, v => { u = v; draw(); })), o, s); draw();
    } };

  S.moveit = { at: [12, 7], title: "Does it compile?", intro: "You write a line of code. Choose in which project, and which class it uses.",
    run(b) {
      const R = { Domain: [], Application: ["Domain"], Infrastructure: ["Application", "Domain"], Web: ["Application", "Infrastructure", "Domain"] }, C = [["TaskItem", "Domain"], ["CompleteTask", "Application"], ["INotificationQueries", "Application"], ["TaskFlowDbContext", "Infrastructure"], ["TasksController", "Web"]]; let p = "Application", c = 3; const s = say();
      const draw = () => { const [n, h] = C[c], ok = p === h || R[p].includes(h), bad = ok && p === "Web" && h === "Infrastructure"; s.className = "say " + (ok && !bad ? "ok" : "bad"); s.textContent = ok ? (bad ? `It compiles, because Program.cs needs this reference. In a controller, it is still not allowed, and the test from Chapter 11 says so.` : p === h ? `${n} is in the same project.` : `${p} may use ${h}, so ${n} can be used.`) : `error CS0246: The type or namespace name '${n}' could not be found. ${p} has no reference to ${h}.`; };
      b.append(row(pick("I am in:", ["Application", "Domain", "Infrastructure", "Web"].map(x => [x, x]), v => { p = v; draw(); })), row(pick("I use:", C.map((x, i) => [i, x[0]]), v => { c = +v; draw(); })), s); b.querySelectorAll("select")[1].value = 3; draw();
    } };

  S.swapdb = { at: [12, 8], title: "Which project changes?", intro: "Choose a wish, and compare TaskFlow before and after the move.",
    run(b) {
      const W = [["Another database", ["Notifier", "ReadyTasksObserver", "DueReminders", "AccountService", "the repositories"], ["Infrastructure"], "Before, classes with rules had to be opened."], ["A new color for late tasks", ["a view"], ["Web"], "Here, nothing was wrong before either."], ["A reminder three days before instead of two", ["the settings"], ["the settings"], "No code at all. It was prepared for this in the first book."], ["Test “who hears about it?” without a database", ["not possible"], ["a fake for the port"], "The rule can be asked alone now."], ["A task gets a field “effort in hours”", ["TaskItem", "the form", "a migration"], ["Domain", "Application", "Infrastructure", "Web"], "This is the price. The same changes are spread over more projects."]], o = el("div", "cols"), s = say(); const draw = v => { const [, a, c, t] = W[v]; o.replaceChildren(box("", "Before", ...a.map(x => P(x, "small"))), box("", "After", ...c.map(x => P(x, "small")))); s.textContent = t; };
      b.append(row(pick("Wish:", W.map((w, i) => [i, w[0]]), v => draw(+v))), o, s); draw(0);
    } };

  S.howmuch = { at: [12, 9], title: "Which step fits?", intro: "Describe your situation. The advice follows the table above.", tip: "This is a rule of thumb, and no law.",
    run(b) {
      let d = 1, y = 1, m = true; const s = say(), o = el("div", "pipe"), T = ["Folders", "+ a test for the borders", "+ projects", "+ modules with their own data"]; const draw = () => { const k = y <= 1 && d <= 3 ? 0 : d > 15 ? 3 : m ? 1 : d <= 2 && y <= 3 ? 1 : 2; o.replaceChildren(...T.map((t, i) => el("span", "step" + (i <= k ? " hot" : ""), t))); s.textContent = [`${plural(d, "developer")}, a short life: keep it simple. A few folders and a handful of tests.`, m ? "The borders still move. A test is moved in a minute, and a project in an hour." : "You can remember the borders, and a test helps you with it.", "The borders are quiet, and the program will live long. Now the compiler can take over.", "Many people in one program. Give each team a module with a door, and with its own data."][k]; };
      b.append(range("Developers:", 1, 40, 1, v => { d = v; draw(); }), range("The program will live for:", 1, 15, 1, v => { y = v; draw(); }, v => plural(v, "year")), row(check(" We still move classes around each week", true, v => { m = v; draw(); })), o, s); draw();
    } };

  S.tangles = { at: [12, 10], title: "Cut it, or untangle it?", intro: "Two parts of a program call each other in many places while one page is built. Put a network between them, or untangle them first.", tip: "Simple model: a call inside a program takes practically no time. Through the network, it takes 2 ms and fails once in 10,000 times.",
    run(b) {
      let c = 100, net = true, u = false; const s = say(), o = el("div", "cols"); const draw = () => { const n = u ? 2 : c, ms = net ? n * 2 : 0, f = net ? 1 - Math.pow(0.9999, n) : 0, pm = f * 100; o.replaceChildren(box("", "Calls for one page", P(n)), box(ms > 50 ? "bad" : "ok", "Extra waiting", P(net ? ms + " ms" : "0 ms")), box(pm > 0.5 ? "bad" : "ok", "Pages that fail", P(pm < 0.005 ? "0 %" : pm.toFixed(2) + " %"))); s.textContent = net ? (u ? "Untangled first: two calls through the door. Now a network is bearable, if you really need it." : "All the tangles are still there. Now each of them costs time and can fail.") : u ? "Two calls through a door, and no network. This is what Shopify chose." : "Tangled, but quick and safe while it runs. The trouble shows up when you change it."; };
      b.append(range("Calls between the two parts:", 10, 300, 100, v => { c = v; draw(); }), row(check(" A network between them", true, v => { net = v; draw(); })), row(check(" Untangled first", false, v => { u = v; draw(); })), o, s); draw();
    } };

  /* ---------- chapter 13 ---------- */
  S.hidden = { at: [13, 1], title: "Does it hide a helper?", intro: "Read each line. Could a test choose what happens here?",
    run: sorter([["h", "Hidden helper"], ["n", "No problem"]], [
      ["var rates = File.ReadAllText(\"rates.csv\");", "h", "A file on this computer. In a test or on the server, it may be missing.", { n: "What happens if the file is not there?" }],
      ["var total = new Money(12.50m);", "n", "A value. It does nothing by itself.", { h: "A test has no reason to replace it." }],
      ["if (_clock.GetUtcNow().Hour > 18)", "n", "The clock was handed in, so the test chooses the time.", { h: "Look at the underscore: it is a field that came through the constructor." }],
      ["var code = Random.Shared.Next(1000, 9999);", "h", "Chance. A test cannot know what comes out.", { n: "Which value would your test expect?" }],
      ["await new HttpClient().GetStringAsync(url);", "h", "The network, and a helper that was created inside.", { n: "What does the test do without the internet?" }]]) };

  S.handin = { at: [13, 2], title: "Choose the helpers", intro: "You test the rule “no reminder on weekends”. Choose what the class gets.",
    run(b) {
      let c = "r", m = "r"; const s = say(); const draw = () => { const ok = c !== "r" && m === "f"; s.className = "say " + (ok ? "ok" : "bad"); s.textContent = m === "r" && c === "r" ? "You need a mail server, and you have to wait for the right day. Each run sends a real mail." : m === "r" ? "The day is fine, but each run of the test sends a real mail to Ana." : c === "r" ? "No mail goes out. But on Saturday, the test gives another result than on Friday." : c === "sa" ? "Saturday, whenever you like. Expected: 0 messages. The test takes a few milliseconds." : "Friday, whenever you like. Expected: 1 message. The test takes a few milliseconds."; };
      b.append(row(pick("Clock:", [["r", "the real one"], ["fr", "stopped on a Friday"], ["sa", "stopped on a Saturday"]], v => { c = v; draw(); })), row(pick("Mail:", [["r", "the real server"], ["f", "one that takes notes"]], v => { m = v; draw(); })), s); draw();
    } };

  S.tree = { at: [13, 3], title: "Build the tree", intro: "Somebody asks for the TasksController. Go through the steps of the container.",
    run(b) {
      const E = [[0, "TasksController", "Is there a recipe? Yes. Its constructor needs CompleteTask."], [1, "CompleteTask", "Needs a repository and the events."], [2, "ITaskRepository → EfTaskRepository", "The recipe names another class than the one that was asked for. It needs the database context."], [3, "TaskFlowDbContext", "Needs only settings. It can be created: the first finished object."], [2, "TaskEvents", "Needs all observers."], [3, "ReadyTasksObserver", "Needs, among others, the database context. In this request, there is one already, so it is used again."]], o = el("div", "pipe"), s = say(); const draw = v => { o.replaceChildren(...E.slice(0, v).map(([d, n], i) => { const e = el("span", "step" + (i === v - 1 ? " hot" : ""), n); e.style.marginLeft = d * 14 + "px"; return e; })); s.textContent = v === E.length ? E[v - 1][2] + " Then everything is put together, from the bottom to the top." : E[v - 1][2]; };
      b.append(range("Step:", 1, 6, 1, draw), o, s); draw(1);
    } };

  S.lives = { at: [13, 4], title: "Who shares it?", intro: "Choose a lifetime, and send requests. In each request, the page and the menu ask for the object.",
    run(b) {
      let l = "scoped", n = 0, last = 0, one = null, R = []; const o = el("div", "cols"), s = say(); const draw = () => { o.replaceChildren(...R.map(([a, c], i) => box("", `Request ${n - R.length + i + 1}`, P(`page: #${a}`), P(`menu: #${c}`)))); s.textContent = !n ? "No request yet." : `${plural(last, "object")} for ${plural(n, "request")}. ` + { transient: "Nobody shares anything.", scoped: "The page and the menu share one, and the next request gets a fresh one.", singleton: "All share one. It must not remember anything about anybody." }[l]; }; const reset = () => { n = last = 0; one = null; R = []; draw(); };
      b.append(row(pick("Lifetime:", ["scoped", "transient", "singleton"].map(x => [x, x]), v => { l = v; reset(); })), row(btn("Send a request", () => { n++; let r; if (l === "singleton") { one ??= ++last; r = [one, one]; } else if (l === "scoped") { ++last; r = [last, last]; } else r = [++last, ++last]; R = [...R, r].slice(-4); draw(); }, "btn"), btn("Start again", reset, "btn alt")), o, s); draw();
    } };

  S.captive = { at: [13, 5], title: "Two visitors, one shop", intro: "Choose the lifetimes, and let Ana and Ben shop.",
    run(b) {
      let c = "singleton", k = "scoped", v = false; const o = el("div", "cols"), s = say(); const draw = () => { const cap = c === "singleton" && k === "scoped"; if (v && cap) { o.replaceChildren(); s.className = "say bad"; s.textContent = "The program does not start: Cannot consume scoped service 'Basket' from singleton 'Checkout'. Nobody sees a foreign basket."; return; } const shared = c === "singleton" || k === "singleton"; o.replaceChildren(box("ok", "Ana sees", P("Book")), box(shared ? "bad" : "ok", "Ben sees", P(shared ? "Book, Lamp" : "Lamp"))); s.className = "say " + (shared ? "bad" : "ok"); s.textContent = k === "singleton" ? "One basket for the whole shop. The check says nothing, because this is legal, and it is still nonsense." : cap ? "The checkout was created for Ana and keeps her basket. No error message appears." : "Each visitor has a checkout and a basket of his own."; };
      b.append(row(pick("Checkout:", [["singleton", "singleton"], ["scoped", "scoped"]], x => { c = x; draw(); })), row(pick("Basket:", [["scoped", "scoped"], ["singleton", "singleton"]], x => { k = x; draw(); })), row(check(" Check at the start", false, x => { v = x; draw(); })), o, s); draw();
    } };

  S.hellorace = { at: [13, 6], title: "When does it go wrong?", intro: "Ana’s request begins at 0. Ben’s begins a little later. Both write on the same note, and read it when the database has answered.",
    run(b) {
      let d = 50, w = 200, p = false; const g = svg(420, 110, "Two requests over time"), s = say(); const draw = () => { const X = t => 60 + t * 0.58; g.clear(); [["Ana", 0, w, 18], ["Ben", d, d + 60, 58]].forEach(([n, a, e, y]) => { g.add("text", { x: 6, y: y + 15 }, n); g.add("rect", { x: X(a), y, width: Math.max(3, X(e) - X(a)), height: 20, class: n === "Ana" ? "stale" : "hit" }); }); g.add("text", { x: 60, y: 102, class: "soft" }, "0 ms"); g.add("text", { x: 408, y: 102, "text-anchor": "end", class: "soft" }, "600 ms"); const bad = !p && d < w; s.className = "say " + (bad ? "bad" : "ok"); s.textContent = p ? "The name travels with the call. The times do not matter." : bad ? `Ben writes his name at ${d} ms, while Ana is still waiting. At ${w} ms, her page reads: Hello, Ben!` : `Ana is finished at ${w} ms, before Ben comes at ${d} ms. This time, all is well.`; };
      b.append(range("Ben comes after:", 0, 400, 50, v => { d = v; draw(); }, v => v + " ms"), range("Ana’s database needs:", 20, 500, 200, v => { w = v; draw(); }, v => v + " ms"), row(check(" Hand the name on as a parameter", false, v => { p = v; draw(); })), g, s); draw();
    } };

  S.crowd = { at: [13, 7], title: "Who really belongs here?", intro: "The class accepts an order. Take out the helpers that only react to it.",
    run(b) {
      const H = [["Orders", 1], ["Stock", 1], ["Prices", 1], ["Payments", 1], ["Mail", 0], ["PDF", 0], ["Statistics", 0]], on = H.map(() => true), o = el("div", "cols"), s = say(); const draw = () => { const n = on.filter(Boolean).length, wrong = H.filter((h, i) => h[1] && !on[i]), left = H.filter((h, i) => !h[1] && on[i]); o.replaceChildren(box(n > 5 ? "bad" : "ok", "The constructor asks for", ...H.filter((h, i) => on[i]).map(h => P(h[0], "small"))), box("", "Listen to “order accepted”", ...H.filter((h, i) => !on[i]).map(h => P(h[0], "small")))); s.className = "say " + (wrong.length ? "bad" : left.length ? "" : "ok"); s.textContent = wrong.length ? `Without ${wrong[0][0].toLowerCase()}, the order cannot be accepted at all. This is no reaction.` : left.length ? `${plural(n, "helper")}. Would the order still be valid if ${left[0][0] === "PDF" ? "the PDF" : left[0][0].toLowerCase()} came a minute later?` : "Four helpers, one job: accept the order. The others react when it is done."; };
      H.forEach((h, i) => b.append(row(check(" " + h[0], true, v => { on[i] = v; draw(); })))); b.append(o, s); draw();
    } };

  S.gap = { at: [13, 8], title: "Where is it noticed?", intro: "Somebody writes AddSingleton<Notifier>(). Choose which guards exist.",
    run(b) {
      let t = false, p = false, r = false; const s = say(), o = el("div", "pipe"); const draw = () => { const G = [["On his own computer, in development", r], ["The tests, before the release", t], ["The start in production", p], ["The users", true]], k = G.findIndex(g => g[1]); o.replaceChildren(...G.map((g, i) => el("span", "step" + (i === k ? " hot" : ""), g[0] + (i === k ? ": noticed here" : i < k ? ": not noticed" : "")))); s.className = "say " + (k === 3 ? "bad" : "ok"); s.textContent = ["Within a minute. The file is still open.", "After some minutes. Nothing was released.", "The new version does not start, and the old one keeps running. Annoying, but nobody saw foreign data.", "After days or weeks, when somebody complains. Until then, data was mixed up."][k]; };
      b.append(row(check(" He starts the app before he saves his work", false, v => { r = v; draw(); })), row(check(" A test checks the services", false, v => { t = v; draw(); })), row(check(" The app checks itself in production", false, v => { p = v; draw(); })), o, s); draw();
    } };

  S.timetravel = { at: [13, 9], title: "Turn the clock", intro: "“Send invoice” is due on November 20. Turn the clock of the app, and read what the menu says.",
    run(b) {
      let d = 19, done = false; const s = say(), o = el("div", "cols"); const draw = () => { const od = !done && d > 20, soon = !done && d <= 20 && 20 - d <= 2; o.replaceChildren(box("", "Today", P(`November ${d}`)), box(od ? "bad" : "ok", "The menu says", P(od ? "1 overdue task" : "No overdue tasks"), ...(soon ? [P("1 due in the next 2 days", "small")] : []))); s.textContent = done ? "Done tasks are never overdue, no matter how far you turn the clock." : d === 20 ? "On the last day itself, it is not overdue yet. Good tests look at exactly this day." : od ? `The task is ${plural(d - 20, "day")} late.` : `There ${20 - d === 1 ? "is" : "are"} still ${plural(20 - d, "day")} left.`; };
      b.append(range("The clock of the app:", 15, 30, 19, v => { d = v; draw(); }, v => "November " + v), row(check(" The task is done", false, v => { done = v; draw(); })), o, s); draw();
    } };

  S.pool = { at: [13, 10], title: "Borrow, use, wash", intro: "Requests borrow a context from the pool. Somebody has added a field for the user, and Entity Framework does not know it.",
    run(b) {
      let own = false, n = 0, user = null; const N = ["Ana", "Ben", "Cleo", "Dan"], o = el("div", "cols"), s = say(); const draw = t => { o.replaceChildren(box("", "The context before the request", P("loaded tasks: none (washed)", "small"), P("own field: " + (own ? user ?? "empty" : "there is none"), "small"))); s.textContent = t; }; const reset = () => { n = 0; user = null; s.className = "say"; draw("The context waits in the pool."); };
      b.append(row(check(" The context has a field of its own", false, v => { own = v; reset(); })), row(btn("The next request", () => { const who = N[n % 4], old = user; n++; const bad = own && old; s.className = "say " + (bad ? "bad" : "ok"); user = who; draw(bad ? `${who} borrows the context and finds “${old}” in the field. If the code forgets to set it, ${who} sees ${old}’s tasks.` : `${who} borrows the context, works with it, and gives it back. Entity Framework washes it.`); }, "btn"), btn("Start again", reset, "btn alt")), o, s); reset();
    } };

  /* ---------- chapter 14 ---------- */
  S.moving = { at: [14, 1], title: "Ana moves", intro: "Ana’s address stands in each of her orders. Somebody changes some of the rows. How many answers does the data give?",
    run(b) {
      let n = 5, c = 2, two = false; const o = el("div", "cols"), s = say(); const draw = () => { const k = Math.min(c, n); o.replaceChildren(...(two ? [box("ok", "Customers", P("7: Ana, new address", "small")), box("", "Orders", ...[...Array(n)].map((_, i) => P(`order ${i + 1} → customer 7`, "small")))] : [...Array(n)].map((_, i) => box(i < k ? "ok" : k ? "bad" : "", `Order ${i + 1}`, P(i < k ? "Ana, new address" : "Ana, old address", "small"))))); const bad = !two && k > 0 && k < n; s.className = "say " + (bad ? "bad" : "ok"); s.textContent = two ? "One row was changed, and all orders point to it. There is nothing to forget." : k === 0 ? "Nobody has changed anything yet. All rows agree, and all are out of date." : bad ? `The data gives two answers. ${plural(n - k, "row")} still ${n - k === 1 ? "says" : "say"} the old address.` : `All ${n} rows were changed. This time, nobody forgot one.`; };
      b.append(range("Orders of Ana:", 1, 8, 5, v => { n = v; draw(); }), range("Rows that are changed:", 0, 8, 2, v => { c = v; draw(); }), row(check(" Two tables", false, v => { two = v; draw(); })), o, s); draw();
    } };

  S.deleteit = { at: [14, 2], title: "Delete the project", intro: "The project “Office move” has three tasks. Choose the rule, and delete it.",
    run(b) {
      let r = "r", d = false; const o = el("div", "cols"), s = say(); const draw = () => { const gone = d && r !== "r"; o.replaceChildren(box(d && r === "r" ? "bad" : "", "Projects", P(gone ? "(deleted)" : "1: Office move")), box("", "Tasks", ...["Order boxes", "Call movers", "Return the keys"].map(t => P(d && r === "c" ? "(deleted)" : `${t} → ${d && r === "n" ? "no project" : "project 1"}`, "small")))); s.textContent = !d ? "Nothing has happened yet." : { r: "Refused: there are still tasks in it. Somebody must move or finish them first. This is how TaskFlow does it.", c: "The project is gone, and three tasks with it. Did Ana want that? She only wanted to tidy up.", n: "The project is gone, and the tasks are still there, without a project." }[r]; };
      b.append(row(pick("Rule:", [["r", "refuse"], ["c", "delete the tasks too"], ["n", "clear the arrow"]], v => { r = v; d = false; draw(); })), row(btn("Delete the project", () => { d = true; draw(); }, "btn"), btn("Take it back", () => { d = false; draw(); }, "btn alt")), o, s); draw();
    } };

  S.guard = { at: [14, 3], title: "Through which door?", intro: "Something wrong shall get into the database. Choose the way and which guards exist.",
    run(b) {
      let w = 0, p = true, c = false; const W = [["Ana types it into the form", true], ["An import at night writes it directly", false], ["Two requests in the same millisecond", false], ["A colleague repairs something by hand", false]], s = say(); const draw = () => { const [n, door] = W[w], a = p && door; s.className = "say " + (a || c ? "ok" : "bad"); s.textContent = a ? "The program stops it, with a friendly message next to the field." : c ? (door ? "The database stops it. But Ana reads a message that was written for developers." : "The program never sees it, or it says yes twice. The database stops it.") : door ? "Nobody checks. It is in the database." : p ? `${n}: this goes past the check in the program. It is in the database now.` : "Nobody checks. It is in the database."; };
      b.append(row(pick("Way:", W.map((x, i) => [i, x[0]]), v => { w = +v; draw(); })), row(check(" The program checks", true, v => { p = v; draw(); })), row(check(" The database has a constraint", false, v => { c = v; draw(); })), s); draw();
    } };

  S.phonebook = { at: [14, 4], title: "Sorted by what?", intro: "Twelve tasks. We look for the tasks of user 2 before day 20. Choose how the index is sorted.",
    run(b) {
      const T = [[1, 5], [1, 18], [1, 27], [2, 3], [2, 11], [2, 16], [2, 24], [3, 2], [3, 9], [3, 14], [3, 21], [4, 7]]; let o = "u"; const g = svg(420, 84, "Twelve rows in the order of the index"), s = say(); const draw = () => { const L = o === "u" ? [...T] : o === "d" ? [...T].sort((a, c) => a[1] - c[1]) : [5, 0, 9, 3, 11, 7, 1, 6, 8, 4, 10, 2].map(i => T[i]); let look; if (o === "u") look = L.map(t => t[0] === 2 && t[1] < 20 ? 2 : 0); else if (o === "d") look = L.map(t => t[1] < 20 ? (t[0] === 2 ? 2 : 1) : 0); else look = L.map(t => t[0] === 2 && t[1] < 20 ? 2 : 1); g.clear(); L.forEach(([u, d], i) => { const x = 4 + i * 34.5; g.add("rect", { x, y: 14, width: 31, height: 44, class: ["hit", "warnfill", "stale"][look[i]] }); g.add("text", { x: x + 15, y: 32, "text-anchor": "middle", class: look[i] === 2 ? "w" : "" }, "u" + u); g.add("text", { x: x + 15, y: 50, "text-anchor": "middle", class: look[i] === 2 ? "w" : "" }, "d" + d); }); const n = look.filter(Boolean).length; s.textContent = `${n} rows are looked at, and 3 of them match. ` + { u: "The matches stand side by side. (A few steps by halves lead to the first one.)", d: "All days before 20 stand together, but they belong to all users.", n: "Without an order, each row must be looked at." }[o]; };
      const key = el("p", "key"); key.innerHTML = '<span><i class="stale"></i> a match</span> <span><i class="warnfill"></i> looked at for nothing</span> <span><i class="hit"></i> not looked at</span>'; b.append(row(pick("Sorted by:", [["u", "user, then day"], ["d", "day, then user"], ["n", "not at all"]], v => { o = v; draw(); })), g, key, s); draw();
    } };

  S.power = { at: [14, 5], title: "When does the power fail?", intro: "A transfer of 30 from Ana to Ben. Choose the moment in which the power fails.",
    run(b) {
      let t = true, m = 1; const M = ["before the first step", "after taking from Ana", "after giving to Ben, before the commit", "after the commit", "not at all"], o = el("div", "cols"), s = say(); const draw = () => { let a = 100, n = 0; if (t) { if (m >= 3) { a = 70; n = 30; } } else { if (m >= 1) a = 70; if (m >= 2) n = 30; } o.replaceChildren(box("", "Ana", P(a)), box("", "Ben", P(n)), box(a + n === 100 ? "ok" : "bad", "Together", P(a + n))); s.className = "say " + (a + n === 100 ? "ok" : "bad"); s.textContent = a + n !== 100 ? "30 are missing, and nobody has them." : t && m === 1 || t && m === 2 ? "After the restart, the database takes back the half-finished work. Ana can try again." : t && m === 3 ? "It was committed, so it stands in the log and survives." : m === 2 && !t ? "Lucky. Both steps were just finished." : m === 0 ? "Nothing had begun." : "All is well."; };
      b.append(range("The power fails:", 0, 4, 1, v => { m = v; draw(); }, v => M[v]), row(check(" With a transaction", true, v => { t = v; draw(); })), o, s); draw();
    } };

  S.lamps = { at: [14, 6], title: "Who reads when?", intro: "Ten lamps. Sale A takes 3, sale B takes 4. Click the steps in an order of your choice.",
    run(b) {
      let db = 10, a = null, c = null, da = false, dc = false, log = []; const o = el("div", "cols"), s = say(), B = []; const draw = () => { o.replaceChildren(box("", "A has read", P(a ?? "–")), box("", "B has read", P(c ?? "–")), box(da && dc ? (db === 3 ? "ok" : "bad") : "", "In the database", P(db))); B[0].disabled = a != null; B[1].disabled = a == null || da; B[2].disabled = c != null; B[3].disabled = c == null || dc; s.className = "say " + (da && dc ? (db === 3 ? "ok" : "bad") : ""); s.textContent = da && dc ? (db === 3 ? "3 is right. The second sale had read after the first one had written." : `${db}, but it should be 3. Both had read 10, and the last one has overwritten the other.`) : log.at(-1) ?? "Try first: A reads, A writes, B reads, B writes. Then mix the order."; };
      B.push(btn("A reads", () => { a = db; log.push(`A sees ${db} lamps.`); draw(); }, "btn"), btn("A writes", () => { db = a - 3; da = true; log.push(`A writes ${a} − 3 = ${db}.`); draw(); }, "btn"), btn("B reads", () => { c = db; log.push(`B sees ${db} lamps.`); draw(); }, "btn"), btn("B writes", () => { db = c - 4; dc = true; log.push(`B writes ${c} − 4 = ${db}.`); draw(); }, "btn")); b.append(row(B[0], B[1]), row(B[2], B[3]), row(btn("Start again", () => { db = 10; a = c = null; da = dc = false; log = []; draw(); }, "btn alt")), o, s); draw();
    } };

  S.protect = { at: [14, 7], title: "Choose the protection", intro: "Which one fits best?",
    run: sorter([["c", "Constraint"], ["s", "One statement"], ["v", "Version"], ["t", "Taking turns"]], [
      ["A song counts how often it was played.", "s", "SET Plays = Plays + 1. Nobody reads before.", { c: "There is no rule that could be broken.", v: "Hundreds would be refused each minute.", t: "All would stand in line for a tiny sum." }],
      ["Two colleagues write on the same report.", "v", "They need minutes, and a person must decide.", { c: "Both texts are allowed.", s: "You cannot calculate the new text from the old one.", t: "One of them would have to wait until the other one comes back from lunch." }],
      ["No two customers with the same number.", "c", "UNIQUE. The database checks it each time.", { s: "The rule compares two rows.", v: "Two new rows have no old version.", t: "It would work, but the constraint is simpler and guards all doors." }],
      ["A table in a restaurant may be reserved only if no other reservation overlaps.", "t", "You must look at other rows first, and then write.", { c: "In most databases, overlapping times cannot be written as a simple constraint.", s: "Looking at all others and writing is more than one simple change.", v: "A new reservation has no old version." }]]) };

  S.planreader = { at: [14, 8], title: "Read the plan", intro: "Choose a question and the indexes that exist. What does the plan say?",
    run(b) {
      let q = 0, ix = "u"; const Q = ["WHERE UserId = 7 AND Due < '2026-12-01'", "WHERE UserId = 7", "WHERE Due < '2026-12-01'", "WHERE Title = 'Call Ben'"], s = say(), pre = el("pre"), n = [4000, 4000, 200000, 200000]; const draw = () => { const both = ix === "ud", u = ix !== "n" && q < 2; let p, t, r; if (u) { p = `SEARCH Tasks USING INDEX (UserId=?${both && q === 0 ? " AND Due<?" : ""})`; r = both && q === 0 ? "only the matching rows are read" : "all rows of this user are read"; } else { p = "SCAN Tasks"; r = "all rows of all users are read"; } pre.textContent = p; s.className = "say " + (u ? "ok" : ""); s.textContent = (u ? (q === 0 ? (both ? "Both conditions stand in the brackets: " : "Only the user stands in the brackets: ") : "The user stands in the brackets: ") : q === 2 && ix !== "n" ? "The index begins with the user, and the question does not name one: " : ix === "n" ? "No index: " : "There is no index for titles: ") + r + "."; };
      b.append(row(pick("Question:", Q.map((x, i) => [i, x]), v => { q = +v; draw(); })), row(pick("Index:", [["u", "user"], ["ud", "user, then date"], ["n", "none"]], v => { ix = v; draw(); })), pre, s); draw();
    } };

  S.race = { at: [14, 9], title: "Two arrows at once", intro: "Two tabs add opposite arrows. Choose where the transaction begins, and go through the time step by step.",
    run(b) {
      let w = "n", t = 0; const o = el("div", "cols"), s = say(); const E = { n: [["reads: no arrows", "–"], ["no circle", "reads: no arrows"], ["saves text → logo", "no circle"], ["done", "saves logo → text"]], w: [["reads: no arrows", "–"], ["no circle", "reads: no arrows"], ["begins, saves, commits", "no circle"], ["done", "begins, saves, commits"]], b: [["begins, reads: no arrows", "wants to begin, and waits"], ["no circle, saves", "waits"], ["commits", "begins, reads: text → logo"], ["done", "a circle! refuses"]] }; const draw = () => { const L = E[w].slice(0, t); o.replaceChildren(box("", "Tab 1", ...L.map(x => P(x[0], "small"))), box("", "Tab 2", ...L.map(x => P(x[1], "small")))); const end = t === 4; s.className = "say " + (end ? (w === "b" ? "ok" : "bad") : ""); s.textContent = !end ? (t ? "Go on." : "Click to let time pass.") : w === "b" ? "One arrow, and one friendly refusal. The second tab has seen the truth." : w === "w" ? "Two arrows: a circle. The transaction was around the saving, but the look came before it." : "Two arrows: a circle. Both tabs were right when they looked."; };
      b.append(row(pick("The transaction begins:", [["n", "there is none"], ["w", "right before saving"], ["b", "before the first look"]], v => { w = v; t = 0; draw(); })), row(btn("Next moment", () => { if (t < 4) t++; draw(); }, "btn"), btn("Start again", () => { t = 0; draw(); }, "btn alt")), o, s); draw();
    } };

  S.bridge = { at: [14, 10], title: "Old and new program at the same time", intro: "During a release, both versions run for some minutes. Go through the steps, and see whether both are satisfied.",
    run(b) {
      let q = false, k = 1; const A = [["Only the column Due", "reads Due, writes Due", "–"], ["DueAt is added, still empty", "reads Due, writes Due", "reads Due, writes both"], ["The old rows are filled", "reads Due, writes both", "reads DueAt, writes both"], ["Both columns are full", "reads DueAt, writes both", "writes only DueAt"], ["Due is removed", "reads and writes DueAt", "–"]], o = el("div", "cols"), s = say(); const draw = () => { if (q) { o.replaceChildren(box("", "The table", P("Due was renamed to DueAt", "small")), box("bad", "Old program", P("asks for Due: no such column", "small")), box("ok", "New program", P("asks for DueAt", "small"))); s.className = "say bad"; s.textContent = "Until the last server has the new version, a part of the pages fails. And you cannot go back to the old version."; return; } const [t, a, c] = A[k - 1]; o.replaceChildren(box("", "The table", P(t, "small")), box("ok", "Old program", P(a, "small")), box("ok", "New program", P(c, "small"))); s.className = "say ok"; s.textContent = k === 5 ? "Some weeks later, when nobody writes or reads Due any more." : "Each program finds what it needs, and you can go back one step."; };
      b.append(row(check(" Everything in one step", false, v => { q = v; draw(); })), range("Step:", 1, 5, 1, v => { k = v; draw(); }), o, s); draw();
    } };

  S.flood14 = { at: [14, 11], title: "Many requests, one gap", intro: "An account has 10 coins. Somebody sends many requests at once: “move 10 coins to my other account”.", tip: "Simple model: one request arrives each tenth of a millisecond, and all that come before the first one has written see the old balance.",
    run(b) {
      let n = 100, gap = 5, p = false; const o = el("div", "cols"), s = say(); const draw = () => { const k = p ? 1 : Math.min(n, Math.max(1, Math.round(gap * 10))); o.replaceChildren(box("", "Requests that said yes", big(k)), box(k > 1 ? "bad" : "ok", "Coins in the other account", big(k * 10))); s.className = "say " + (k > 1 ? "bad" : "ok"); s.textContent = k > 1 ? `Out of 10 coins, ${k * 10} have become. ${n > k ? "Later requests were refused, but it was too late." : ""}` : p ? "The first request takes the coins. All others change no row, and get a no." : "This time, one request was finished before the next one came."; };
      b.append(range("Requests at once:", 1, 300, 100, v => { n = v; draw(); }), range("Time between looking and writing:", 0, 20, 5, v => { gap = v; draw(); }, v => v + " ms"), row(check(" One statement that looks and takes", false, v => { p = v; draw(); })), o, s); draw();
    } };

  /* ---------- chapter 15 ---------- */
  S.strangers = { at: [15, 1], title: "Who notices it?", intro: "You change something small in an API. Choose the change, and see who calls you tomorrow.", tip: "The callers are invented, but such things happen.",
    run(b) {
      const C = [["Add a field “color”", 0, "Nobody notices. Well-written programs ignore what they do not know."], ["Sort the list by title and no longer by date", 1, "You had never promised the order. But a dentist’s office shows the first entry as “next appointment”."], ["Correct a typing mistake in an error message", 1, "A script looks for exactly this sentence, with the mistake, in order to try again."], ["Rename “due” to “dueDate”", 3, "An app, a script and a partner. They read “due” and find nothing."], ["Answer ten times as fast", 1, "A game had used your slowness as a pause. This sounds like a joke, but it is exactly Hyrum’s law."]], s = say(), o = el("div", "servers"), P4 = ["App", "Night script", "Partner", "Dentist’s office"]; const draw = v => { const [, n, t] = C[v]; o.replaceChildren(...P4.map((x, i) => { const bad = v === 3 ? i < 3 : v === 1 ? i === 3 : v === 2 ? i === 1 : v === 4 ? i === 2 : false, d = el("div", "srv" + (bad ? " bad" : " two")); d.append(el("b", "", x), el("span", "", bad ? "is broken" : "works")); return d; })); s.className = "say " + (n ? "bad" : "ok"); s.textContent = t; };
      b.append(row(pick("Change:", C.map((x, i) => [i, x[0]]), v => draw(+v))), o, s); draw(0);
    } };

  S.addresses = { at: [15, 2], title: "Build the address", intro: "Say what you want to do with a library. Choose the method and the address.",
    run(b) {
      const W = [["Show all books", "GET", "/books"], ["Add a new book", "POST", "/books"], ["Show book 3", "GET", "/books/3"], ["Replace the data of book 3", "PUT", "/books/3"], ["Remove book 3", "DELETE", "/books/3"], ["Ana borrows book 3", "POST", "/loans"]]; let w = 0, m = "GET", a = "/books"; const s = say(); const draw = () => { const [n, M, A] = W[w], ok = m === M && a === A; s.className = "say " + (ok ? "ok" : ""); s.textContent = ok ? `${M} ${A}: ` + (w === 5 ? "a loan is created. Later, you can ask for it." : "a stranger would have guessed it.") : a !== A ? (w === 5 && a === "/books/3" && m === "POST" ? "Possible: /books/3/borrow. But then nobody can ask for the loan later." : `${m} ${a}: which thing is meant? For a new one or for all, take the collection. For a single one, take its number.`) : `The address is right. But ${m} means: ${{ GET: "show it", POST: "create something new", PUT: "replace it", DELETE: "remove it" }[m]}.`; };
      b.append(row(pick("I want to:", W.map((x, i) => [i, x[0]]), v => { w = +v; draw(); })), row(pick("Method:", ["GET", "POST", "PUT", "DELETE"].map(x => [x, x]), v => { m = v; draw(); }), pick("Address:", ["/books", "/books/3", "/loans"].map(x => [x, x]), v => { a = v; draw(); })), s); draw();
    } };

  S.statuscode = { at: [15, 3], title: "Which number?", intro: "Choose the answer for each situation.",
    run: sorter([["2", "2xx"], ["4", "4xx"], ["5", "5xx"]], [
      ["The user searches for “xyz”, and there is no match.", "2", "200 with an empty list. The question was fine.", { 4: "He did not make a mistake.", 5: "Nothing is broken." }],
      ["The database does not answer.", "5", "503: our problem. The same request may work in a minute.", { 2: "Nothing worked.", 4: "The caller cannot do anything about it." }],
      ["The title is missing.", "4", "400. Sending the same again will not help.", { 2: "Nothing was created.", 5: "Do not wake anybody at night because of a missing title." }],
      ["Somebody else has saved the task in the meantime.", "4", "409: it does not fit the present state. Read it again first.", { 2: "His change was not saved.", 5: "Our program has done exactly the right thing." }],
      ["The task was deleted, and there is nothing to say.", "2", "204: done, without content.", { 4: "It was there, and now it is gone, as he wanted.", 5: "All is well." }]]) };

  S.shapes15 = { at: [15, 4], title: "What goes out?", intro: "A colleague adds a property to the class User. Does the world see it?",
    run(b) {
      const F = ["Id", "Name", "PasswordHash", "PrivateNote", "FailedSignIns"]; let n = 3, m = "c"; const s = say(), o = el("div", "cols"); const draw = () => { const has = F.slice(0, n), out = m === "c" ? has : m === "i" ? has.filter(x => x !== "PasswordHash") : ["Id", "Name"]; const bad = out.filter(x => !["Id", "Name"].includes(x)); o.replaceChildren(box("", "The class has", ...has.map(x => P(x, "small"))), box(bad.length ? "bad" : "ok", "The world sees", ...out.map(x => P(x, "small")))); s.className = "say " + (bad.length ? "bad" : "ok"); s.textContent = bad.length ? (m === "i" ? `The password is hidden. But nobody thought of hiding ${bad[0]}.` : `${bad.join(" and ")} ${bad.length === 1 ? "goes" : "go"} out, because all properties are sent.`) : m === "d" ? "Only what stands in the shape goes out, whatever is added to the class." : "So far, nothing secret is among them."; };
      b.append(range("Properties of the class:", 2, 5, 3, v => { n = v; draw(); }), row(pick("We send:", [["c", "the class itself"], ["i", "the class, with the password hidden"], ["d", "a shape of its own"]], v => { m = v; draw(); })), o, s); draw();
    } };

  S.oneshape = { at: [15, 5], title: "Read the answer", intro: "You write a program that uses TaskFlow. Choose what goes wrong, and see what your program gets, before and after the repair.",
    run(b) {
      let w = 0, f = false; const W = [["Not signed in", 401, "(nothing)", "Unauthorized"], ["No such task", 404, '{ "title": "Not Found", "status": 404 }', "Not Found"], ["/api/horses", 404, "<!DOCTYPE html><html lang=\"en\"><head>…", "Not Found"], ["Too many requests", 429, "(nothing)", "Too Many Requests"]], pre = el("pre"), s = say(); const draw = () => { const [, c, old, t] = W[w]; pre.textContent = `${c}\n${f ? `{ "title": "${t}", "status": ${c} }` : old}`; const bad = !f && !old.startsWith("{"); s.className = "say " + (bad ? "bad" : "ok"); s.textContent = bad ? (old[0] === "<" ? "Your program wanted JSON and gets a web page for people. It stops with “unexpected character <”." : "Only a number. Your program cannot show the user what happened.") : f ? "The same shape as for each other error. One piece of code reads them all." : "This one is readable. But you cannot rely on it, because the others look different."; };
      b.append(row(pick("What goes wrong:", W.map((x, i) => [i, x[0]]), v => { w = +v; draw(); })), row(check(" After the repair", false, v => { f = v; draw(); })), pre, s); draw();
    } };

  S.turnpage = { at: [15, 6], title: "Turn the page", intro: "Books, newest first, three on each page. You read page 1. Then something changes, and you turn the page.",
    run(b) {
      let w = "n", c = "add"; const o = el("div", "cols"), s = say(); const draw = () => { const L = [20, 19, 18, 17, 16, 15, 14, 13, 12], p1 = L.slice(0, 3), N = c === "add" ? [21, ...L] : c === "del" ? L.filter(x => x !== 19) : L, p2 = w === "n" ? N.slice(3, 6) : N.filter(x => x < p1[2]).slice(0, 3); const dbl = p2.filter(x => p1.includes(x)), miss = L.filter(x => x < 18 && x > p2[0]); o.replaceChildren(box("", "Page 1", P(p1.join(", "))), box(dbl.length || miss.length ? "bad" : "ok", "Page 2", P(p2.join(", ")))); s.className = "say " + (dbl.length || miss.length ? "bad" : "ok"); s.textContent = dbl.length ? `Book ${dbl[0]} comes twice. The new one has pushed all others one place on.` : miss.length ? `Book ${miss[0]} is on no page. It has moved up to page 1, and you have read that already.` : "Nothing twice, nothing missing."; };
      b.append(row(pick("Meanwhile:", [["add", "a book is added"], ["del", "book 19 is deleted"], ["no", "nothing happens"]], v => { c = v; draw(); })), row(pick("You ask for:", [["n", "page 2"], ["k", "three after the last one"]], v => { w = v; draw(); })), o, s); draw();
    } };

  S.lostanswer = { at: [15, 7], title: "What got lost?", intro: "You order one pen. Something gets lost on the way, and no answer comes. Then you send it again.",
    run(b) {
      let l = "a", k = false, n = 1; const o = el("div", "cols"), s = say(); const draw = () => { const arrived = l === "a" ? n : n - 1 + 0, orders = l === "a" ? (k ? 1 : n) : (n === 1 ? 0 : k ? 1 : n - 1); o.replaceChildren(box("", "You have sent", P(plural(n, "request"))), box("", "You know", P(n === 1 ? "nothing: silence" : "there is an answer now", "small")), box(orders === 1 ? "ok" : "bad", "In the shop", P(plural(orders, "order")))); s.className = "say " + (orders === 1 ? "ok" : "bad"); s.textContent = n === 1 ? (l === "a" ? "The order was created, and only the answer got lost. You cannot know this." : "The order never arrived. For you, it looks exactly the same.") : orders === 1 ? (l === "a" ? "The shop knows the key, and says the same as the first time." : "This time, it arrived.") : `${orders} pens are on their way to you.`; };
      b.append(row(pick("Lost the first time:", [["a", "the answer"], ["r", "the request"]], v => { l = v; n = 1; draw(); })), row(check(" With a key", false, v => { k = v; n = 1; draw(); })), row(btn("Send it again", () => { n = Math.min(n + 1, 4); draw(); }, "btn"), btn("Start again", () => { n = 1; draw(); }, "btn alt")), o, s); draw();
    } };

  S.breaking = { at: [15, 8], title: "Breaking or harmless?", intro: "An old program reads the title and the date of a task. Does it still work?",
    run: sorter([["h", "Harmless"], ["b", "Breaking"]], [
      ["The answer gets a new field: “effort”.", "h", "The old program does not know it and ignores it.", { b: "What does the old program miss? Nothing." }],
      ["“title” is called “name” now.", "b", "It looks for “title” and finds nothing.", { h: "Where should the old program get the title from?" }],
      ["A new optional parameter: ?project=3", "h", "Who does not send it gets the same as before.", { b: "It is optional." }],
      ["For new tasks, “priority” is required now.", "b", "Old programs do not send it, and are refused from today on.", { h: "What happens to a program that does not know about it?" }],
      ["“due” still exists, but it contains the time in another time zone.", "b", "The sneakiest kind. No name has changed, and all dates are wrong.", { h: "Look at the meaning, and not only at the names." }]]) };

  S.backoff = { at: [15, 9], title: "When does it get up again?", intro: "A service is overloaded: it can answer 100 requests a second. 300 callers want something. Those who are refused come back.",
    run(b) {
      let w = "1"; const g = svg(420, 130, "Requests in each second"), s = say(); const draw = () => { const H = []; if (w === "1") { let open = 300; for (let t = 0; t < 12; t++) { H.push(open + (t ? 60 : 0)); open = Math.max(0, open + 60 - Math.max(0, 100 - open * 0.25)); } } else { const P2 = w === "2" ? [300, 200, 0, 100, 0, 0, 0, 20, 0, 0, 0, 0] : [300, 90, 95, 80, 70, 55, 40, 25, 10, 5, 0, 0]; H.push(...P2); } g.clear(); g.add("line", { x1: 30, x2: 410, y1: 108, y2: 108, class: "axis" }); H.forEach((h, i) => g.add("rect", { x: 32 + i * 31.5, y: 108 - Math.min(100, h / 6), width: 27, height: Math.max(0.5, Math.min(100, h / 6)), class: h > 100 ? "badhead" : "stale" })); g.add("line", { x1: 30, x2: 410, y1: 108 - 100 / 6, y2: 108 - 100 / 6, class: "l2" }); g.add("text", { x: 30, y: 125, class: "soft" }, "now"); g.add("text", { x: 410, y: 125, "text-anchor": "end", class: "soft" }, "12 seconds later"); s.className = "say " + (w === "1" ? "bad" : "ok"); s.textContent = { 1: "All come back at once, again and again. New callers join them, and the service spends its strength on refusing.", 2: "The pauses grow, and after some seconds, all have been served. But they still come in waves.", 3: "With a bit of chance in each pause, they come one by one, and the service is never overloaded again." }[w]; };
      b.append(row(pick("Who is refused:", [["1", "asks again each second"], ["2", "waits 1, 2, 4 seconds"], ["3", "waits longer and longer, with some chance"]], v => { w = v; draw(); })), g, el("p", "small", "Dashed line: what the service can do. A sketch, and no exact calculation."), s); draw();
    } };

  S.readdiff = { at: [15, 10], title: "Approve it?", intro: "The test shows a difference to the approved file. Would you approve it?",
    run: sorter([["y", "Approve"], ["n", "Stop"]], [
      ["> GET /api/tasks  takes search (query)", "y", "A new parameter. Is it optional? Then nobody is broken.", { n: "Nothing has disappeared." }],
      ["< TaskDto has due: string, date", "n", "A field has disappeared. Each program that shows the date is broken.", { y: "Look at the arrow: this line exists only in the old version." }],
      ["< TaskDto has version: integer   > TaskDto has version: string", "n", "Another type. Programs that calculate with it stop working.", { y: "One line has gone, and another one has come. This is a change, and no addition." }],
      ["> TaskDto has effort: integer", "y", "A new field. Old programs ignore it. Do you really want to keep it forever?", { n: "Nothing has disappeared." }]]) };

  S.stairs = { at: [15, 11], title: "Down the stairs", intro: "The newest version answers with today’s shape. Choose from which day a shop is, and watch the translators.", tip: "The changes and dates are invented.",
    run(b) {
      const V = ["today", "2024", "2019", "2011"], o = el("div", "pipe"), s = say(), pre = el("pre"); const A = ['{ "amount": 1250, "currency": "usd", "status": "succeeded", "customer": { "id": 7 } }', '{ "amount": 1250, "currency": "usd", "status": "succeeded", "customer": 7 }', '{ "amount": 1250, "currency": "usd", "paid": true, "customer": 7 }', '{ "amount": 1250, "paid": true, "customer": 7 }'], T = ["", "customer: only the number", "status becomes paid: true", "currency is left out"]; const draw = v => { o.replaceChildren(el("span", "step", "The core: today’s version"), ...T.slice(1, v + 1).map((t, i) => el("span", "step hot", `Translator ${i + 1}: ${t}`))); pre.textContent = A[v]; s.textContent = v === 0 ? "A new shop gets the answer as it is." : `${plural(v, "small translator")}, and the shop from ${V[v]} gets the answer that it has always got. The core knows nothing about it.`; };
      b.append(range("The shop is from:", 0, 3, 0, draw, v => V[v]), o, pre, s); draw(0);
    } };

  /* ---------- chapter 16 ---------- */
  S.whatkind = { at: [16, 1], title: "What kind is it?", intro: "Something went wrong. Choose what your program should do.",
    run: sorter([["i", "Say it, go on"], ["r", "Try again"], ["b", "Crash and repair"]], [
      ["A customer types “tomorrow” into a field for a date.", "i", "Bad input. Tell him what you expect.", { r: "It says “tomorrow” at the second try, too.", b: "People type such things. This is no bug." }],
      ["The payment service answers 503.", "r", "It is overloaded. Wait a little. Is it safe to repeat?", { i: "The customer cannot do anything about it.", b: "Your code is right." }],
      ["A total is negative, although this can never happen.", "b", "If it “can never happen” and does happen, your picture of the program is wrong.", { i: "What would you tell the customer?", r: "The same code gives the same total." }],
      ["The connection to the database broke off for a second.", "r", "Such things happen on each network.", { i: "Nobody has typed anything wrong.", b: "There is nothing to repair." }],
      ["NullReferenceException in line 88.", "b", "This is always a mistake in the code.", { i: "No input should be able to do this.", r: "It will be null again." }]]) };

  S.traveling = { at: [16, 2], title: "On its way up", intro: "The disk is full. The exception starts at the bottom. Choose what the layers do with it, and see what the log and the user learn.",
    run(b) {
      const L = ["Edge", "Web", "Application", "Infrastructure"], W = { pass: ["All let it pass", -1], empty: ["Infrastructure: empty catch", 3], nul: ["Application: return null", 2], log: ["Each one logs it and throws again", -2] }; const o = el("div", "servers"), s = say(); const draw = k => { const at = W[k][1]; o.replaceChildren(...L.map((n, i) => { const gone = at >= 0 && i < at, d = el("div", "srv" + (i === at ? " bad" : gone ? "" : " two")); d.append(el("b", "", n), el("span", "", i === at ? "swallows it" : gone ? "knows nothing" : i === 0 ? "logs it, answers 500" : k === "log" ? "logs it, too" : "lets it pass")); return d; })); s.className = "say " + (k === "pass" ? "ok" : "bad"); s.textContent = { pass: "The log has one entry with the exact place. The user reads: “Sorry, something went wrong.”", empty: "The user reads “Saved”. Nothing was saved, and nobody will ever know.", nul: "The user reads “This task does not exist”. He created it an hour ago.", log: "The log has four entries for one mistake. In the morning, somebody looks for four." }[k]; };
      b.append(row(pick("What the code does:", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("pass");
    } };

  S.waiters = { at: [16, 3], title: "How many waiters?", intro: "Each table needs 1 minute of the waiter, and 9 minutes of the kitchen. How many tables can be served in an hour?",
    run(b) {
      let n = 3, a = false; const s = say(), out = el("p", "big"); const draw = () => { const t = a ? n * 60 : n * 6; out.textContent = `${t} tables in an hour`; s.className = "say " + (a ? "ok" : ""); s.textContent = a ? `The waiters are never standing around. A single one could look after 60 tables, as long as the kitchen can keep up.` : `For 9 of 10 minutes, each waiter stands at the kitchen. For 180 tables, you would need 30 of them.`; };
      b.append(range("Waiters (threads):", 1, 10, 3, v => { n = v; draw(); }), row(check(" They do not wait at the kitchen (await)", false, v => { a = v; draw(); })), out, s); draw();
    } };

  S.kitchen16 = { at: [16, 4], title: "Make a start page", intro: "Three calls: weather, news and calendar. Choose how long each one takes, and whether they run side by side.",
    run(b) {
      const t = [4, 3, 5], N = ["Weather", "News", "Calendar"]; let p = false; const g = svg(420, 130, "When each call runs"), s = say(); const draw = () => { const S0 = p ? [0, 0, 0] : [0, t[0], t[0] + t[1]], total = p ? Math.max(...t) : t[0] + t[1] + t[2]; g.clear(); N.forEach((n, i) => { g.add("text", { x: 4, y: 26 + i * 34, class: "soft" }, n); g.add("rect", { x: 76 + S0[i] * 10, y: 10 + i * 34, width: t[i] * 10, height: 24, class: p ? "hit" : "stale" }); }); g.add("line", { x1: 76 + total * 10, x2: 76 + total * 10, y1: 4, y2: 108, class: "l2" }); g.add("text", { x: 76 + total * 10, y: 124, "text-anchor": "middle", class: "bold" }, `${(total / 10).toFixed(1)} s`); s.className = "say " + (p ? "ok" : ""); s.textContent = p ? `As long as the slowest one: ${N[t.indexOf(Math.max(...t))]}. To get faster, work on this one.` : "All times add up. Each one waits for the one before, although it does not need it."; };
      b.append(...N.map((n, i) => range(n + ":", 1, 10, t[i], v => { t[i] = v; draw(); }, v => (v / 10).toFixed(1) + " s")), row(check(" Side by side", false, v => { p = v; draw(); })), g, s); draw();
    } };

  S.owner = { at: [16, 5], title: "Who learns about it?", intro: "The sending of an e-mail fails. Choose how it was started.",
    run(b) {
      const W = { a: ["await SendAsync();", "ok", "The caller learns about it, exactly in this line, and can react."], f: ["SendAsync();", "bad", "Nobody. The user reads “sent”. At least the compiler warns you (CS4014)."], d: ["_ = SendAsync();", "bad", "Nobody, and not even the compiler says anything. You have told it that you do not care."], v: ["async void Send()", "bad", "Nobody can catch it. In many programs, the whole process ends, with all requests that were running."], r: ["SendAsync().Result;", "", "The caller learns about it, but wrapped in an AggregateException. And a thread has stood around all the time."] }; const pre = el("pre"), s = say(); const draw = k => { pre.textContent = W[k][0]; s.className = "say " + W[k][1]; s.textContent = W[k][2]; };
      b.append(row(pick("Started with:", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), pre, s); draw("a");
    } };

  S.painter = { at: [16, 6], title: "Call the painter", intro: "The fence has 10 boards. You call “Stop!” at some point. Does the painter hear you?",
    run(b) {
      let at = 4, c = "token"; const o = el("div", "pipe"), s = say(); const draw = () => { const done = c === "token" ? at : 10; o.replaceChildren(...Array.from({ length: 10 }, (_, i) => el("span", "step" + (i < done ? " hot" : ""), i < done ? "painted" : "–"))); s.className = "say " + (c === "token" ? "ok" : "bad"); s.textContent = c === "token" ? `He finishes board ${at}, closes the can, and goes. ${plural(10 - at, "board")} saved.` : c === "none" ? `He has no ear for you: nobody handed him the token. He has painted ${plural(10 - at, "board")} for the trash.` : "He hears you, thinks “some kind of mistake”, writes it down, and goes on with the next board. This is a catch (Exception) in the loop."; };
      b.append(range("You call during board:", 1, 9, 4, v => { at = v; draw(); }), row(pick("The painter:", [["token", "looks at the token between two boards"], ["none", "never got the token"], ["swallow", "catches every exception"]], v => { c = v; draw(); })), o, s); draw();
    } };

  S.cinema = { at: [16, 7], title: "Choose the limit", intro: "A service usually answers in 1 second, on bad days in 2. In some cases, it hangs. Move the limit.",
    run(b) {
      let l = 30, d = "hang"; const s = say(), out = el("p", "big"); const draw = () => { const t = { good: 10, bad: 20, hang: 1e9 }[d], ok = t <= l; out.textContent = `The user waits ${(Math.min(t, l) / 10).toFixed(1)} s`; s.className = "say " + (d !== "hang" && !ok || d === "hang" && l > 50 ? "bad" : "ok"); s.textContent = d === "hang" ? (l > 50 ? "He left long ago, or clicked again. Now two requests are hanging." : "Then plan B comes: a message, or the last known value. He can go on.") : ok ? "The answer came in time." : d === "bad" ? "Canceled, although the answer was on its way. With a second try, it takes even longer." : "Canceled, even on a good day. Nobody ever gets an answer."; };
      b.append(range("Limit:", 5, 100, 30, v => { l = v; draw(); }, v => (v / 10).toFixed(1) + " s"), row(pick("Today, the service:", [["good", "is fine"], ["bad", "is slow"], ["hang", "hangs"]], v => { d = v; draw(); })), out, s); draw(); b.querySelector("select").value = "hang";
    } };

  S.jar = { at: [16, 8], title: "Two hands", intro: "The note says 100. Ana and Ben each take one coin and correct the note. Click on the steps in an order of your choice.",
    run(b) {
      let note, seen, log; const s = say(), o = el("div", "cols"), r = row(); const draw = () => { const B = ["Ana", "Ben"]; o.replaceChildren(box("", "The note", P(String(note))), ...B.map((n, i) => box("", n, P(seen[i] === null ? "has not looked" : seen[i] === "x" ? "is finished" : `has seen ${seen[i]}`, "small")))); r.replaceChildren(...B.map((n, i) => { const x = btn(seen[i] === null ? `${n} looks` : `${n} writes`, () => { if (seen[i] === "x") return; if (seen[i] === null) seen[i] = note; else { note = seen[i] - 1; seen[i] = "x"; } log++; draw(); }, "btn"); x.disabled = seen[i] === "x"; return x; }), btn("Start again", start, "btn alt")); const end = seen.every(x => x === "x"); s.className = "say " + (end ? (note === 98 ? "ok" : "bad") : ""); s.textContent = end ? (note === 98 ? "98, and this is right. One was finished before the other one looked. Now try it in another order." : "99, although two coins are missing. Both had seen 100.") : log === 0 ? "Who begins?" : "Who is next?"; }; const start = () => { note = 100; seen = [null, null]; log = 0; draw(); };
      b.append(o, r, s); start();
    } };

  S.cleaner = { at: [16, 9], title: "The queue fills up", intro: "Jobs come in, and one worker does them. Move both sliders, and see what has happened after an hour.",
    run(b) {
      let i = 50, w = 60, m = true; const s = say(), out = el("p", "big"); const draw = () => { const left = Math.max(0, (i - w) * 60), cap = m ? Math.min(left, 1000) : left; out.textContent = `${cap.toLocaleString("en-US")} are waiting`; s.className = "say " + (left === 0 ? "ok" : "bad"); s.textContent = left === 0 ? "The worker keeps up. Short rushes are caught by the queue." : m && left > 1000 ? `${(left - 1000).toLocaleString("en-US")} were refused. It hurts, but the app lives, and the log says so.` : m ? "It is getting longer and longer. Soon, the limit is reached. You need a faster worker, or a second one." : "It is getting longer and longer, without an end. At some point, the memory is full, and then everything is gone."; };
      b.append(range("Coming in each minute:", 10, 120, 50, v => { i = v; draw(); }), range("The worker does each minute:", 10, 120, 60, v => { w = v; draw(); }), row(check(" At most 1,000 may wait", true, v => { m = v; draw(); })), out, s); draw();
    } };

  S.fiveanswers = { at: [16, 10], title: "Break the mail server", intro: "Ana clicks on “Done”. Choose how the mail server is, and which TaskFlow she uses.", tip: "The times of the clicks were measured in our tests, and rounded.",
    run(b) {
      let m = "down", v = "old"; const o = el("div", "cols"), s = say(); const C = { old: { ok: "0.1 s", slow: "3.1 s", down: "4.0 s", hang: "no end" }, forget: { ok: "0.1 s", slow: "0.1 s", down: "0.1 s", hang: "0.1 s" }, queue: { ok: "0.1 s", slow: "0.1 s", down: "0.1 s", hang: "0.1 s" } }; const E = { old: { ok: "sent", slow: "sent", down: "given up after 3 tries, in the log", hang: "never" }, forget: { ok: "sent", slow: "sent", down: "lost, and nobody knows", hang: "hangs somewhere, and nobody knows" }, queue: { ok: "sent", slow: "sent", down: "given up after 3 tries, in the log", hang: "given up after 30 s, in the log" } }; const draw = () => { const bad = v === "old" ? m !== "ok" : v === "forget" && (m === "down" || m === "hang"); o.replaceChildren(box(v === "old" && m !== "ok" ? "bad" : "ok", "The click", P(C[v][m])), box(v === "forget" && (m === "down" || m === "hang") || v === "old" && m === "hang" ? "bad" : "ok", "The e-mail", P(E[v][m], "small"))); s.className = "say " + (bad ? "bad" : "ok"); s.textContent = bad ? (v === "old" ? "Ana waits for something that she has not asked for." : "The click is quick, and the truth is gone.") : m === "ok" ? "As long as all goes well, all three look the same. This is why nobody notices it." : v === "forget" ? "This went well. And if the app stops now, nobody knows what was still on its way." : "The click is quick, and whatever happens to the e-mail stands in the log."; };
      b.append(row(pick("The mail server:", [["down", "is down"], ["slow", "takes 3 seconds"], ["hang", "hangs"], ["ok", "is fine"]], x => { m = x; draw(); })), row(pick("TaskFlow:", [["old", "from Chapter 15"], ["forget", "with “fire and forget”"], ["queue", "with a queue and a worker"]], x => { v = x; draw(); })), o, s); draw();
    } };

  S.looking = { at: [16, 11], title: "When to look?", intro: "The e-mail arrives some time after the click. Choose how the test waits, and on which computer it runs.",
    run(b) {
      let a = 1, h = "fix"; const A = [["a fast computer", 30], ["a normal one", 200], ["a busy server", 1400], ["something is broken", 1e9]], s = say(), out = el("p", "big"); const draw = () => { const t = A[a][1], r = h === "none" ? 0 : h === "fix" ? 1000 : Math.min(5000, Math.ceil(t / 50) * 50), ok = t <= r; out.textContent = `${ok ? "Green" : "Red"} after ${(r / 1000).toFixed(2)} s`; const should = a !== 3; s.className = "say " + (ok === should ? "ok" : "bad"); s.textContent = ok ? (h === "fix" ? `Right, but ${((1000 - t) / 1000).toFixed(2)} seconds were wasted. With 200 such tests, this takes minutes.` : "Right, and hardly any time was lost.") : should ? "Wrong: the e-mail does arrive, but the test did not have enough patience. Tomorrow, it is green again, and nobody knows why." : "Right: red, because the e-mail never comes."; };
      b.append(row(pick("It runs on:", A.map((x, i) => [i, x[0]]), v => { a = +v; draw(); })), row(pick("The test:", [["fix", "pauses for 1 second, then looks"], ["none", "looks at once"], ["poll", "asks every 0.05 s, for 5 s at most"]], v => { h = v; draw(); })), out, s); b.querySelector("select").value = "1"; draw();
    } };

  S.storm = { at: [16, 12], title: "Will it recover?", intro: "A network can handle 100 requests in a round. For a short moment, far too many come. Whoever gets no answer tries again.", tip: "A simplified calculation, and not the real numbers of AWS.",
    run(b) {
      let p = 3, k = "same"; const g = svg(420, 130, "Requests in each round"), s = say(); const draw = () => { const H = [], back = Array(60).fill(0); let gone = 0; for (let r = 0; r < 24; r++) { const now = 60 + (r === 2 ? p * 100 : 0) + back[r]; H.push(now); const miss = now > 100 ? Math.max(0, now - Math.max(20, 200 - now)) : 0; if (k === "same") back[r + 1] += Math.min(miss, 900); else if (k === "grow") { for (let i = 1; i <= 16; i++) back[r + i + 1] += miss / 16; } else gone += miss; } const mx = 600; g.clear(); H.forEach((h, i) => g.add("rect", { x: 30 + i * 16, y: 110 - Math.min(104, h / mx * 104), width: 13, height: Math.max(0.5, Math.min(104, h / mx * 104)), class: h > 100 ? "badhead" : "stale" })); g.add("line", { x1: 26, x2: 416, y1: 110 - 100 / mx * 104, y2: 110 - 100 / mx * 104, class: "l2" }); g.add("text", { x: 30, y: 126, class: "soft" }, "time"); const end = H[23] > 100; s.className = "say " + (end ? "bad" : "ok"); s.textContent = end ? "The first cause is long gone. The repeated tries alone keep the network down." : k === "none" ? "It recovers at once. But everybody who was unlucky gets an error, also for the smallest disturbance." : k === "grow" ? "The repeated tries are spread out, and the network gets through them little by little." : "This time, it has just managed it."; };
      b.append(range("How many too many:", 1, 5, 3, v => { p = v; draw(); }, v => v * 100 + " requests"), row(pick("Whoever gets no answer:", [["same", "tries again at once"], ["grow", "waits longer, with some chance"], ["none", "gives up"]], v => { k = v; draw(); })), g, el("p", "small", "Dashed line: what the network can handle."), s); draw();
    } };

  /* ---------- chapter 17 ---------- */
  S.hooks = { at: [17, 1], title: "How often do you click?", intro: "You check a rule by hand: start the program, sign in, click, look. Or you write a test. When does it pay off?", tip: "Put in your own numbers.",
    run(b) {
      let h = 2, w = 10, n = 12; const s = say(), g = svg(420, 96, "Time by hand and with a test"); const draw = () => { const A = h * n, B = w, m = Math.max(A, B, 1); g.clear(); [["By hand", A, "badhead"], ["With a test", B, "hit"]].forEach(([t, v, c], i) => { g.add("text", { x: 4, y: 30 + i * 40, class: "soft" }, t); g.add("rect", { x: 100, y: 12 + i * 40, width: Math.max(1, v / m * 230), height: 28, class: c }); g.add("text", { x: 106 + v / m * 230, y: 31 + i * 40, class: "bold" }, `${v} min`); }); const be = Math.ceil(w / h); s.className = "say " + (A > B ? "ok" : ""); s.textContent = A > B ? `The test has paid off after about ${plural(be, "time")}. And it is also run on the days on which you would not have thought of it.` : `So far, clicking is cheaper. From the ${be + (A === B ? 1 : 0)}th time on, the test wins.`; };
      b.append(range("Checking by hand:", 1, 5, 2, v => { h = v; draw(); }, v => plural(v, "minute")), range("Writing the test:", 6, 30, 10, v => { w = v; draw(); }, v => v + " minutes"), range("How often in a year:", 1, 60, 12, v => { n = v; draw(); }, v => plural(v, "time")), g, s); draw();
    } };

  S.pyramid = { at: [17, 2], title: "How long do you wait?", intro: "Choose how many tests of each kind you have. How long does a run take, and how exact is the answer?", tip: "Assumed: 5 milliseconds for a small test, 0.3 seconds for a middle one, 10 seconds for a large one.",
    run(b) {
      const n = [100, 30, 3]; const s = say(), out = el("p", "big"); const draw = () => { const t = n[0] * 0.005 + n[1] * 0.3 + n[2] * 10; out.textContent = t < 60 ? `One run: ${t.toFixed(1)} seconds` : `One run: ${(t / 60).toFixed(1)} minutes`; s.className = "say " + (t < 60 ? "ok" : "bad"); s.textContent = n[0] < 20 && n[1] + n[2] > 0 ? "If something is red, the search begins: no small test shows the place." : n[1] + n[2] === 0 ? "Quick and exact. But nobody has checked whether the parts fit together." : t < 15 ? "So quick that you run it after each change." : t < 60 ? "Good before you hand something in. After each change, run only the small ones." : `You will run this ${t > 300 ? "once a day at most" : "seldom"}. Mistakes are found late.`; };
      b.append(range("Small:", 0, 500, 100, v => { n[0] = v; draw(); }), range("Middle:", 0, 200, 30, v => { n[1] = v; draw(); }), range("Large:", 0, 40, 3, v => { n[2] = v; draw(); }), out, s); draw();
    } };

  S.threeparts = { at: [17, 3], title: "Which part is it?", intro: "The lines of a test. To which part does each one belong?",
    run: sorter([["p", "Prepare"], ["d", "Do"], ["c", "Check"]], [
      ["var clock = new FakeTimeProvider(…);", "p", "The clock must stand still before we begin.", { d: "This is not what the test is about.", c: "Nothing is compared." }],
      ["await RegisterAsync(\"ana@example.com\");  in the test “a taken address is refused”", "p", "Ana has to exist before Ben can try the same address.", { d: "The thing in question is the second registration.", c: "Nothing is compared." }],
      ["var again = await RegisterAsync(\"ANA@example.com\");", "d", "This is the one thing that the test is about.", { p: "After this line, we already have the result.", c: "The comparison comes afterward." }],
      ["Assert.Null(again);", "c", "Null means: refused.", { p: "The test ends with this.", d: "It only looks at the result." }]]) };

  S.fence = { at: [17, 4], title: "Catch the mistake", intro: "The rule: from 10 pieces on, 10 percent off. Choose a wrong program and the numbers that you test. Is it caught?",
    run(b) {
      const W = { gt: ["“more than 10”", c => c > 10 ? 0.9 * c : c], nine: ["“from 9 on”", c => c >= 9 ? 0.9 * c : c], never: ["never a discount", c => c], all: ["the discount for all", c => 0.9 * c] }, R = c => c >= 10 ? 0.9 * c : c; let w = "gt"; const on = { 5: true, 9: false, 10: false, 20: true }, o = el("div", "pipe"), s = say(); const draw = () => { const T = Object.keys(on).filter(k => on[k]).map(Number), red = T.filter(c => Math.abs(W[w][1](c) - R(c)) > 1e-9); o.replaceChildren(...T.map(c => el("span", "step" + (red.includes(c) ? " hot" : ""), `${c} pieces: ${red.includes(c) ? `RED, expected ${R(c)}, got ${+W[w][1](c).toFixed(1)}` : "green"}`))); s.className = "say " + (red.length ? "ok" : "bad"); s.textContent = T.length === 0 ? "Without a test, each wrong program passes." : red.length ? "Caught." : "All green, and the program is wrong. Go closer to the edge."; };
      b.append(row(pick("The wrong program:", Object.entries(W).map(([k, x]) => [k, x[0]]), v => { w = v; draw(); })), ...[5, 9, 10, 20].map(k => row(check(` Test ${k} pieces`, on[k], v => { on[k] = v; draw(); }))), o, s); draw();
    } };

  S.detector = { at: [17, 5], title: "Press the test button", intro: "Four tests for “members pay 5 percent less”. Choose what the program does, and see which lights change.",
    run(b) {
      const P0 = { ok: ["is right: 95", 95], more: ["mixes it up: 105", 105], none: ["forgets it: 100", 100], zero: ["gives it away: 0", 0] }; const o = el("div", "servers"), s = say(); const draw = k => { const v = P0[k][1], L = [["checks nothing", true], ["price > 0", v > 0], ["copies the formula", true], ["expects 95", v === 95]]; o.replaceChildren(...L.map(([n, g]) => { const d = el("div", "srv" + (g ? " two" : " bad")); d.append(el("b", "", n), el("span", "", g ? "green" : "RED")); return d; })); const red = L.filter(x => !x[1]).length; s.className = "say " + (k === "ok" ? "ok" : "bad"); s.textContent = k === "ok" ? "All four are green. Now you cannot tell them apart. Break the program!" : `${red === 1 ? "Only one" : red} of four ${red === 1 ? "has" : "have"} noticed it. “Copies the formula” contains the same mistake as the program.`; };
      b.append(row(pick("The program:", Object.entries(P0).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("ok");
    } };

  S.unscrew = { at: [17, 6], title: "Free the rule", intro: "The rule about late books depends on three things. Free them one by one, and see what a test needs.",
    run(b) {
      const f = { file: false, clock: false, screen: false }, T = { file: ["a real file on the disk", "hands in two lines of text"], clock: ["the computer’s date to be right", "hands in November 20, 2026"], screen: ["to catch what is printed", "gets a list back"] }, o = el("div", "pipe"), s = say(); const draw = () => { const n = Object.values(f).filter(Boolean).length; o.replaceChildren(...Object.keys(T).map(k => el("span", "step" + (f[k] ? "" : " hot"), f[k] ? `The test ${T[k][1]}.` : `The test needs ${T[k][0]}.`))); s.className = "say " + (n === 3 ? "ok" : n ? "" : "bad"); s.textContent = ["Nobody writes a test for this. It would be longer than the program.", "A beginning. But it still takes effort.", "Almost free. One thing is still in the way.", "A test is a single line now. And the rule can be used elsewhere, too."][n]; };
      b.append(...[["file", " Hand in the lines"], ["clock", " Hand in the day"], ["screen", " Give back the result"]].map(([k, t]) => row(check(t, false, v => { f[k] = v; draw(); }))), o, s); draw();
    } };

  S.casting = { at: [17, 7], title: "Who gets the part?", intro: "Choose the stand-in for each scene.",
    run: sorter([["b", "Stub"], ["f", "Fake"], ["s", "Spy"], ["r", "The real one"]], [
      ["The code asks for today’s exchange rate. The test needs 1.10.", "b", "One fixed answer is enough.", { f: "You do not need a whole bank for one number.", s: "Nothing goes out here.", r: "Tomorrow, the rate is another one." }],
      ["Was exactly one receipt sent to Ana?", "s", "Something goes out. The spy has written it down.", { b: "It answers, but it remembers nothing.", f: "Possible, but you need only its notes.", r: "Ana would be surprised about the many receipts." }],
      ["Twenty tests register users, sign in, and look for them again.", "f", "It has to behave like a store, and many tests use it.", { b: "You would have to prepare each answer in advance, twenty times.", s: "Notes alone do not find a user.", r: "Possible in a few larger tests. For twenty small ones, it is slow." }],
      ["A class Money with an amount and a currency.", "r", "Quick, without connections, and surely right.", { b: "What would be simpler than the real one?", f: "You would write the class a second time.", s: "Nothing goes out here." }]]) };

  S.bread = { at: [17, 8], title: "Tidy up, and see who complains", intro: "Two tests watch the same method. You change the code. Which one turns red, and is it right?",
    run(b) {
      const C = { same: ["nothing", 0, 0, "Both are green."], tidy: ["load the steps together with the task (better)", 1, 0, "The user notices nothing, and the program got faster. Still, the left test complains."], name: ["rename a private method", 1, 0, "Nobody outside can see it. The left test has to be rewritten anyway."], bug: ["forget to mark the task as done (a mistake)", 0, 1, "All steps were carried out, so the left test is happy. Only the right one asks for the bread."] }, o = el("div", "cols"), s = say(); const draw = k => { const [, a, r, t] = C[k]; o.replaceChildren(box(a ? "bad" : "ok", "Checks the steps", P(a ? "RED" : "green")), box(r ? "bad" : "ok", "Checks the result", P(r ? "RED" : "green"))); s.className = "say " + (k === "same" ? "ok" : ""); s.textContent = t; };
      b.append(row(pick("You change:", Object.entries(C).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("same");
    } };

  S.whitespots = { at: [17, 9], title: "Ran, or checked?", intro: "Six lines with a rule. Switch on tests, and watch which lines run and which are really checked.",
    run(b) {
      const L = ["if (age < 0) refuse", "price = 10", "if (age < 6) price = 0", "if (age >= 65) price = 7", "if (member) price = price − 1", "return price"]; const T = [["Adult, 30 years: expects 10", [0, 1, 5], [1, 5]], ["Child, 4 years: expects 0", [0, 1, 2, 5], [2, 5]], ["Runs 70 years as a member, and checks nothing", [0, 1, 3, 4, 5], []], ["70 years, member: expects 6", [0, 1, 3, 4, 5], [3, 4, 5]]], on = [true, false, false, false]; const o = el("div", "pipe"), s = say(), out = el("p", "big"); const draw = () => { const ran = new Set(), chk = new Set(); T.forEach((t, i) => on[i] && (t[1].forEach(x => ran.add(x)), t[2].forEach(x => chk.add(x)))); o.replaceChildren(...L.map((l, i) => el("span", "step" + (ran.has(i) ? " hot" : ""), l + (chk.has(i) ? ": ✓ checked" : ran.has(i) ? ": ran" : ": never")))); out.textContent = `Coverage: ${Math.round(ran.size / 6 * 100)} %`; s.className = "say"; s.textContent = on[2] && !on[3] ? "The number jumped up, and nobody knows whether 6 came out." : ran.size === 6 ? "All lines ran. And still, no test has tried a negative age: line one was only walked past." : "The lines without a color are white spots. Is there a rule in them?"; };
      b.append(...T.map((t, i) => row(check(" " + t[0], on[i], v => { on[i] = v; draw(); }))), out, o, s); draw();
    } };

  S.announcer = { at: [17, 10], title: "One of them fails", intro: "Ana completes a task. Three observers want to hear about it. Choose which one fails, and which version of TaskFlow she uses.",
    run(b) {
      const N = ["News", "Statistics", "Calendar"]; let f = 0, n = false; const o = el("div", "servers"), s = say(); const draw = () => { o.replaceChildren(...N.map((x, i) => { const st = i === f ? "fails" : n || i < f || f < 0 ? "knows it" : "never heard of it", d = el("div", "srv" + (st === "knows it" ? " two" : st === "fails" ? " bad" : "")); d.append(el("b", "", x), el("span", "", st)); return d; })); const bad = f >= 0 && !n; s.className = "say " + (bad ? "bad" : "ok"); s.textContent = f < 0 ? "All is well, in both versions. This is why nobody had noticed it." : n ? "Ana sees: done. The log says who has failed, and all others know about it." : `Ana sees an error page, although the task is done. ${f < 2 ? "And " + N.slice(f + 1).join(" and ") + " learned nothing." : ""}`; };
      b.append(row(pick("Who fails:", [[0, "News"], [1, "Statistics"], [2, "Calendar"], [-1, "nobody"]], v => { f = +v; draw(); })), row(check(" With the repair", false, v => { n = v; draw(); })), o, s); draw();
    } };

  S.impostor = { at: [17, 11], title: "Where does it jump?", intro: "Choose who knocks, and whether the line stands there twice. Follow the steps.",
    run(b) {
      let w = "bank", t = true; const o = el("div", "pipe"), s = say(); const draw = () => { const S0 = [["Is the message there? Yes.", 1], [t ? "goto fail (the second one: each time)" : "no jump, because nothing was wrong", 1], ["Compare the signature", !t], ["fail: return error == 0", 1]]; o.replaceChildren(...S0.map(([x, r]) => el("span", "step" + (r ? " hot" : ""), x + (r ? "" : ": never reached")))); const ok = t || w === "bank"; s.className = "say " + (ok === (w === "bank") ? "ok" : "bad"); s.textContent = ok ? (w === "bank" ? (t ? "Accepted, and rightly so. A test with the real bank is green, with and without the mistake." : "Accepted, because the signature is right.") : "Accepted! Nobody has compared the signature.") : "Refused. This is the test that was missing."; };
      b.append(row(pick("Who knocks:", [["bank", "the real bank"], ["bad", "an impostor"]], v => { w = v; draw(); })), row(check(" The line stands there twice", true, v => { t = v; draw(); })), o, s); draw();
    } };

  /* ---------- chapter 18 ---------- */
  S.tunnel = { at: [18, 1], title: "Both dig straight", intro: "Two teams dig toward each other. Each one is tested alone. Move the second team, and look at the middle.",
    run(b) {
      const g = svg(420, 120, "A mountain with a tunnel from each side"), s = say(); const draw = v => { const y = 76 - v * 5; g.clear(); g.add("path", { d: "M10 108 L140 20 L210 44 L280 14 L410 108 Z", fill: "#d5dbe3" }); g.add("line", { x1: 30, x2: 208, y1: 76, y2: 76, class: "l1", "stroke-width": 7 }); g.add("line", { x1: 212, x2: 390, y1: y, y2: y, class: "l2", "stroke-width": 7 }); s.className = "say " + (v ? "bad" : "ok"); s.textContent = v ? `Team A: straight, green. Team B: straight, green. In the middle, ${plural(Math.abs(v), "meter")} are missing. No test of a single team can see this.` : "They meet. Both had written down from where the height is measured."; };
      b.append(range("Team B is off by:", -6, 6, 3, draw, v => plural(Math.abs(v), "meter")), g, s); draw(3);
    } };

  S.simulator = { at: [18, 2], title: "What do you replace?", intro: "A test should find out whether a new order is stored and a receipt is sent. Real, or replaced?",
    run: sorter([["r", "Real"], ["x", "Replaced"]], [
      ["The controller that takes the order", "r", "You want to know whether the request arrives there.", { x: "Then you would only test your own stand-in." }],
      ["The mail server", "x", "It lies outside. And nobody wants real e-mails from tests.", { r: "The customers would be surprised about 300 receipts." }],
      ["The database", "r", "The gap to the database is exactly what you want to test.", { x: "Then a missing migration goes unnoticed." }],
      ["The clock", "x", "So that “ordered on November 23” is still right tomorrow.", { r: "Then the test depends on the day." }],
      ["The payment service of another company", "x", "It costs money, and it may be down at any time. Some companies offer a playground for tests.", { r: "Each run of the tests would be a purchase." }]]) };

  S.folder = { at: [18, 3], title: "What did you really check?", intro: "The program has a hidden mistake. Choose the mistake and how closely the test looks.",
    run(b) {
      const M = { none: ["no mistake", 9], date: ["the date gets lost when saving", 2], save: ["refused with 400, and stored anyway", 2], other: ["Ben can see Ana’s task", 3], code: ["answers 200 in place of 201", 1] }; let m = "date", d = 1; const s = say(), o = el("div", "pipe"); const Q = ["the exact answer", "the row in the database", "as somebody else"]; const draw = () => { const f = M[m][1]; o.replaceChildren(...Q.map((q, i) => el("span", "step" + (i < d ? " hot" : ""), `${i + 1}. ${q}${i < d ? (f === i + 1 ? ": RED" : ": green") : ": not asked"}`))); const found = f <= d; s.className = "say " + (m === "none" || found ? "ok" : "bad"); s.textContent = m === "none" ? "All green, and rightly so." : found ? "Found." : "Green, and the mistake is still there. Ask one more question."; };
      b.append(row(pick("The program has:", Object.entries(M).map(([k, x]) => [k, x[0]]), v => { m = v; draw(); })), range("The test asks:", 1, 3, 1, v => { d = v; draw(); }, v => plural(v, "question")), o, s); b.querySelector("select").value = "date"; draw();
    } };

  S.bridge18 = { at: [18, 4], title: "Cardboard or steel?", intro: "Choose a mistake in the program and the database of your test. Do you find it?",
    run(b) {
      const M = { uniq: ["the same address twice at the same moment", { list: 0, mem: 0, lite: 1, pg: 1 }], sql: ["a query that cannot be translated", { list: 0, mem: 0, lite: 1, pg: 1 }], pg: ["SQL that only PostgreSQL does not understand", { list: 0, mem: 0, lite: 0, pg: 1 }], rule: ["a wrong rule in C#", { list: 1, mem: 1, lite: 1, pg: 1 }] }, D = { list: "a list", mem: "EF “InMemory”", lite: "SQLite", pg: "PostgreSQL in a container" }; let m = "uniq", d = "list"; const s = say(); const draw = () => { const f = M[m][1][d]; s.className = "say " + (f ? "ok" : "bad"); s.textContent = f ? (m === "rule" ? "Found, with each of them. For rules, take the quickest one." : "Found, in the test and not at the first user.") : `Green. With ${D[d]}, this cannot be seen. In production, where PostgreSQL runs, it breaks.`; };
      b.append(P("In production, this program uses PostgreSQL.", "small"), row(pick("The mistake:", Object.entries(M).map(([k, x]) => [k, x[0]]), v => { m = v; draw(); })), row(pick("The test uses:", Object.entries(D), v => { d = v; draw(); })), s); draw();
    } };

  S.kitchentest = { at: [18, 5], title: "Who was here before?", intro: "Three tests, one database. Shuffle the order, and run them.",
    run(b) {
      const T = { A: "a new user has no tasks", B: "one added task is the only one", C: "two tasks are sorted by date" }; let ord = ["A", "B", "C"], own = false, runs = 0, left = 0; const o = el("div", "pipe"), s = say(); const draw = () => { const before = left; let n = left; const res = ord.map(k => { const seen = own ? 0 : n, ok = k === "A" ? seen === 0 : k === "B" ? seen === 0 : seen === 0; if (k === "B") n += 1; if (k === "C") n += 2; return [k, ok]; }); if (runs) left = n; o.replaceChildren(...res.map(([k, ok]) => el("span", "step" + (runs && !ok ? " hot" : ""), `${T[k]}${runs ? (ok ? ": green" : ": RED") : ""}`))); const bad = res.filter(x => !x[1]).length; s.className = "say " + (!runs ? "" : bad ? "bad" : "ok"); s.textContent = !runs ? "Nothing was run yet." : bad ? `${bad} of 3 are red. ${before ? plural(before, "task") + " were left over from the last run." : "The ones before have left something behind."} Nobody has changed the program.` : own ? `All green, as many times as you like. In the database, there are ${n} tasks, and nobody cares.` : "All green. Is this luck?"; };
      const rb = row(btn("Run", () => { runs++; draw(); }, "btn"), btn("Shuffle and run", () => { ord = [...ord].sort(() => Math.random() - 0.5); runs++; draw(); }, "btn"), btn("New database", () => { left = 0; runs = 0; draw(); }, "btn alt")); b.append(row(check(" Each test has its own user", false, v => { own = v; runs = 0; left = 0; draw(); })), rb, o, s); draw();
    } };

  S.sideentrance = { at: [18, 6], title: "Who notices it?", intro: "Ten tests. Choose how many of them sign in through the real form, and what breaks.",
    run(b) {
      let r = 0, w = "form"; const s = say(), out = el("p", "big"); const draw = () => { const t = (r * 0.3 + (10 - r) * 0.05).toFixed(1); out.textContent = `One run: ${t} seconds`; const f = w === "form" ? r > 0 : w === "rule"; s.className = "say " + (f ? "ok" : "bad"); s.textContent = w === "form" ? (r ? `${plural(r, "test")} ${r === 1 ? "is" : "are"} red: nobody can sign in any more.` : "All ten are green, and not a single user gets in.") : w === "rule" ? "All tests that touch the rule see it, whichever way they came in." : "No test sees this. Somebody on the Internet sends the header “I am the administrator”, and is. This is why the short way belongs only into the test project."; };
      b.append(range("Through the real form:", 0, 10, 0, v => { r = v; draw(); }, v => `${v} of 10`), row(pick("What is broken:", [["form", "the sign-in"], ["rule", "a rule about tasks"], ["left", "the short way was delivered with the app"]], v => { w = v; draw(); })), out, s, P("Assumed: 0.3 seconds for the real way, 0.05 for the short one.", "small")); draw();
    } };

  S.findit = { at: [18, 7], title: "The page changes", intro: "Four ways of finding the button “Add task”. Choose what somebody changes in the page.",
    run(b) {
      const W = ["div > form > button:nth-child(5)", "#btn-7", ".btn-primary", "the button “Add task”"], C = { none: ["nothing", [1, 1, 1, 1], "All find it."], field: ["a new field is added above it", [0, 1, 1, 1], "For a person, nothing has changed. The first test is red anyway."], blue: ["a second blue button is added", [1, 1, 0, 1], "Now there are two with this class. Which one is meant?"], tool: ["a new tool creates other ids", [1, 0, 1, 1], "Nobody sees ids. Except for the second test."], text: ["the button is called “OK” now", [1, 1, 1, 0], "Only the last one is red, and it is right: “OK” for what? Ask whether this is what you want."] }; const o = el("div", "pipe"), s = say(); const draw = k => { o.replaceChildren(...W.map((w, i) => el("span", "step" + (C[k][1][i] ? "" : " hot"), `${w}: ${C[k][1][i] ? "found" : "NOT found"}`))); s.textContent = C[k][2]; };
      b.append(row(pick("Somebody changes:", Object.entries(C).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("none");
    } };

  S.wolf = { at: [18, 8], title: "How often does he cry?", intro: "Choose how many tests you have, and how often one of them is red for no reason.",
    run(b) {
      const R = [0, 0.0001, 0.001, 0.005, 0.01], N = ["never", "1 in 10,000", "1 in 1,000", "5 in 1,000", "1 in 100"]; let n = 200, r = 2; const s = say(), out = el("p", "big"); const draw = () => { const p = 100 * (1 - Math.pow(1 - R[r], n)); out.textContent = `${p < 1 && p > 0 ? p.toFixed(1) : Math.round(p)}% of all runs are red for no reason`; const d = Math.round(p / 10); s.className = "say " + (p < 1 ? "ok" : "bad"); s.textContent = p < 1 ? "Red means something. Everybody looks." : p < 20 ? `With ten runs a day, somebody is disturbed ${d < 1 ? "every few days" : "about once a day"}. “Oh, that one.”` : `With ten runs a day, about ${d} are red. Nobody looks any more. If something really breaks tomorrow, it goes unnoticed.`; };
      b.append(range("Tests:", 50, 2000, 200, v => { n = v; draw(); }), range("Each one is red for no reason:", 0, 4, 2, v => { r = v; draw(); }, v => N[v]), out, s); draw();
    } };

  S.cleanfirst = { at: [18, 9], title: "First this, or first that?", intro: "A title needs at least 3 characters. Choose what somebody types, and the order of the two steps.",
    run(b) {
      const T = { a: "␣␣a␣␣", ok: "Pay rent", sp: "␣Pay␣rent␣", e: "␣␣␣␣" }; let t = "a", f = false; const o = el("div", "pipe"), s = say(); const cut = x => x.replace(/^␣+|␣+$/g, ""); const draw = () => { const raw = T[t], c = cut(raw), chk = f ? c : raw, ok = chk.length >= 3; o.replaceChildren(...(f ? [`cut off the spaces: “${c}”`, `count: ${c.length} characters, ${ok ? "fine" : "refused"}`] : [`count: ${raw.length} characters, ${ok ? "fine" : "refused"}`, ok ? `cut off the spaces: “${c}”` : "not reached"]).map((x, i) => el("span", "step" + (i === 0 ? " hot" : ""), `${i + 1}. ${x}`))); const bad = ok && c.length < 3; s.className = "say " + (bad ? "bad" : "ok"); s.textContent = bad ? `Stored: “${c}”, with ${plural(c.length, "character")}. Both steps have done their work correctly.` : ok ? `Stored: “${c}”.` : "Refused, with a clear message."; };
      b.append(row(pick("Somebody types:", Object.entries(T).map(([k, x]) => [k, x]), v => { t = v; draw(); })), row(check(" First cut, then count", false, v => { f = v; draw(); })), o, s, P("␣ stands for a space.", "small")); draw();
    } };

  S.picture = { at: [18, 10], title: "What the browser saw", intro: "The same page, the same link, the same green test. Switch the styles off.", tip: "A small copy of the page, drawn for this experiment.",
    run(b) {
      const o = el("div"), s = say(); let on = true, q = false; const draw = () => { const g = svg(420, 170, on ? "The list of tasks with colors and a layout" : "The list of tasks as plain text"); if (on) { g.add("rect", { x: 1, y: 1, width: 418, height: 168, fill: "#fff", stroke: "#cbd5e1" }); g.add("rect", { x: 1, y: 1, width: 418, height: 26, fill: "#f1f5f9" }); g.add("text", { x: 12, y: 18, fill: "#0f172a", "font-weight": 700 }, "TaskFlow"); g.add("text", { x: 20, y: 54, fill: "#0f172a", "font-size": 17, "font-weight": 700 }, "My tasks"); g.add("rect", { x: 20, y: 64, width: 380, height: 26, rx: 4, fill: "#d1e7dd" }); g.add("text", { x: 30, y: 81, fill: "#0a3622" }, "Added “Book the room”."); g.add("line", { x1: 20, x2: 400, y1: 104, y2: 104, stroke: "#cbd5e1" }); g.add("text", { x: 24, y: 128, fill: "#0d6efd" }, "Book the room"); g.add("rect", { x: 200, y: 114, width: 44, height: 20, rx: 10, fill: "none", stroke: "#b02a37" }); g.add("text", { x: 222, y: 128, fill: "#b02a37", "text-anchor": "middle" }, "High"); g.add("rect", { x: 340, y: 112, width: 50, height: 24, rx: 4, fill: "#a3cfbb" }); g.add("text", { x: 365, y: 128, fill: "#fff", "text-anchor": "middle" }, "Done"); } else { g.add("rect", { x: 1, y: 1, width: 418, height: 168, fill: "#fff", stroke: "#cbd5e1" }); ["TaskFlow", "• Home  • My tasks  • Projects  • About", "My tasks", "Added “Book the room”.", "Book the room    High    Fri 4 Dec    Done"].forEach((t, i) => g.add("text", { x: 10, y: 24 + i * 30, fill: "#000", "font-family": "Times, serif", "font-size": 14 }, t)); } o.replaceChildren(g); const red = q && !on; s.className = "say " + (red || on ? "ok" : "bad"); s.textContent = `Is the link there? Yes. ${q ? `Did everything arrive? ${on ? "Yes. Green." : "No: 404 bootstrap.min.css. RED, as it should be."}` : on ? "Green." : "Green. Nobody has asked for more."}`; };
      b.append(row(check(" The styles arrive", true, v => { on = v; draw(); })), row(check(" The test also asks whether everything has arrived", false, v => { q = v; draw(); })), o, s); draw();
    } };

  S.instruments = { at: [18, 11], title: "Whom do you believe?", intro: "Three instruments measure the mirror. Decide what you do.",
    run(b) {
      const A = { main: ["believe the most exact one", "bad", "So it was done. The telescope flew with the wrong mirror."], maj: ["take the majority", "", "Here, you would have been lucky. But two cheap instruments can have the same mistake. You still do not know why they disagree."], why: ["find out why they disagree", "ok", "You take the main instrument apart, and find a lens that is 1.3 millimeters away from its place. It costs some weeks, on the ground."], whole: ["test the finished mirror on another way", "ok", "The error was large. Even a simple test of the whole would have shown it."] }, o = el("div", "servers"), s = say(); [["Main instrument", "“perfect”", 0], ["Auxiliary instrument", "“something is wrong”", 1], ["Second instrument", "“the shape is wrong”", 1]].forEach(([n, t, r]) => { const d = el("div", "srv" + (r ? " bad" : " two")); d.append(el("b", "", n), el("span", "", t)); o.append(d); }); const draw = k => { s.className = "say " + A[k][1]; s.textContent = A[k][2]; };
      b.append(o, row(pick("You:", Object.entries(A).map(([k, x]) => [k, x[0]]), draw)), s); draw("main");
    } };

  /* ---------- chapter 19 ---------- */
  S.circle = { at: [19, 1], title: "Where are you?", intro: "You are in the middle of a round. What is the next step?",
    run: sorter([["r", "Write a test"], ["g", "Write code"], ["t", "Tidy up"]], [
      ["Everything is green. The code has two equal lines.", "t", "Now is the moment: with a net.", { r: "First remove the two equal lines. Otherwise, there will soon be four.", g: "Nothing is red. For what would you write code?" }],
      ["A new test is red, for the right reason.", "g", "The simplest code that makes it green.", { r: "One red test is enough.", t: "Not while something is red." }],
      ["Everything is green and tidy. The list still has two examples.", "r", "Take the simpler one of the two.", { g: "Without a red test, you do not know what is missing.", t: "It is tidy already." }],
      ["Everything is green. You have an idea for something that nobody has asked for.", "r", "Put it on the list. And ask whether somebody needs it. If so, it begins with a test, too.", { g: "Then there is code without a test, and without a reason.", t: "A new ability is no tidying up." }]]) };

  S.kata = { at: [19, 2], title: "The garage grows", intro: "Move the slider through the rounds. Each one begins with a red test.",
    run(b) {
      const R = [["30 minutes cost 0", "return 0;", "Silly, and right. It is all that the list has asked for so far."], ["31 minutes cost 2", "return minutes <= 30 ? 0 : 2;", "The second example forces a decision."], ["121 minutes cost 6", "return minutes <= 30 ? 0 : (minutes + 59) / 60 * 2;", "“Started” means: round up. This was a small jump."], ["60 minutes cost 2", "(nothing to do)", "Green at once! Is the test asleep? We write + 60 for a moment: red. Fine, it is awake."], ["10 hours cost 12", "return minutes <= 30 ? 0 : Math.Min((minutes + 59) / 60 * 2, 12);", "One more wrapping."], ["tidy up", "if (minutes <= Free) return 0;\nreturn Math.Min(StartedHours(minutes) * PerHour, PerDay);", "The numbers get names. No test was changed."]], pre = el("pre"), l = el("div", "pipe"), s = say(); const draw = v => { l.replaceChildren(...R.slice(0, 5).map(([t], i) => el("span", "step" + (i <= v ? " hot" : ""), t + (i < v || v === 5 ? ": green" : i === v ? ": red, then green" : ": still on the list")))); pre.textContent = R[v][1]; s.textContent = R[v][2]; };
      b.append(range("Round:", 0, 5, 0, draw, v => String(v + 1)), l, pre, s); draw(0);
    } };

  S.stones = { at: [19, 3], title: "How big are your steps?", intro: "Choose how many lines you write before you run the tests, and how often you make a mistake.", tip: "A simple model: looking for a mistake takes half a minute for each line that is under suspicion.",
    run(b) {
      let n = 30, m = 5; const s = say(), out = el("p", "big"); const draw = () => { const wrong = 300 * m / 100, runs = 300 / n, find = wrong * n * 0.5, run = runs * 0.1; out.textContent = `300 lines: ${Math.round(run)} ${Math.round(run) === 1 ? "minute" : "minutes"} of running, ${Math.round(find)} ${Math.round(find) === 1 ? "minute" : "minutes"} of searching`; s.className = "say " + (n <= 10 ? "ok" : n > 40 ? "bad" : ""); s.textContent = n <= 10 ? "If something is red, you look at the last few lines, and see it." : n > 40 ? "If something is red, it may be anywhere. And often, it is two mistakes at once." : "In between. If you get stuck, take smaller steps."; };
      b.append(range("Lines between two runs:", 2, 100, 30, v => { n = v; draw(); }), range("Mistakes in 100 lines:", 1, 10, 5, v => { m = v; draw(); }), out, s); draw();
    } };

  S.fits = { at: [19, 4], title: "Test-first, or not?", intro: "What would you do?",
    run: sorter([["t", "Test first"], ["s", "Try it out first"], ["l", "Just look at it"]], [
      ["When does a library card expire? The rule is written down.", "t", "A clear rule with edges. It hardly gets better than this.", { s: "What would you want to find out? The rule is known.", l: "You would have to wait until a card expires." }],
      ["Can this strange old file format be read at all?", "s", "Nobody knows it yet. Try it out, learn, and throw it away.", { t: "What should you expect? You do not know it yet.", l: "There is nothing to look at yet." }],
      ["The logo should be a little farther to the left.", "l", "Your eyes are the best tool here.", { t: "A test for three pixels helps nobody.", s: "There is not much to find out." }],
      ["A customer reports: in February, the bill is wrong.", "t", "First a test with February that is red. Then repair it.", { s: "You know what should come out.", l: "You would look at it once, and next February, it might be back." }]]) };

  S.scoreboard = { at: [19, 5], title: "Reach the number!", intro: "You are a programmer, and your boss measures you by one number. What is the easiest way to reach it?",
    run(b) {
      const N = { cov: ["90 percent coverage", "Call each method once, and check nothing.", "Mistakes found by users: the same as before."], bugs: ["few entries in the list of mistakes", "Do not write them down. “This is not a mistake, it is a wish.”", "The list is short, and the users are angry."], lines: ["many lines of code", "Copy in place of reusing.", "Each change now has to be made in five places."], tests: ["20 tests a week", "`Assert.Equal(4, 2 + 2);`", "The run takes longer, and nobody is any safer."], none: ["“How many mistakes did users find, and why?”", "There is no trick. You would have to make fewer mistakes, and talk about the causes.", "A question, and no goal. So it stays useful."] }, s = say(), q = el("p"); const draw = k => { q.textContent = "The easiest way: " + N[k][1]; s.className = "say " + (k === "none" ? "ok" : "bad"); s.textContent = N[k][2]; };
      b.append(row(pick("The number:", Object.entries(N).map(([k, x]) => [k, x[0]]), draw)), q, s); draw("cov");
    } };

  S.watchman = { at: [19, 6], title: "Climb over the fence", intro: "The garage: up to 30 minutes free, then 2 for each started hour, at most 12. Choose the minutes that your tests try, and see who gets through.",
    run(b) {
      const F = m => m <= 30 ? 0 : Math.min(Math.floor((m + 59) / 60) * 2, 12), M = [["<= became <", m => m < 30 ? 0 : Math.min(Math.floor((m + 59) / 60) * 2, 12)], ["30 became 31", m => m <= 31 ? 0 : Math.min(Math.floor((m + 59) / 60) * 2, 12)], ["59 became 60", m => m <= 30 ? 0 : Math.min(Math.floor((m + 60) / 60) * 2, 12)], ["Min became Max", m => m <= 30 ? 0 : Math.max(Math.floor((m + 59) / 60) * 2, 12)], ["12 became 13", m => m <= 30 ? 0 : Math.min(Math.floor((m + 59) / 60) * 2, 13)]], on = { 10: true, 30: false, 31: false, 60: false, 121: false, 600: true }, o = el("div", "pipe"), s = say(); const draw = () => { const T = Object.keys(on).filter(k => on[k]).map(Number), L = M.map(([n, f]) => [n, T.some(m => f(m) !== F(m))]); o.replaceChildren(...L.map(([n, c]) => el("span", "step" + (c ? " hot" : ""), `${n}: ${c ? "noticed" : "got through"}`))); const k = L.filter(x => x[1]).length, cov = T.some(m => m <= 30) && T.some(m => m > 30); s.className = "say " + (k === 5 ? "ok" : "bad"); s.textContent = `${k} of 5 noticed. Coverage: ${cov ? "every line ran" : "not every line ran"}.${k === 5 ? ` With ${plural(T.length, "test")}. Can you do it with fewer?` : ""}`; };
      b.append(...Object.keys(on).map(k => row(check(` ${k} minutes`, on[k], v => { on[k] = v; draw(); }))), o, s); draw();
    } };

  S.heightbar = { at: [19, 7], title: "How high do you hang the bar?", intro: "The coverage changes a little with each change. Today it is 79 percent. Choose the floor, and see ten changes.", tip: "The ten changes are invented.",
    run(b) {
      const C = [79, 78, 80, 79, 77, 79, 81, 78, 61, 79], g = svg(420, 130, "Coverage after ten changes, and the floor"), s = say(); const draw = f => { g.clear(); C.forEach((c, i) => g.add("rect", { x: 30 + i * 38, y: 110 - c, width: 28, height: c, class: c < f ? "badhead" : "stale" })); g.add("line", { x1: 24, x2: 414, y1: 110 - f, y2: 110 - f, class: "l2" }); g.add("text", { x: 30, y: 126, class: "soft" }, "change 1"); g.add("text", { x: 404, y: 126, "text-anchor": "end", class: "soft" }, "change 10"); const n = C.filter(c => c < f).length; s.className = "say " + (f > 61 && f <= 77 ? "ok" : "bad"); s.textContent = f <= 61 ? "Number 9 goes through: a large rule without a single test. The floor is too low to stop anybody." : f <= 77 ? "Only number 9 is stopped. This is exactly what it is for." : `${plural(n, "change")} of 10 ${n === 1 ? "is" : "are"} stopped, most of them for nothing. Soon, somebody writes tests that check nothing, only to get through.`; };
      b.append(range("The floor:", 50, 90, 75, draw, v => v + "%"), g, s); draw(75);
    } };

  S.rounds19 = { at: [19, 8], title: "Which examples are on your list?", intro: "Two versions of the rule. Switch on examples, and see which version passes.",
    run(b) {
      const q = (c, d, done) => d !== null && d < 0 && !done ? "High" : d === 0 || d === 1 ? (c === "Low" ? "Medium" : "High") : c, r = (c, d, done) => done || d === null || d > 1 ? c : d < 0 || c !== "Low" ? "High" : "Medium", E = [["low, without a date", "Low", null, false, "Low"], ["low, overdue", "Low", -1, false, "High"], ["low, due today", "Low", 0, false, "Medium"], ["low, in two days", "Low", 2, false, "Low"], ["low, due today, finished", "Low", 0, true, "Low"]], on = [true, true, true, true, false], o = el("div", "cols"), s = say(); const draw = () => { const A = E.filter((e, i) => on[i]), f = fn => A.filter(e => fn(e[1], e[2], e[3]) !== e[4]), Q = f(q), R = f(r); o.replaceChildren(box(Q.length ? "bad" : "ok", "The quick version", ...A.map(e => P(`${e[0]}: ${q(e[1], e[2], e[3])}`, "small")), P(Q.length ? "RED" : "green")), box(R.length ? "bad" : "ok", "The version from the lesson", ...A.map(e => P(`${e[0]}: ${r(e[1], e[2], e[3])}`, "small")), P(R.length ? "RED" : "green"))); s.className = "say " + (Q.length ? "ok" : "bad"); s.textContent = Q.length ? "The example with the finished task tells the two apart." : "Both are green. You would not notice any difference, and would deliver the quick one."; };
      b.append(...E.map((e, i) => row(check(` ${e[0]}: expects ${e[4]}`, on[i], v => { on[i] = v; draw(); }))), o, s); draw();
    } };

  S.survivors = { at: [19, 9], title: "Is a test missing?", intro: "These mistakes have survived. Decide for each one.",
    run: sorter([["t", "Write a test"], ["n", "Leave it alone"]], [
      ["“due < today” became “due <= today” in the rule for overdue tasks.", "t", "A user would notice it: today’s tasks would be red.", { n: "Somebody gets an alarm for a task that still has time until the evening." }],
      ["In “High 0, Medium 1, all others 2”, the 2 became 3.", "n", "Only the order counts, and it is the same. No test can notice it.", { t: "What should this test look at? The list is exactly the same." }],
      ["The text of an entry in the log has changed.", "n", "It is for people, and it may change. Unless a program reads it.", { t: "Then the test is red at each better wording." }],
      ["In “project is none OR project is this one”, the OR became AND.", "t", "The filter shows nothing at all any more. Somebody would notice this within a minute.", { n: "Try it out in your head: all lists are empty." }]]) };

  S.launch = { at: [19, 10], title: "Will it fit?", intro: "A number with 16 bits ends at 32,767. Choose the rocket, and how fast it gets.", tip: "The values are an example, and not the real ones.",
    run(b) {
      let v = 20, p = "off"; const g = svg(420, 70, "The value and the largest number that fits"), s = say(); const draw = () => { const x = v * 1000, ok = x <= 32767; g.clear(); g.add("rect", { x: 10, y: 20, width: x / 60000 * 400, height: 24, class: ok ? "stale" : "badhead" }); g.add("line", { x1: 10 + 32767 / 60000 * 400, x2: 10 + 32767 / 60000 * 400, y1: 8, y2: 52, class: "l2" }); g.add("text", { x: 10 + 32767 / 60000 * 400, y: 66, "text-anchor": "middle", class: "bold" }, "32,767"); s.className = "say " + (ok || p !== "off" ? "ok" : "bad"); s.textContent = ok ? `${x.toLocaleString("en-US")} fits. As long as no rocket is faster, nobody notices anything, for years.` : p === "off" ? "It does not fit. Both computers switch themselves off, for a calculation that nobody needs any more." : p === "cap" ? "It does not fit. The program takes the largest possible value, writes it down, and flies on." : "The test on the ground is red. Nobody has to fly for it."; };
      b.append(range("The value:", 5, 55, 20, x => { v = x; draw(); }, x => (x * 1000).toLocaleString("en-US")), row(pick("If it does not fit:", [["off", "the computer switches off"], ["cap", "take the largest value and go on"], ["test", "a test with the new flight path exists"]], x => { p = x; draw(); })), g, s); draw();
    } };

  /* ---------- chapter 20 ---------- */
  S.burglar = { at: [20, 1], title: "Two people look at the same page", intro: "A form to order books. Look at it with the eyes of a customer, and then with other eyes.",
    run(b) {
      const F = [["Number of books: [ 1 ]", "How many do I need?", "−5. Do I get money back?"], ["Price: 12.00 (hidden field)", "(sees nothing)", "0.01. Does the server calculate for itself, or does it believe me?"], ["Your comment: [       ]", "“Please wrap as a gift.”", "<script>… Who reads this, and in which page?"], ["Order number in the address: 1207", "Good, I will write it down.", "1206? 1205? Whose are these?"], ["Button “Cancel” is gray", "Too bad, it has been sent already.", "The button is gray. Is the address behind it gray, too?"]], o = el("div", "pipe"), s = say(); const draw = a => { o.replaceChildren(...F.map(f => { const d = el("div", "step" + (a ? " hot" : "")); d.append(el("b", "", f[0]), document.createElement("br"), a ? f[2] : f[1]); return d; })); s.className = "say " + (a ? "bad" : "ok"); s.textContent = a ? "Each of these questions takes ten seconds. Has your program an answer to them?" : "A nice form. It works."; };
      b.append(row(check(" With the eyes of somebody who wants to get in", false, draw)), o, s); draw(false);
    } };

  S.tour = { at: [20, 2], title: "What do you do about it?", intro: "Dangers for a small online shop. Choose an answer.",
    run: sorter([["d", "Do something"], ["l", "Leave it out"], ["h", "Hand it over"], ["a", "Accept it"]], [
      ["Credit card numbers could be stolen from our database.", "h", "A payment service keeps them. What you do not have cannot be stolen from you.", { d: "Possible, but the rules for it are strict, and the effort is enormous.", l: "Without payment, no shop.", a: "You would not want to explain this to your customers." }],
      ["Customers can see the orders of others by changing the number.", "d", "At once. And a test with somebody else.", { l: "Customers want to see their orders.", h: "To whom? It is your page.", a: "Everybody can do it, and the damage is great." }],
      ["An old page for importing data, which nobody uses any more, has no protection.", "l", "Delete it. What does not exist cannot be broken into.", { d: "Work for something that nobody needs.", h: "Nobody wants it.", a: "It is an open window." }],
      ["Somebody can find out how many books we have in stock.", "a", "Hardly any damage. Write it down, with the reason.", { d: "Is there nothing more important to do?", l: "Customers want to know whether a book is there.", h: "Nobody has to take care of this." }]]) };

  S.pasted = { at: [20, 3], title: "Type into the search box", intro: "Choose what somebody types, and how the program hands it to the database. The database contains 3 notes of Ana and 5 of others.", tip: "No real database: the experiment knows these three inputs.",
    run(b) {
      const I = { milk: "milk", brien: "O'Brien", att: "' OR 1=1 --" }; let i = "milk", p = false; const pre = el("pre"), out = el("p", "big"), s = say(); const draw = () => { const w = I[i]; pre.textContent = p ? `… WHERE Owner = 'ana' AND Text LIKE @words\n@words = [%${w}%]` : `… WHERE Owner = 'ana'\n  AND Text LIKE '%${w}%'`; const r = i === "milk" ? [P("1 note found"), "ok", "An honest search. In this case, both ways do the same. This is why nobody notices it."] : i === "brien" ? (p ? ["1 note found", "ok", "A name with a quotation mark is only a name."] : ["Syntax error", "bad", "Mr. O’Brien is no attacker. He only has the wrong name for this program."]) : p ? ["0 notes found", "ok", "Nobody has written this into their notes."] : ["8 notes found", "bad", "All notes of all people. The quotation mark has ended the text, and the rest was a command."]; out.textContent = typeof r[0] === "string" ? r[0] : r[0].textContent; s.className = "say " + r[1]; s.textContent = r[2]; };
      b.append(row(pick("Somebody types:", Object.entries(I), v => { i = v; draw(); })), row(check(" With a parameter", false, v => { p = v; draw(); })), pre, out, s); draw();
    } };

  S.board = { at: [20, 4], title: "What does the browser make of it?", intro: "Three names in a greeting. Choose how the page deals with them. Here, nothing is carried out: the experiment only tells you what would happen.",
    run(b) {
      const N = { ana: "Ana", bold: "<b>Ana</b>", scr: "<script>…</script>" }; let n = "scr", e = false, c = false; const pre = el("pre"), o = el("div", "cols"), s = say(); const draw = () => { const t = N[n], enc = t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); pre.textContent = `<h1>Hello ${e ? enc : t}!</h1>`; const run = n === "scr" && !e; const shows = e || n === "ana" ? `Hello ${t}!` : n === "bold" ? "Hello Ana! (Ana in bold)" : "Hello !"; o.replaceChildren(box(run && !c ? "bad" : "ok", "The browser shows", P(shows), P(run ? (c ? "and ignores the script, because of the header" : "and runs the script, as if it came from you") : "", "small"))); s.className = "say " + (run ? (c ? "" : "bad") : n === "bold" && !e ? "bad" : "ok"); s.textContent = run ? (c ? "The second wall has held. But the first one has a hole: repair it." : "It can now do everything that the user can do on this page.") : n === "bold" && !e ? "Only bold letters. But whoever can do this can do more." : e && n !== "ana" ? "It is shown exactly as it was typed. Strange, and harmless." : "All is well."; };
      b.append(row(pick("The name:", Object.entries(N), v => { n = v; draw(); })), row(check(" Encoded", false, v => { e = v; draw(); })), row(check(" Content-Security-Policy", false, v => { c = v; draw(); })), pre, o, s); b.querySelector("select").value = "scr"; draw();
    } };

  S.hotel = { at: [20, 5], title: "Try the doors", intro: "You are Ben, in room 2. Try all doors. Then change what the lock asks.",
    run(b) {
      let q = "guest"; const O = ["Ana", "Ben", "Clara", "Dana"], o = el("div", "servers"), s = say(); let tried = {}; const draw = () => { o.replaceChildren(...O.map((n, i) => { const open = tried[i] && (q === "none" || q === "guest" || n === "Ben"), d = el("div", "srv" + (tried[i] ? (open ? (n === "Ben" ? " two" : " bad") : "") : "")); d.append(el("b", "", "Room " + (i + 1)), el("span", "", tried[i] ? (open ? n + "’s things" : "closed") : "?"), btn("Try", () => { tried[i] = true; draw(); }, "btn alt")); return d; })); const k = Object.keys(tried).length, bad = Object.keys(tried).filter(i => O[i] !== "Ben" && q !== "owner").length; s.className = "say " + (!k ? "" : bad ? "bad" : "ok"); s.textContent = !k ? "You have a key card, and you are a guest." : bad ? `You are in ${plural(bad, "room")} of others. The lock has asked whether you are a guest. You are.` : q === "owner" ? "Only your own room opens. For the others, you learn nothing, not even whether somebody lives there." : "Your own room opens. As long as you try only this one, everything looks right."; };
      b.append(row(pick("The lock asks:", [["guest", "“Are you a guest?”"], ["owner", "“Is this your room?”"]], v => { q = v; draw(); })), o, row(btn("Start again", () => { tried = {}; draw(); }, "btn alt")), s); draw();
    } };

  S.assistant = { at: [20, 6], title: "Who sends the letter?", intro: "A request to delete task 17 arrives. Switch the walls on and off, and choose where it comes from.",
    run(b) {
      let f = "cat", t = false, l = false; const o = el("div", "pipe"), s = say(); const draw = () => { const cookie = f === "own" || !l, tok = f === "own", ok = cookie && (!t || tok); o.replaceChildren(el("span", "step hot", `Ana’s cookie: ${cookie ? "sent along" : "stays at home"}`), el("span", "step" + (t ? " hot" : ""), `The secret from our form: ${t ? (tok ? "is there" : "is missing") : "nobody asks for it"}`), el("span", "step" + (ok ? " hot" : ""), ok ? "Task 17 is deleted" : cookie ? "Refused: 400" : "Refused: who are you?")); s.className = "say " + (ok === (f === "own") ? "ok" : "bad"); s.textContent = ok ? (f === "own" ? "Ana wanted it." : "Ana was looking at cats. She has not clicked anything.") : f === "cat" ? `The strange page does not get through.${t && l ? " Two walls, of different kinds." : ""}` : "Ana’s own request was refused."; };
      b.append(row(pick("The request comes from:", [["cat", "a page with cat pictures"], ["own", "TaskFlow’s own form"]], v => { f = v; draw(); })), row(check(" A secret in each form", false, v => { t = v; draw(); })), row(check(" Cookie with SameSite=Lax", false, v => { l = v; draw(); })), o, s); draw();
    } };

  S.thief = { at: [20, 7], title: "Somebody has the table", intro: "A thief has the table with the hashes, and tries out passwords. Choose how slow the hash is, and how good the password.", tip: "Assumed: 10 billion tries a second for a quick hash, and 10,000 for a slow one. The real values depend on the computer.",
    run(b) {
      const W = { top: ["“sunshine”, on the list of the most frequent ones", 1e5], eight: ["8 random small letters", Math.pow(26, 8)], ten: ["10 random characters", Math.pow(70, 10)], four: ["5 random words", Math.pow(7776, 5)] }; let w = "eight", q = true; const s = say(), out = el("p", "big"); const fmt = t => t < 1 ? "less than a second" : t < 120 ? `${Math.round(t)} seconds` : t < 7200 ? `${Math.round(t / 60)} minutes` : t < 172800 ? `${Math.round(t / 3600)} hours` : t < 63072000 ? `${Math.round(t / 86400)} days` : `${big(Math.round(t / 31536000))} years`; const draw = () => { const t = W[w][1] / (q ? 1e10 : 1e4); out.textContent = `All tried out after: ${fmt(t)}`; s.className = "say " + (t > 3e8 ? "ok" : t > 8e5 ? "" : "bad"); s.textContent = w === "top" ? "Here, no hash helps. The thief begins with such a list. So refuse the most frequent passwords." : q ? "A quick hash helps the thief, and nobody else." : t > 3e8 ? "Good enough. He will look for an easier victim." : "A million times longer than with the quick one. The user does not notice any difference."; };
      b.append(row(pick("The password:", Object.entries(W).map(([k, x]) => [k, x[0]]), v => { w = v; draw(); })), row(check(" A hash that is slow on purpose", false, v => { q = !v; draw(); })), out, s); b.querySelector("select").value = "eight"; draw();
    } };

  S.bakery = { at: [20, 8], title: "What is in your bread?", intro: "A hole becomes known in the package “Flour 2.1”. Choose how your project looks after its packages.",
    run(b) {
      const W = { none: ["nobody looks", "bad", "You read about it in the newspaper, perhaps. Then you search."], rep: ["a check that reports", "bad", "On page 14 of the output, it says “High”. The build is green. Nobody reads page 14 of a green build."], direct: ["a gate, only for your own packages", "bad", "You have never heard of “Flour”. It came along with “Dough”. The gate lets it pass."], all: ["a gate, for all packages", "ok", "The build is red, a few hours after the hole has become known, on each computer. It says which version is repaired."] }, o = el("div", "pipe"), s = say(); [["Your project", ""], ["Dough 5.0 (you have chosen it)", ""], ["Yeast 1.4 (came along with Dough)", ""], ["Flour 2.1 (came along with Dough): known hole", " hot"]].forEach(([t, c], i) => o.append(el("span", "step" + c, "\u2003".repeat(Math.min(i, 2)) + t))); const draw = k => { s.className = "say " + W[k][1]; s.textContent = W[k][2]; };
      b.append(o, row(pick("Your project has:", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), s); draw("none");
    } };

  S.doorman = { at: [20, 9], title: "May this go into the book?", intro: "You are the doorman. Decide for each line of the log.",
    run: sorter([["y", "Write it down"], ["n", "Better not"]], [
      ["“User 7 tried to open task 17, which is not hers”", "y", "Once is a typing mistake. Two hundred times is an attack.", { n: "How would you notice an attack then?" }],
      ["“Sign-in failed for ana@example.com with password Sunshine1”", "n", "The right one is probably Sunshine11. And now all who read the log know it.", { y: "A wrong password is almost a right one." }],
      ["“Account 7 was locked after 5 wrong passwords”", "y", "Who, what, when. Nothing that was typed.", { n: "This is one of the most important lines." }],
      ["“Search: HIV test near me”", "n", "You do not need this to repair a mistake. And it is nobody’s business.", { y: "Would you like to read this about yourself in the log of a strange company?" }],
      ["“The role of account 12 was changed by account 1”", "y", "If something strange happens later, this line answers the first question.", { n: "Changes of rights belong into the log." }]]) };

  S.review = { at: [20, 10], title: "Be there in the same second", intro: "Two strangers register with a brand-new TaskFlow. Move the second one closer to the first.",
    run(b) {
      let d = 400, u = false; const g = svg(420, 96, "When each one looks, calculates and saves"), s = say(); const draw = () => { const H = 100, X = t => 60 + t * 0.55; g.clear(); const s2 = u ? Math.max(d + H, H + 20) : d; [["Ana", 0], ["Ben", d]].forEach(([n, t], i) => { const look = u ? t + H : t; g.add("text", { x: 4, y: 28 + i * 40, class: "soft" }, n); g.add("rect", { x: X(t), y: 14 + i * 40, width: H * 0.55, height: 20, class: "stale" }); g.add("rect", { x: X(look) - 3, y: 10 + i * 40, width: 6, height: 28, class: "badhead" }); }); g.add("text", { x: 60, y: 94, class: "soft" }, "red: looks whether somebody is there"); const two = !u && d < H; s.className = "say " + (two ? "bad" : "ok"); s.textContent = two ? "Ben looks while Ana’s password is still being calculated. Nobody is there yet! Two administrators." : u ? "Looking and saving are one unit now, after the slow step. Whoever comes second sees the first one, however close he is." : "Ben looks after Ana has been saved. One administrator. This is what it looked like in each test so far."; };
      b.append(range("Ben comes after:", 0, 500, 400, v => { d = v; draw(); }, v => v + " ms"), row(check(" With the repair", false, v => { u = v; draw(); })), g, s); draw();
    } };

  S.walls = { at: [20, 11], title: "Repair one wall", intro: "Four walls, and each one had a hole. Repair one of them. How far would the strangers have got?", tip: "What would have happened is a guess, based on the reports.",
    run(b) {
      const W = ["The update is installed", "The passwords are not in a file", "The guard is awake", "Only a few rights for each account"], on = [false, false, false, false], o = el("div", "pipe"), s = say(); const draw = () => { const r = on[0] ? ["They do not get in. They try the next company.", "ok"] : on[2] ? [`They get in, and are noticed after a few days, and not after 76.${on[1] || on[3] ? " And they have hardly reached anything." : ""}`, "ok"] : on[1] || on[3] ? ["They get into one computer, and do not get any further from there. Bad, but not 145 million people.", ""] : ["76 days, about 50 databases, 145 million people.", "bad"]; o.replaceChildren(...W.map((w, i) => el("span", "step" + (on[i] ? " hot" : ""), w + (on[i] ? "" : ": no")))); s.className = "say " + r[1]; s.textContent = r[0]; };
      b.append(...W.map((w, i) => row(check(" " + w, false, v => { on[i] = v; draw(); }))), o, s); draw();
    } };

  /* ---------- chapter 21 ---------- */
  S.places = { at: [21, 1], title: "Where is your change?", intro: "You have changed a file. Choose commands, and watch where the change is, and who can see it.",
    run(b) {
      let st; const N = ["your folder", "the stage", "your repository", "origin"], o = el("div", "servers"), s = say(); const start = () => { st = { at: 0, msg: "You have typed something. So far, only your editor knows about it." }; draw(); }; const draw = () => { o.replaceChildren(...N.map((n, i) => { const h = i <= st.at, d = el("div", "srv" + (h ? " two" : "")); d.append(el("b", "", n), el("span", "", h ? "has the change" : "—")); return d; })); s.className = "say " + (st.bad ? "bad" : st.at === 3 ? "ok" : ""); s.textContent = st.msg; }; const go = c => { const A = { add: [0, "It will be on the next photo."], commit: [1, "The photo has been taken. It is on your computer, and will not get lost any more."], push: [2, "Now all others can fetch it."] }[c]; if (st.at === A[0]) st = { at: A[0] + 1, msg: A[1] }; else st = { at: st.at, bad: st.at < A[0], msg: st.at > A[0] ? "This has been done already. Nothing changes." : { commit: "“no changes added to commit”. The stage is empty: git add first.", push: "“Everything up-to-date”. There is no new photo yet. This surprises everybody once." }[c] }; draw(); };
      b.append(row(btn("git add", () => go("add"), "btn"), btn("git commit", () => go("commit"), "btn"), btn("git push", () => go("push"), "btn"), btn("Start again", start, "btn alt")), o, s); start();
    } };

  S.drift21 = { at: [21, 2], title: "How wide does the crack get?", intro: "Your branch and main drift apart. Choose how many people work on main, and how long your branch lives.", tip: "A simple model: each person changes 3 of 200 files a day, and you, too.",
    run(b) {
      let p = 4, d = 3; const s = say(), out = el("p", "big"); const draw = () => { const mine = 200 * (1 - Math.pow(1 - 3 / 200, d)), q = 1 - Math.pow(1 - 3 / 200, d * p), c = mine * q; out.textContent = `Files that both sides have changed: about ${c < 1 ? c.toFixed(1) : Math.round(c)}`; s.className = "say " + (c < 2 ? "ok" : c < 10 ? "" : "bad"); s.textContent = c < 2 ? "If there is a conflict at all, it is a small one. You still know what you were thinking." : c < 10 ? "An unpleasant afternoon. Bring main into your branch more often." : "Nobody knows any more what each change was good for. Now people begin to delete the work of others, so that it compiles."; };
      b.append(range("Other people:", 1, 20, 4, v => { p = v; draw(); }), range("Your branch lives:", 1, 60, 3, v => { d = v; draw(); }, v => plural(v, "day")), out, s); draw();
    } };

  S.combine = { at: [21, 3], title: "Be Git", intro: "The line was: “Tax: 20 percent”. Choose what Ana and Ben have made of it.",
    run(b) {
      const O = ["Tax: 20 percent", "Tax: 19 percent", "Tax: from the settings"], L = [["unchanged", O[0]], ["19 percent", O[1]], ["from the settings", O[2]]]; let a = O[0], c = O[2]; const o = el("div", "cols"), s = say(); const opt = L.map(([t, v]) => [v, t]); const draw = () => { const r = a === c ? a : a === O[0] ? c : c === O[0] ? a : null; o.replaceChildren(box("", "Ana", P(a, "small")), box("", "Ben", P(c, "small")), box(r ? "ok" : "bad", "Result", P(r || "CONFLICT", "small"))); s.className = "say " + (r ? "ok" : "bad"); s.textContent = r ? (a === c ? (a === O[0] ? "Nobody has changed anything." : "Both had the same idea. Nothing to decide.") : `Only ${a === O[0] ? "Ben" : "Ana"} has changed this line. So it is clear what is meant.`) : "Both have changed it, in different ways. Is the tax 19 percent, or in the settings? Perhaps both: 19 as the usual value in the settings. Only people can know this."; };
      b.append(row(pick("Ana:", opt, v => { a = v; draw(); })), row(pick("Ben:", opt, v => { c = v; draw(); })), o, s); const q = b.querySelectorAll("select"); q[1].value = O[2]; draw();
    } };

  S.moving21 = { at: [21, 4], title: "May you rebase?", intro: "Decide for each situation.",
    run: sorter([["y", "Yes"], ["n", "Better not"]], [
      ["Three commits on your computer, not pushed yet.", "y", "Nobody else has them. Tidy up as you like.", { n: "Who could be bothered by it?" }],
      ["The branch main, because the history looks untidy.", "n", "Everybody has it. Everybody would be in trouble.", { y: "Each person in the team builds on these commits." }],
      ["Your branch, which Ben has fetched in order to help you.", "n", "He builds on your old commits. Merge, or talk to him first.", { y: "Then Ben has everything twice." }],
      ["Your pushed branch, on which nobody else works.", "y", "With --force-with-lease, to be safe.", { n: "You may. But check that it is really only yours." }]]) };

  S.album = { at: [21, 5], title: "What does it say on the back?", intro: "In two years, somebody reads this first line. Does it help?",
    run: sorter([["g", "Helps"], ["w", "Write it again"]], [
      ["Round the total once, at the end", "g", "It says what happens if you take the commit.", { w: "What would you still want to know? The reason belongs into the lines below." }],
      ["Various improvements", "w", "Which ones? And why together?", { g: "Try to find out from it when the rounding was changed." }],
      ["Changed < to <= in line 41", "w", "You can see this in the difference. Better: “Count a task that is due today as overdue”.", { g: "In two years, line 41 is somewhere else." }],
      ["Add a discount and repair the login and update packages", "w", "Three commits in one. Try to take back only the login.", { g: "Look at the word “and”." }],
      ["Refuse requests with a wrong length", "g", "Clear. This is the line that OpenSSL would have needed.", { w: "It says exactly what it does." }]]) };

  S.numbers = { at: [21, 6], title: "May I update?", intro: "You use version 2.4.1 of a library. A new version has come out. What do you expect?",
    run(b) {
      const V = { "2.4.2": ["ok", "Only repairs. Take it soon, above all if it closes a security hole."], "2.5.0": ["ok", "New abilities, and everything that you use should still work. Run your tests."], "3.0.0": ["", "Something that you perhaps use has changed or disappeared. Read what they have written about it first."], "0.9.0": ["bad", "With a 0 in front, nothing is promised yet. And it would be older than yours."], "3.0.0-beta": ["bad", "Not finished yet. Try it out, but do not deliver with it."] }, s = say(); const draw = k => { s.className = "say " + V[k][0]; s.textContent = V[k][1]; };
      b.append(row(pick("The new version:", Object.keys(V).map(k => [k, k]), draw)), s, P("This is what the numbers promise. Whether the authors keep to it, your tests will tell you.", "small")); draw("2.4.2");
    } };

  S.halves21 = { at: [21, 7], title: "Find it yourself", intro: "One of 64 commits has broken something. From there on, everything is broken. You may try out single commits.",
    run(b) {
      let bad, lo, hi, n, mid; const g = svg(420, 50, "The commits that are still under suspicion"), s = say(), r = row(); const start = () => { bad = 1 + Math.floor(Math.random() * 64); lo = 0; hi = 64; n = 0; draw("Commit 0 worked. Commit 64 does not."); }; const tr = c => { n++; if (c < bad) lo = c; else hi = c; draw(`Commit ${c} ${c < bad ? "works. So it came later." : "is broken. So it was this one, or an earlier one."}`); }; const draw = m => { g.clear(); for (let i = 1; i <= 64; i++) g.add("rect", { x: 6 + i * 6.2, y: 12, width: 4.6, height: 26, class: i > lo && i <= hi ? "badhead" : "axis" }); const end = hi - lo === 1; mid = Math.floor((lo + hi) / 2); s.className = "say " + (end ? "ok" : ""); s.textContent = end ? `It was commit ${hi}. Found with ${plural(n, "try").replace("trys", "tries")}.` : `${m} ${hi - lo} are still under suspicion.`; r.replaceChildren(...(end ? [] : [btn(`Try commit ${lo + 1}, the first one`, () => tr(lo + 1), "btn alt"), btn(`Try commit ${mid}, in the middle`, () => tr(mid), "btn")]), btn("Another one", start, "btn alt")); };
      b.append(g, r, s); start();
    } };

  S.reviewer = { at: [21, 8], title: "How much do you still see?", intro: "You have half an hour for a review. Choose how large the change is.", tip: "A rough model. Real people differ, and get tired.",
    run(b) {
      const s = say(), out = el("p", "big"), g = svg(420, 50, "How much of the change is read with attention"); const draw = v => { const share = Math.min(1, 250 / v); g.clear(); g.add("rect", { x: 10, y: 12, width: 400, height: 26, class: "axis", fill: "none" }); g.add("rect", { x: 10, y: 12, width: 400 * share, height: 26, class: "stale" }); out.textContent = `${Math.round(share * 100)}% read with attention`; s.className = "say " + (share > 0.9 ? "ok" : share > 0.4 ? "" : "bad"); s.textContent = share > 0.9 ? "“question: What happens if the list is empty?”" : share > 0.4 ? "“nit: There is a space too many in line 12.” After that, the eyes get tired." : "“Looks good to me.”"; };
      b.append(range("Changed lines:", 20, 2000, 100, draw), g, out, s); draw(100);
    } };

  S.sayit = { at: [21, 9], title: "What happens next?", intro: "The same discovery in a review: a division by zero. Choose how you say it, and see what the other person does.",
    run(b) {
      const C = { a: ["“Did you even test this?”", "bad", "Writes a long answer about how he *did* test it. The division by zero is still there. Next time, he asks somebody else."], b: ["“This is wrong.”", "", "Asks: “What is wrong?” You answer in the afternoon. A day is gone."], c: ["“must: With an empty list, Count is 0, and this divides by zero. What should the page show then?”", "ok", "Adds a test and two lines. Ten minutes later, it is done. And the question of what the page should show was a good one."], d: ["(You say nothing, so as not to hurt anybody)", "bad", "Thanks you, and merges. On Monday, a customer calls."] }, s = say(); const draw = k => { s.className = "say " + C[k][1]; s.textContent = C[k][2].replace(/\*/g, ""); };
      b.append(row(pick("You write:", Object.entries(C).map(([k, x]) => [k, x[0]]), draw)), s); draw("a");
    } };

  S.wholeway = { at: [21, 10], title: "The whole way", intro: "Follow the small change from the wish to main.",
    run(b) {
      const S0 = [["A branch: feature/show-overdue", "main stays as it is. It could be delivered now."], ["A red test, and a line of code", "“Show only what is late.” Green."], ["A pull request", "What, why, how tested. The automatic checks run for some minutes."], ["A question in the review", "“Is a task that is due today overdue?”"], ["A second commit", "A line in the test, and a sentence in the requirement."], ["Squash and merge", "One commit on main. Its message contains the decision."], ["Two years later", "Somebody wants to turn < into <=. A test turns red. git blame leads to the message. He reads it, and leaves it as it is."]], o = el("div", "pipe"), s = say(); const draw = v => { o.replaceChildren(...S0.map(([t], i) => el("span", "step" + (i <= v ? " hot" : ""), t))); s.className = "say" + (v === 6 ? " ok" : ""); s.textContent = S0[v][1]; };
      b.append(range("Step:", 0, 6, 0, draw, v => String(v + 1)), o, s); draw(0);
    } };

  S.heartbeat = { at: [21, 11], title: "Repeat my word", intro: "You send the word “bird”, and say how many letters it has. Lie.", tip: "An invented memory. The real answers were up to 64,000 characters long.",
    run(b) {
      const M = "bird|user=ana;password=sunshine11;|key=9F3A77C0|next visitor: ben@example.com|"; let n = 4, c = false; const pre = el("pre"), s = say(); const draw = () => { const ok = n <= 4; pre.textContent = c && !ok ? "(no answer)" : M.slice(0, n); s.className = "say " + (ok || c ? "ok" : "bad"); s.textContent = ok ? (n < 4 ? "You said less than you have sent. You get less back." : "4 letters, as promised. A polite server.") : c ? "The server compares: 4 letters have arrived, and somebody claims more. It does not answer. This is the whole repair." : `You have sent 4 letters and got ${n}. The rest was lying around in its memory.`; };
      b.append(range("“It has … letters”:", 1, 78, 4, v => { n = v; draw(); }), row(check(" The server checks the length", false, v => { c = v; draw(); })), pre, s); draw();
    } };

  /* ---------- chapter 22 ---------- */
  S.fog = { at: [22, 1], title: "To the lighthouse", intro: "Your first direction is wrong by 12 degrees, and each later one a little, too. Choose how often you stop and look.",
    run(b) {
      const E = [12, -9, 7, -10, 8, -6, 9, -8, 6, -7, 8, -9]; const g = svg(420, 170, "The way to the lighthouse"), s = say(); const draw = n => { g.clear(); const X = 380, Y = 85, step = 360 / n; let x = 20, y = 85, pts = [[x, y]]; for (let i = 0; i < n; i++) { const a = Math.atan2(Y - y, X - x) + E[i % 12] * Math.PI / 180; x += step * Math.cos(a); y += step * Math.sin(a); pts.push([x, y]); } g.add("circle", { cx: X, cy: Y, r: 9, class: "stale" }); g.add("text", { x: X, y: Y + 28, "text-anchor": "middle" }, "lighthouse"); pts.slice(1).forEach((p, i) => g.add("line", { x1: pts[i][0], y1: pts[i][1], x2: p[0], y2: p[1], class: "l1" })); pts.forEach(p => g.add("circle", { cx: p[0], cy: p[1], r: 3.5, class: "badhead" })); const off = Math.hypot(X - x, Y - y); const m = Math.round(off / 360 * 10000 / 10) * 10; s.className = "say " + (m < 400 ? "ok" : m < 1200 ? "" : "bad"); s.textContent = `On a walk of 10 kilometers, you arrive about ${m.toLocaleString("en-US")} meters away. ` + (n === 1 ? "You were not stupid. You only looked once." : m < 400 ? "Each direction was wrong, and it did not matter." : "Better. And still a swim."); };
      b.append(range("Steps:", 1, 12, 1, draw), g, s); draw(1);
    } };

  S.called = { at: [22, 2], title: "Agile, or only called so?", intro: "Decide for each team.",
    run: sorter([["y", "Agile"], ["n", "Only called so"]], [
      ["Each two weeks, three customers try out the new version, and the plan changes.", "y", "They learn and react. What their meetings are called does not matter.", { n: "What do they do with what they learn?" }],
      ["A meeting each morning. The program will be shown in autumn.", "n", "Nobody can tell them until autumn whether they are right.", { y: "Who tells them whether they are right?" }],
      ["“We write nothing down. We are agile.”", "n", "Documents have value, too. They only must not replace the program.", { y: "Read the last sentence of the manifesto again." }],
      ["They have a plan for six months. Each month, they throw away a part of it.", "y", "A plan that may change is a good plan.", { n: "Plans are allowed. What counts is whether they may change." }],
      ["Each wish is taken at once. But nobody dares to change the old part of the program.", "n", "They want to change, but they cannot. Tests and tidying up would help.", { y: "Being able to change is part of it." }]]) };

  S.whodecides = { at: [22, 3], title: "Who decides this?", intro: "Assign each question to the right person.",
    run: sorter([["p", "Product owner"], ["d", "Developers"], ["s", "Scrum Master"]], [
      ["Should the search or the export come first?", "p", "This is about value.", { d: "They may advise. But what is more valuable for the users?", s: "He takes care of how you work together, and not of the product." }],
      ["Do five stories fit into this sprint, or only four?", "d", "Those who build it know best.", { p: "Then the answer would be: all.", s: "He cannot know this, either." }],
      ["Do we need an index for this query?", "d", "This is about how.", { p: "She decides what, and not how.", s: "No. He is no technical boss." }],
      ["For a week, we have been waiting for access to the test server. Who takes care of it?", "s", "Clearing obstacles away is his job.", { p: "She could. But somebody has this as his job.", d: "They should be programming meanwhile." }],
      ["May the story be delivered without the logo in the PDF?", "p", "What may be missing is a question of value, too.", { d: "They can say what it costs. But who knows whether users miss it?", s: "He does not decide about the product." }]]) };

  S.juggle = { at: [22, 4], title: "All at once, or one after the other?", intro: "Each piece of work takes 2 days. One person does all of it. Choose how.", tip: "In reality, it is even worse: each time you switch, you have to think your way in again.",
    run(b) {
      let n = 4, all = true; const g = svg(420, 190, "When each piece of work is finished"), s = say(); const draw = () => { g.clear(); const total = 2 * n, w = 340 / total; let sum = 0; for (let i = 0; i < n; i++) { const y = 10 + i * 28; g.add("text", { x: 8, y: y + 15 }, String.fromCharCode(65 + i)); const D = all ? [i, n + i] : [2 * i, 2 * i + 1]; D.forEach(d => g.add("rect", { x: 30 + d * w, y, width: w - 1.5, height: 20, class: "stale" })); const end = D[1] + 1; sum += end; g.add("text", { x: 34 + end * w, y: y + 15 }, String(end)); } const avg = sum / n; s.className = "say " + (all ? "" : "ok"); s.textContent = `On average, somebody waits ${avg.toFixed(1)} days. ` + (all ? `The first result comes after ${n + 1} days.` : "The first result comes after 2 days. And the last one is not a day later than before."); };
      b.append(range("Pieces of work:", 2, 6, 4, v => { n = v; draw(); }), row(pick("How?", [["all", "a little of everything each day"], ["one", "one after the other"]], v => { all = v === "all"; draw(); })), g, s); draw();
    } };

  S.pullnext = { at: [22, 5], title: "What comes next?", intro: "Put the stories into an order by clicking. The value is in brackets.",
    run(b) {
      const S0 = { a: ["Assign a task (9)", "m"], m: ["Only members see it (8)", "c"], c: ["Create a team (6)", null], l: ["Leave a team (4)", "c"], o: ["Overview for the lead (7)", "a"] }; let done; const o = el("div"), r = row(), s = say(); const start = () => { done = []; draw("", "Begin."); }; const draw = (c, t) => { o.replaceChildren(...done.map((k, i) => P(`${i + 1}. ${S0[k][0]}`, "small"))); r.replaceChildren(...Object.keys(S0).filter(k => !done.includes(k)).map(k => btn(S0[k][0], () => go(k), "btn alt")), btn("Start again", start, "btn")); s.className = "say " + c; s.textContent = t; }; const go = k => { const need = S0[k][1]; if (need && !done.includes(need)) return draw("bad", `This needs “${S0[need][0].replace(/ \(.*/, "")}”, and it is not there yet.` + (k === "a" && done.includes("c") ? " Everybody could read the tasks of the team." : "")); done.push(k); draw("ok", done.length === 5 ? (done.indexOf("a") === 2 ? "A good order: the most valuable story came as early as possible." : "It works. But could “Assign a task”, the most valuable one, have come earlier?") : "Good. What next?"); };
      b.append(r, o, s); start();
    } };

  S.poker = { at: [22, 6], title: "Cards on the table", intro: "The story: “Delete a project.” Choose your card. Then all turn theirs over.",
    run(b) {
      const o = el("div", "cols"), s = say(); const V = [1, 2, 3, 5, 8, 13]; const draw = v => { o.replaceChildren(box("", "You", P(String(v), "small")), box("", "Ben", P("2", "small")), box("", "Ana", P("8", "small")), box("", "Cleo", P("3", "small"))); s.className = "say ok"; s.textContent = "Ben: “A button and one line of SQL. What should be difficult about it?” Ana: “And what happens to the tasks in it? Are they deleted, too? And the ones that wait for them?” Silence. Nobody had written this down. " + (v >= 8 ? "You had a feeling for it, too." : v <= 3 ? "You had only thought of the button, like most people." : "You had suspected something."); };
      b.append(row(...V.map(v => btn(String(v), () => draw(v), "btn alt"))), o, s); s.textContent = "Choose one. Nobody sees it yet.";
    } };

  S.futures = { at: [22, 7], title: "Two teams, the same average", intro: "Both finish 12 points in a sprint, on average. The one nearly always does. The other one, sometimes. Choose how much is left.", tip: "2,000 futures for each picture, calculated in your browser.",
    run(b) {
      const T = { even: [11, 12, 13, 12], wild: [2, 24, 4, 18] }; let t = "even", left = 48; const g = svg(420, 170, "How many futures need how many sprints"), s = say(); const draw = () => { const c = {}; const R = []; for (let i = 0; i < 2000; i++) { let d = 0, n = 0; while (d < left) { d += T[t][Math.floor(Math.random() * 4)]; n++; } c[n] = (c[n] || 0) + 1; R.push(n); } R.sort((a, x) => a - x); g.clear(); const lo = R[0], hi = Math.min(R[1999], lo + 13), w = 400 / (hi - lo + 1), mx = Math.max(...Object.values(c)); for (let n = lo; n <= hi; n++) { const h = 125 * (c[n] || 0) / mx; g.add("rect", { x: 12 + (n - lo) * w, y: 140 - h, width: Math.max(4, Math.min(w - 4, 60)), height: h, class: "stale" }); g.add("text", { x: 12 + (n - lo) * w + Math.min(w - 4, 60) / 2, y: 158, "text-anchor": "middle" }, String(n)); } const a = R[999], z = R[1899]; s.className = "say " + (z - a < 2 ? "ok" : ""); s.textContent = `Probably within ${a}, almost certainly within ${z} sprints.` + (z - a < 2 ? " This team can give a date." : " The average is the same. But this team should be careful with dates, and find out why its sprints differ so much."); };
      b.append(row(pick("The team:", [["even", "about the same each time"], ["wild", "sometimes 2, sometimes 24"]], v => { t = v; draw(); })), range("Points left:", 12, 96, 48, v => { left = v; draw(); }), g, s); draw();
    } };

  S.reallydone = { at: [22, 8], title: "What does “finished” mean here?", intro: "“It is finished!” Check what was really done, and see what is still waiting.", tip: "The days are invented, but ask around.",
    run(b) {
      const W = [["the code runs on my computer", 0, ""], ["each example is a test", 1, "the case with the empty list"], ["somebody else has read it", 1, "a question that leads to a change"], ["the documents fit", 0.5, "a wrong instruction"], ["somebody else has used it", 1, "a page without styles"]]; const on = W.map((_, i) => i === 0), s = say(), out = el("p", "big"); const draw = () => { const m = W.filter((_, i) => !on[i]), d = m.reduce((a, x) => a + x[1], 0); out.textContent = on[0] ? (d ? `Hidden: about ${d} ${d === 1 ? "day" : "days"}` : "Done") : "Not even begun"; s.className = "say " + (!on[0] ? "bad" : d ? "" : "ok"); s.textContent = !on[0] ? "Well." : d ? "It will come back: " + m.map(x => x[2]).join(", ") + "." : "Now everybody means the same. And nobody has to ask again next week."; };
      b.append(...W.map(([t], i) => row(check(" " + t, on[i], v => { on[i] = v; draw(); }))), out, s); draw();
    } };

  S.actions = { at: [22, 9], title: "Will anything change?", intro: "These sentences are on the wall at the end of a retrospective.",
    run: sorter([["y", "Yes, probably"], ["n", "No"]], [
      ["We should all communicate better.", "n", "Who does what tomorrow? Nobody knows.", { y: "How would you check it in two weeks?" }],
      ["Until the 15th, Ana writes one page about how to set up the project. The next new colleague tries it out.", "y", "Somebody, something, a date, and a check.", { n: "Look: a name, a date, and a way to see whether it worked." }],
      ["Ben must make fewer mistakes.", "n", "And next time, Ben will tell you nothing any more.", { y: "What would have caught the mistake, no matter who made it?" }],
      ["For two weeks, we begin nothing new after Wednesday. Then we look at how many stories are open on Friday.", "y", "An experiment with an end and a number.", { n: "It may turn out to be wrong. But then you know it." }],
      ["Use all 14 ideas from the wall.", "n", "Choose one. The best ones will come up again.", { y: "When, and who?" }]]) };

  S.ready = { at: [22, 10], title: "May this story begin?", intro: "Check each story against our list.",
    run: sorter([["y", "It may begin"], ["n", "Not yet"]], [
      ["T1: Try out in two days how a team fits into the database. At the end, we decide.", "y", "A spike needs a question and an end. Both are there.", { n: "It needs nothing else, and is small." }],
      ["T4: Give a task to a member. T3 is not finished yet.", "n", "What it needs is not there.", { y: "Look at what it needs." }],
      ["Notifications, all of them: 13 points.", "n", "Too large. Divide it, for example by occasion.", { y: "At most 8 points." }],
      ["T2: Create a team. Examples: a name that exists already, an invitation to somebody unknown, more than 10 invitations a day.", "y", "Clear, small enough, and somebody has thought about misuse.", { n: "The examples are there, also for what must not happen." }],
      ["Make the overview nicer.", "n", "For whom, and how will we know that it is nicer?", { y: "When would it be done?" }]]) };

  S.twoways = { at: [22, 11], title: "How long until somebody tries it?", intro: "A program takes 36 months. Somewhere, there is a wrong idea in it. Choose how often somebody tries it out.",
    run(b) {
      const s = say(), out = el("p", "big"), g = svg(420, 60, "36 months, and the moments at which somebody tries it out"); const draw = k => { const n = +k; g.clear(); g.add("rect", { x: 10, y: 20, width: 396, height: 18, class: "axis", fill: "none" }); for (let m = n; m <= 36.01; m += n) g.add("rect", { x: 10 + m * 11 - 1.5, y: 12, width: 3, height: 34, class: "stale" }); const weeks = Math.round(n * 4.35); out.textContent = n === 36 ? "Built on the wrong idea: up to 36 months" : `Built on the wrong idea: up to ${n < 1 ? "2 weeks" : plural(n, "month")}`; s.className = "say " + (n < 2 ? "ok" : n < 12 ? "" : "bad"); s.textContent = n < 2 ? "You throw away a little, often, and it does not hurt." : n < 12 ? "Unpleasant. But the project survives it." : n < 36 ? "A year in the wrong direction. Who will dare to say it?" : "On the day of the delivery, everybody finds out at the same time."; };
      b.append(row(pick("Somebody tries it out:", [["36", "once, at the end"], ["12", "once a year"], ["6", "each half year"], ["1", "each month"], ["0.5", "every two weeks"]], draw)), g, out, s); draw("36");
    } };

  /* ---------- chapter 23 ---------- */
  S.readers = { at: [23, 1], title: "One fact, four readers", intro: "The fact: the setting DueSoonDays says how many days ahead a reminder comes. It is 2. Choose who is asking.",
    run(b) {
      const R = { m: ["Maya, who leads a team", "“You will be reminded two days before a task is due. If you would like it to be earlier, tell us.”", "Not a word about a setting. She wants to know what happens, and what she can do."], a: ["The person who runs the server", "“TaskFlow:DueSoonDays = 2. From 0 to 30. Takes effect after a restart.”", "He wants the exact name, the limits, and when it works."], c: ["Cleo, who is new", "“The rule is in DueReminders. Look at its test first, it shows the edge.”", "She wants to know where to look."], y: ["You, in a year", "“Two days, because Maya said: one is too late to react, and with three, people forget it again.”", "The only one who asks why. And the only text that you cannot get from the code."] }, t = el("p", "big"), s = say(); const o = el("div", "cols"); const draw = k => { o.replaceChildren(box("ok", "Your text", P(R[k][1]))); s.className = "say"; s.textContent = R[k][2]; };
      b.append(row(pick("Who is asking?", Object.entries(R).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("m");
    } };

  S.fourkinds = { at: [23, 2], title: "Which kind is this?", intro: "Sort these beginnings of texts.",
    run: sorter([["l", "Lesson"], ["h", "Instructions"], ["r", "Look up"], ["e", "Explanation"]], [
      ["“We are going to build a small app together. Do not worry if you do not understand everything yet.”", "l", "Somebody is being taken by the hand.", { h: "Instructions are for somebody who already knows what he wants.", r: "Nobody looks this up.", e: "Here, somebody does something first." }],
      ["“How to add a new language”", "h", "A certain aim, step by step.", { l: "Whoever reads this does not want to learn, but to get it done.", r: "It is more than a single fact.", e: "It does not say why." }],
      ["“Email:Port. Number, 1 to 65535. If you say nothing: 587.”", "r", "A fact, short and exact.", { l: "You cannot learn anything here.", h: "It does not say what to do.", e: "No reason far and wide." }],
      ["“Why we use SQLite, and when we would change that”", "e", "Something to think about, and not to do.", { l: "Nothing is being tried out here.", h: "Nobody has to do anything afterward.", r: "It is no single fact, but a train of thought." }]]) };

  S.frontdoor = { at: [23, 3], title: "First five minutes?", intro: "What belongs in the README, and what gets a page of its own?",
    run: sorter([["y", "In the README"], ["l", "Own page, and a link"], ["n", "Nowhere"]], [
      ["What the program does, in one sentence", "y", "The very first thing.", { l: "Then nobody knows whether he is in the right place.", n: "Then people have to guess." }],
      ["How to measure the speed of the list", "l", "Useful, but not in the first five minutes.", { y: "This is how it begins. In two years, the README has nine such paragraphs.", n: "Somebody will need it." }],
      ["The command for starting it", "y", "Ready to copy.", { l: "One click more, and many are gone.", n: "And how do I start it?" }],
      ["“We have 234 tests”", "n", "Tomorrow, there are 235. Nobody will change it.", { y: "Who would keep this true?", l: "There, it would be wrong tomorrow, too." }],
      ["How to report a security hole", "l", "A file of its own, SECURITY.md. GitHub shows it at the right place.", { y: "One line with a link is enough.", n: "Then somebody reports it in public." }]]) };

  S.jam = { at: [23, 4], title: "The father with the jar", intro: "Somebody does exactly what is there, and nothing else. Switch on lines until there is a sandwich.",
    run(b) {
      const L = [["Take two slices of bread out of the bag.", "He puts the closed bag on the table."], ["Open the jar.", "He puts the closed jar on the bread."], ["Spread some jam on one slice, with a knife.", "He looks at you and waits."], ["Put the other slice on top.", "He serves half a sandwich."], ["Now you should see: bread, jam, bread.", "He is finished, and asks: “Was that right?”"]], on = L.map((_, i) => i === 2), s = say(); const draw = () => { const i = on.findIndex(x => !x); s.className = "say " + (i < 0 ? "ok" : ""); s.textContent = i < 0 ? "A sandwich! And he knows himself that it is right." : L[i][1]; };
      b.append(...L.map(([t], i) => row(check(" " + t, on[i], v => { on[i] = v; draw(); }))), s); draw();
    } };

  S.deadends = { at: [23, 5], title: "Who calls out?", intro: "You change something. Choose what, and see who notices it.",
    run(b) {
      const C = { m: ["rename a method", "ok", "The compiler, at once. All places that call it are red."], f: ["rename a document", "ok", "tools/links.cs: “README.md:21: there is no docs/settings.md”. Before this chapter: nobody."], h: ["change a heading", "ok", "tools/links.cs, if somebody links to this heading."], s: ["add a setting, without explaining it", "ok", "The test EachSetting_IsOnThePageAboutSettings names it."], r: ["change the reminder from 2 to 3 days", "bad", "No machine. In four documents, it still says 2. Only a person can ask: “Where does it say so?”"], w: ["nothing. A foreign website disappears", "", "Nobody, at least not today. A check once a week would find it."] }, s = say(); const draw = k => { s.className = "say " + C[k][1]; s.textContent = C[k][2]; };
      b.append(row(pick("You …", Object.entries(C).map(([k, x]) => [k, x[0]]), draw)), s); draw("m");
    } };

  S.threeslashes = { at: [23, 6], title: "Does this comment help?", intro: "It stands above a method of the API. Decide.",
    run: sorter([["y", "It helps"], ["n", "It does not"]], [
      ["“Gets the task by id.” above GetTaskById(int id)", "n", "The name says it already.", { y: "What do you know now that you did not know before?" }],
      ["“There is no such task, or it belongs to somebody else. The answer does not say which.”", "y", "You cannot see this from the outside, and it is on purpose.", { n: "Somebody will otherwise search for a mistake in his own program." }],
      ["“With the header Idempotency-Key, you may send it again if no answer came.”", "y", "Exactly what you need when something goes wrong.", { n: "Without this sentence, nobody knows about the header." }],
      ["“Changed by Ben on March 3.”", "n", "Git knows this, and better.", { y: "What does the caller do with it?" }],
      ["“Uses EfTaskRepository and LINQ.”", "n", "The caller does not care how it works inside. And tomorrow, it may be different.", { y: "For whom is this description?" }]]) };

  S.zoomlevels = { at: [23, 7], title: "Which map do you need?", intro: "Choose the level for each question.",
    run: sorter([["1", "The world around"], ["2", "What is running"], ["3", "What is inside"]], [
      ["“Does TaskFlow need anything from outside?” asks the studio owner.", "1", "One box, and what is around it.", { 2: "She does not need to know what nginx is.", 3: "Much too close." }],
      ["“Which processes do I have to back up and watch?” asks the administrator.", "2", "Everything that is running, and where the data is.", { 1: "Too far away: the database is not visible there.", 3: "He is not interested in the projects in the code." }],
      ["“Where does a new rule for tasks go?” asks Cleo.", "3", "The four projects, and who may use whom.", { 1: "From this far away, she sees only one box.", 2: "There, TaskFlow is still one box." }],
      ["“Who gets data about our users?” asks the lawyer.", "1", "All arrows that leave the box.", { 2: "Possible, but it shows more than she needs.", 3: "This is not about the inside." }]]) };

  S.sidebyside = { at: [23, 8], title: "What matters to you?", intro: "The three ways from the table. Move the sliders, and see which one wins.", tip: "A tool for discussing, and not for deciding. If you do not like the result, ask yourself why.",
    run(b) {
      const W = { A: [2, 2, 2, 3], B: [1, 2, 0, 1], C: [3, 0, 3, 3] }, N = { A: "A. A field on the task", B: "B. A list", C: "C. A hidden filter" }, w = [3, 3, 1, 2]; const o = el("div", "cols"), s = say(); const draw = () => { const r = Object.keys(W).map(k => [k, W[k].reduce((a, x, i) => a + x * w[i], 0)]).sort((a, x) => x[1] - a[1]); o.replaceChildren(...r.map(([k, v], i) => box(i ? "" : "ok", N[k], P(`${v} points`, "small")))); s.className = "say"; s.textContent = r[0][1] === r[1][1] ? "A tie. Then the numbers cannot help you any more. What does your stomach say, and why?" : r[0][0] === "C" ? "The hidden filter wins. It is good at not being forgotten. But somebody who reads the code does not see it." : r[0][0] === "A" ? "The field on the task wins. This is what we suggest, too." : "The list wins? Then the other questions are not important to you. Are you sure?"; };
      b.append(...["The rule cannot be forgotten", "A reader sees the rule", "Little work", "We can go back"].map((t, i) => range(t + ":", 0, 5, w[i], v => { w[i] = v; draw(); })), o, s); draw();
    } };

  S.whychain = { at: [23, 9], title: "Why, and why again", intro: "Nobody can open TaskFlow. Ask on, and see what you could change at each point.",
    run(b) {
      const C = [["TaskFlow has ended.", "You could start it again. It ends again."], ["Why? It could not open its database.", "You could repair the database. But it is fine."], ["Why? The folder “dta” does not exist.", "You could create it. Then it starts, with an empty database. Worse than before!"], ["Why? Somebody mistyped a setting.", "You could scold somebody. In a month, somebody else mistypes something."], ["Why did this reach the server? Nothing tried it out before.", "Now you can build something: a first start on the side, before the users get it. It helps against all mistyped settings."], ["And why did nobody notice it? No alarm.", "And this helps against everything that stops, whatever the reason."]]; const o = el("div", "pipe"), s = say(); const draw = v => { o.replaceChildren(...C.slice(0, v + 1).map(([t], i) => el("span", "step" + (i === v ? " hot" : ""), t))); s.className = "say " + (v > 3 ? "ok" : ""); s.textContent = C[v][1]; };
      b.append(range("Ask:", 0, 5, 0, draw, v => plural(v, "time")), o, s); draw(0);
    } };

  S.translator = { at: [23, 10], title: "For the customer", intro: "Which sentence do you send to somebody who does not program?",
    run(b) {
      const Q = [["The search is being rebuilt.", ["We are moving from LIKE queries to a full-text index.", "From Monday on, the search finds results while you are typing. You do not have to do anything."], 1, "What she notices, and whether she has to do something."], ["A certificate has expired.", ["This morning, your browser warned you about our page for 20 minutes. Your data was safe. It has been repaired.", "Our TLS certificate had expired because the cron job had failed."], 0, "What did I see? Was it dangerous? Is it over?"], ["It will take longer.", ["We are at about 80 percent.", "Friday will not work. Probably Wednesday. By Monday, we will know for sure."], 1, "80 percent of what? With the second one, she can plan."]]; let i, done; const t = el("p", "big"), r = el("div"), s = say(); const show = () => { done = false; t.textContent = Q[i][0]; r.replaceChildren(...Q[i][1].map((x, k) => row(btn(x, () => { done = k === Q[i][2]; s.className = "say " + (done ? "ok" : "bad"); s.textContent = (done ? "Yes. " : "Would she know now what it means for her? ") + Q[i][3]; }, "btn alt")))); s.className = "say"; s.textContent = "Choose one."; }; i = 0;
      b.append(t, r, s, row(btn("Next one", () => { i = (i + 1) % Q.length; show(); }, "btn"))); show();
    } };

  S.doccheck = { at: [23, 11], title: "Keep the page complete", intro: "On the left the settings in the code, on the right the page. Add a setting, and see what the test says.",
    run(b) {
      const N = ["SiteName", "DueSoonDays", "MinutesBetweenReminders", "Theme"], code = [1, 1, 1, 0], page = [1, 1, 1, 0], s = say(); const draw = () => { const m = N.filter((_, i) => code[i] && !page[i]), x = N.filter((_, i) => !code[i] && page[i]); s.className = "say " + (m.length ? "bad" : "ok"); s.textContent = m.length ? `Red. Missing on the page: ${m.join(", ")}.` : "Green." + (x.length ? ` But ${x.join(", ")} is explained, and does not exist any more. The test does not look in this direction. Would you add it?` : ""); };
      b.append(...N.map((n, i) => row(check(` ${n} in the code`, code[i], v => { code[i] = v; draw(); }), check(" on the page", page[i], v => { page[i] = v; draw(); }))), s); draw();
    } };

  S.malfunction = { at: [23, 12], title: "What do you do?", intro: "You are standing at a machine, and it stops. Choose what it says.",
    run(b) {
      const M = { a: ["MALFUNCTION 54 / TREATMENT PAUSE / press P to proceed", "bad", "The word “pause” has been harmless for months. The manual does not know 54. You press P, like everybody would."], b: ["Error 54: dose input 2", "bad", "Dose? Input? Too much, too little, or is a cable loose? You still do not know what to do."], c: ["STOP. The measured dose does not fit the planned one. It may have been much too high. Do not continue. Talk to the patient, and call the physicist.", "ok", "You do not need a manual. And there is no button for going on."] }, pre = el("pre"), s = say(); const draw = k => { pre.textContent = M[k][0].split(" / ").join("\n").replace(/\. /g, ".\n"); s.className = "say " + M[k][1]; s.textContent = M[k][2]; };
      b.append(row(pick("The screen:", [["a", "as it was"], ["b", "as on the sheet"], ["c", "as it could be"]], draw)), pre, s); draw("a");
    } };

  /* ---------- chapter 24 ---------- */
  S.suspects = { at: [24, 1], title: "Who was it?", intro: "Each change breaks something with a chance of 3 percent. Choose how many you deliver at once.",
    run(b) {
      const out = el("p", "big"), s = say(), g = svg(420, 74, "The changes in one delivery"); const draw = n => { const p = 1 - Math.pow(0.97, n); g.clear(); for (let i = 0; i < n; i++) g.add("rect", { x: 8 + (i % 27) * 15, y: 8 + Math.floor(i / 27) * 21, width: 11, height: 15, class: "badhead" }); out.textContent = `Something breaks in ${Math.round(p * 100)} of 100 deliveries`; s.className = "say " + (n < 4 ? "ok" : n < 20 ? "" : "bad"); s.textContent = n === 1 ? "And if so, you know who it was. He still has the file open." : `And if so, there are ${n} suspects. ` + (n < 20 ? "You will find it this afternoon." : "Some of them were written weeks ago. And perhaps it takes two of them together."); };
      b.append(range("Changes in one delivery:", 1, 80, 40, draw), g, out, s); draw(40);
    } };

  S.freshkitchen = { at: [24, 2], title: "A fresh kitchen", intro: "Choose which steps are in the recipe, and watch where the job stops.",
    run(b) {
      const N = ["fetch the code", "install .NET", "restore the packages", "build", "test"], M = ["The folder is empty. “There is no project here.”", "“dotnet: command not found”. At your place, it has been installed for two years.", "“The package NSubstitute was not found.”", "With --no-build, the tests find nothing to run.", "Green! But nobody has tested anything. This is the most dangerous gap: it does not hurt."], on = N.map((_, i) => i !== 1), s = say(); const draw = () => { const i = on.findIndex(x => !x); s.className = "say " + (i < 0 ? "ok" : i === 4 ? "" : "bad"); s.textContent = i < 0 ? "Green. And it was the same as for everybody else, because nothing was there before." : M[i]; };
      b.append(...N.map((t, i) => row(check(" " + t, on[i], v => { on[i] = v; draw(); }))), s); draw();
    } };

  S.sortchecks = { at: [24, 3], title: "Put them in order", intro: "Click on the checks in the order in which they should run. How long do you wait for bad news?", tip: "The same numbers as in the program above.",
    run(b) {
      const C = [["browser", 6, 5], ["large tests", 2, 10], ["formatting", 0.2, 15], ["small tests", 0.3, 20], ["build", 0.5, 10]]; let d; const r = row(), o = el("p", ""), s = say(); const start = () => { d = []; draw(); }; const draw = () => { r.replaceChildren(...C.map((c, i) => [c, i]).filter(([, i]) => !d.includes(i)).map(([c, i]) => btn(`${c[0]}: ${c[1]} min`, () => { if (!d.includes(i)) d.push(i); draw(); }, "btn alt")), btn("Start again", start, "btn")); o.textContent = d.map(i => C[i][0]).join(" → "); if (d.length < 5) { s.className = "say"; s.textContent = "Choose the next one."; return; } let t = 0, a = 0, f = 0; for (const i of d) { t += C[i][1]; a += t * C[i][2]; f += C[i][2]; } const w = a / f; s.className = "say " + (w < 1.7 ? "ok" : w < 4 ? "" : "bad"); s.textContent = `On average, you wait ${w.toFixed(1)} minutes until it turns red. ` + (d.indexOf(3) < d.indexOf(4) ? "(But can the small tests run before anything has been built?)" : w < 1.7 ? "It hardly gets better." : "Could a quick one come earlier?"); };
      b.append(r, o, s); start();
    } };

  S.readlog = { at: [24, 4], title: "Where do you click?", intro: "The build is red. Choose the step that you look at.",
    run(b) {
      const L = [["✓ restore", "", "It is green. Nothing to see."], ["✓ format", "", "Green, too."], ["✗ build", "ok", "“InvoiceTests.cs(41): error CS1061: Invoice has no method Total”. Somebody has renamed it. Run dotnet build at home, and repair it."], ["– test", "", "Skipped, because the build was red. There is no text at all."], ["✗ notify the team", "bad", "“No test results found.” Of course not. This is a consequence. Whoever begins here repairs the wrong thing."]], s = say(); s.textContent = "✓ green, ✗ red, – skipped";
      b.append(...L.map(([t, c, x]) => row(btn(t, () => { s.className = "say " + c; s.textContent = x; }, "btn alt"))), s);
    } };

  S.seal = { at: [24, 5], title: "The fingerprint", intro: "This is the package, as it was tried out. Change something, if you like, and then deliver it.", tip: "A much simpler fingerprint than the real one, so that you can look at it.",
    run(b) {
      const fp = t => { let h = 2166136261; for (const c of t) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16).padStart(8, "0"); }; const T0 = "limit = 72"; const i = el("input"); i.value = T0; i.setAttribute("aria-label", "The content of the package"); const o = el("div", "cols"), s = say(); const draw = () => { const a = fp(T0), c = fp(i.value), ok = a === c; o.replaceChildren(box("", "Written down when building", P(a, "small")), box(ok ? "ok" : "bad", "Calculated on the server", P(c, "small"))); s.className = "say " + (ok ? "ok" : "bad"); s.textContent = ok ? "The same. These are the files that were tried out." : "Different. Nothing is delivered. It does not say what has changed. But that something has."; }; i.addEventListener("input", draw);
      b.append(row(i), o, s); draw();
    } };

  S.pinned24 = { at: [24, 6], title: "Nobody has changed anything", intro: "On Monday, the build was green. During the night, something happens outside. What is it like on Tuesday?",
    run(b) {
      let e = "new", p = false; const s = say(); const R = { new: [["bad", "Your build takes the new version by itself. It behaves a little differently, a test is red, and you look for the mistake in your own code."], ["ok", "Green, as yesterday. On Friday, the robot suggests the new one. The test is red in **its** pull request, and there, you know why."]], evil: [["bad", "The name v4 now points to something else. Your build runs it, with your keys."], ["ok", "The number still points to the old commit. Nothing happens."]], hole: [["ok", "Your build takes the repaired version by itself. Lucky this time."], ["", "You still have the old one. This is the price. The build says so (20.8), and the robot suggests the repair. Take it today."]] }; const draw = () => { const [c, t] = R[e][p ? 1 : 0]; s.className = "say " + c; s.textContent = t.replace(/\*/g, ""); };
      b.append(row(pick("Outside:", [["new", "a package gets a new version"], ["evil", "somebody moves the name of an action"], ["hole", "a hole is found and repaired"]], v => { e = v; draw(); })), row(check(" Exact versions are written down", false, v => { p = v; draw(); })), s); draw();
    } };

  S.canary = { at: [24, 7], title: "How many does it hit?", intro: "10,000 users, and the new version has a serious mistake. You notice it after 5 minutes. Choose how you deliver.",
    run(b) {
      const W = { all: ["everybody at once", 10000, 10, "Everybody was affected, and now you have to build and deliver the old one again."], blue: ["two stages", 10000, 0, "Everybody was affected, but the switch is back at once."], can: ["first 1 percent", 100, 0, "100 people were affected. The others never find out that there was anything."], flag: ["a switch, and first only your own team", 5, 0, "You have annoyed only yourselves."] }, out = el("p", "big"), s = say(), g = svg(420, 50, "How many users were affected"); const draw = k => { const [, n, m, t] = W[k]; g.clear(); g.add("rect", { x: 10, y: 14, width: 400, height: 22, class: "axis", fill: "none" }); g.add("rect", { x: 10, y: 14, width: Math.max(2, 400 * n / 10000), height: 22, class: "badhead" }); out.textContent = `${n.toLocaleString("en-US")} people, for ${5 + m} minutes`; s.className = "say " + (n < 1000 ? "ok" : m ? "bad" : ""); s.textContent = t; };
      b.append(row(pick("Deliver to", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), g, out, s); draw("all");
    } };

  S.fourbridge = { at: [24, 8], title: "From Title to Name", intro: "Go forward step by step. At each point, something may go wrong. Can you go back?",
    run(b) {
      const F = { one: [["Title", "the program uses Title"], ["Name", "the migration has renamed it"]], four: [["Title", "the program uses Title"], ["Title, Name", "writes both, reads Title"], ["Title, Name", "writes both, reads Name"], ["Title, Name", "uses only Name"], ["Name", "Title has been removed"]] }, U = { one: [["Title"], ["Name"]], four: [["Title"], ["Title", "Name"], ["Title", "Name"], ["Name"], ["Name"]] }; let w = "one", i = 0; const o = el("div", "cols"), s = say(), r = row(); const draw = m => { const [c, p] = F[w][i]; o.replaceChildren(box("", "Columns", P(c, "small")), box("", "The program", P(p, "small"))); r.replaceChildren(...(i < F[w].length - 1 ? [btn("Deliver the next one", () => { i++; draw(); }, "btn")] : []), ...(i > 0 ? [btn("Something is wrong: back!", back, "btn alt")] : [])); s.className = "say " + (m ? m[0] : ""); s.textContent = m ? m[1] : i === 0 ? "This is running at the moment." : i === F[w].length - 1 ? "You have arrived. And now imagine that somebody reports an error." : "It is running."; }; const back = () => { const cols = F[w][i][0].split(", "), miss = U[w][i - 1].filter(x => !cols.includes(x)); if (miss.length) return draw(["bad", `The version before is running again, and looks for ${miss[0]}. “no such column”. Now nothing works any more.`]); i--; draw(["ok", "The version before is running again. It finds all columns that it needs."]); F[w] = F[w]; };
      b.append(row(pick("How?", [["one", "in one step"], ["four", "in four steps"]], v => { w = v; i = 0; draw(); })), o, r, s); draw();
    } };

  S.deliver = { at: [24, 9], title: "Deliver it", intro: "Version 1.1.0 is running. Choose what is wrong with 1.2.0, and deliver it.",
    run(b) {
      const W = { no: ["nothing", ["copy the files", "stop 1.1.0", "start 1.2.0", "healthy after 1 second", "five questions: all ok"], "ok", "1.2.0 is running. The build is green."], set: ["a wrong setting", ["copy the files", "stop 1.1.0", "start 1.2.0", "the process has ended", "start 1.1.0, with its own settings", "healthy"], "", "1.1.0 is running again. The build is red, so that somebody looks at it."], css: ["the styles are missing", ["copy the files", "stop 1.1.0", "start 1.2.0", "healthy after 1 second", "five questions: the styles are NOT there"], "bad", "Here, the script stops and reports it, but 1.2.0 is running: the questions come after deploy.sh. Would you go back in this case, too? Think about where you would build it in."] }, o = el("div", "pipe"), s = say(); const draw = k => { o.replaceChildren(...W[k][1].map((t, i) => el("span", "step" + (i === W[k][1].length - 1 ? " hot" : ""), t))); s.className = "say " + W[k][2]; s.textContent = W[k][3]; };
      b.append(row(pick("Wrong with it:", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("no");
    } };

  S.oven = { at: [24, 10], title: "Who would have noticed it?", intro: "While building, a file is exchanged for a moment. Which of these would have found it?",
    run: sorter([["y", "Would have"], ["n", "Would not"]], [
      ["A review of each change to the code", "n", "The code was clean. Nothing was changed there.", { y: "What does the reviewer get to see?" }],
      ["The signature of the manufacturer", "n", "It was genuine. It was put on afterward.", { y: "It says who sent it, and not what is in it." }],
      ["Building the same code again in another place, and comparing the results", "y", "The two would not have been the same. This is how you find out.", { n: "In the other place, nobody would have exchanged anything." }],
      ["More tests for the functions of the program", "n", "Everything worked. The back door kept quiet.", { y: "A back door does not make any test red." }],
      ["A fresh computer for each build", "y", "It would not have found it, but the helper would have been gone each time.", { n: "Where would it have been waiting?" }]]) };

  /* ---------- chapter 25 ---------- */
  S.truck = { at: [25, 1], title: "What does the host have to bring?", intro: "Choose how you deliver your program, and see what has to be right at the other end.",
    run(b) {
      const W = { f: ["as files", ["the right version of .NET", "the right libraries of the system", "a user and folders with the right rights", "the settings"], "about 40 MB", "Small. But each item on this list is a sentence that begins with “At my place, it works …”."], v: ["as a virtual machine", ["something that runs virtual machines", "the settings"], "several GB", "Hardly anything can be different. But you deliver a whole operating system, and somebody has to keep it up to date."], c: ["as a container", ["something that runs containers", "the settings"], "about 400 MB", "Almost as independent as the house, and almost as light as the files."] }, o = el("div", "pipe"), out = el("p", "big"), s = say(); const draw = k => { out.textContent = W[k][2]; o.replaceChildren(...W[k][1].map(t => el("span", "step", t))); s.className = "say " + (k === "c" ? "ok" : ""); s.textContent = W[k][3]; };
      b.append(row(pick("Deliver it", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), out, o, s); draw("f");
    } };

  S.cookies = { at: [25, 2], title: "One image, many containers", intro: "Start containers, change something in one, throw it away. What happens to the image?",
    run(b) {
      let L, n; const o = el("div", "cols"), r = row(), s = say(); const start = () => { L = []; n = 0; draw("", "The image is there. Nothing is running yet."); }; const draw = (c, t) => { o.replaceChildren(box("", "Image: star", P("★", "small")), ...L.map(x => box("ok", "Container " + x.id, P(x.v, "small")))); r.replaceChildren(...(L.length < 4 ? [btn("docker run", () => { n++; L.push({ id: n, v: "★" }); draw("ok", `Container ${n} looks exactly like the image.`); }, "btn")] : []), ...(L.length ? [btn("Change the last one", () => { L[L.length - 1].v = "★ with icing"; draw("", "Only this one has changed. The image and the others do not know about it."); }, "btn alt"), btn("docker rm the last one", () => { const x = L.pop(); draw(x.v === "★" ? "" : "bad", x.v === "★" ? "Gone. The image is still there." : "Gone, together with the icing. If you want it in each one, it has to go into the recipe."); }, "btn alt")] : [])); s.className = "say " + c; s.textContent = t; };
      b.append(o, r, s); start();
    } };

  S.suitcase = { at: [25, 3], title: "What goes into the box?", intro: "TaskFlow is being delivered. What belongs into the image?",
    run: sorter([["y", "Into the image"], ["n", "Leave it out"]], [
      ["TaskFlow.dll, and the packages that it uses", "y", "Without them, nothing runs.", { n: "What should be started then?" }],
      ["The compiler", "n", "It stays in the first stage.", { y: "Nobody builds anything on the server." }],
      ["The styles and pictures of the pages", "y", "You remember (18.10).", { n: "Then it is healthy, and looks terrible." }],
      ["The folder .git", "n", "The whole history, with everything that was ever in it.", { y: "What should the server do with it?" }],
      ["The password for the mail server", "n", "It comes from outside, when it starts.", { y: "Whoever has the image then has the password, too." }],
      ["The tests", "n", "They ran before the image was built.", { y: "The users do not start any." }]]) };

  S.cakelayers = { at: [25, 4], title: "Which layers are made anew?", intro: "Choose the recipe, and what you have changed.",
    run(b) {
      const R = { bad: [["copy everything", "cp", 1], ["fetch the packages", "", 20], ["build", "", 12]], good: [["copy the project files", "p", 1], ["fetch the packages", "", 20], ["copy the code", "c", 1], ["build", "", 12]] }; let r = "bad", c = "c"; const o = el("div", "pipe"), out = el("p", "big"), s = say(); const draw = () => { let dirty = false, t = 0; o.replaceChildren(...R[r].map(([n, k, sec]) => { if (k.includes(c)) dirty = true; if (dirty) t += sec; return el("span", "step" + (dirty ? " hot" : ""), dirty ? `${n}: again, ${sec} s` : `${n}: CACHED`); })); out.textContent = `${t} seconds`; s.className = "say " + (t < 20 ? "ok" : c === "p" ? "" : "bad"); s.textContent = t < 20 ? "The packages are still the same, and Docker knows it." : c === "p" ? "Here, everything has to be done again, and rightly so. But it does not happen often." : "For one changed letter, all packages are fetched again. Twenty times a day."; };
      b.append(row(pick("The recipe:", [["bad", "first copy everything"], ["good", "first only the project files"]], v => { r = v; draw(); })), row(pick("Changed:", [["c", "one line of code"], ["p", "the version of a package"]], v => { c = v; draw(); })), o, out, s); draw();
    } };

  S.whowins = { at: [25, 5], title: "Who wins?", intro: "The name of the site can be set in several places. Switch them on and off.",
    run(b) {
      const L = [["in the code", "My tasks"], ["in appsettings.json", "Our own list"], ["with ENV in the recipe", "TaskFlow in a box"], ["with -e when starting", "TaskFlow (trial)"]], on = [1, 1, 0, 0]; let typo = false; const out = el("p", "big"), s = say(); const draw = () => { let i = 3; while (i > 0 && (!on[i] || (i === 3 && typo))) i--; out.textContent = L[i][1]; s.className = "say " + (on[3] && typo ? "bad" : ""); s.textContent = on[3] && typo ? "TaskFlow_SiteName: nobody reads this variable, and nobody complains. You can look at it for a long time." : `This is what was set ${L[i][0]}. ` + (i === 3 ? "The last one has the last word." : "Nobody after it has said anything else."); };
      b.append(...L.map(([t, v], i) => row(check(` ${t}: “${v}”`, on[i], x => { on[i] = x; draw(); }))).slice(1), row(check(" with only one underscore in -e", false, v => { typo = v; draw(); })), out, s); draw();
    } };

  S.names25 = { at: [25, 6], title: "Can you reach it?", intro: "Two containers in one network: proxy with an open port 8080, and app without one. Who calls whom, and under which address?",
    run(b) {
      let f = "me", a = "l80"; const R = { me: { l80: ["ok", "Your computer has opened this port, and hands it on to the proxy."], app: ["bad", "Your computer does not know this name. Only the containers have this telephone book."], self: ["bad", "Nothing is open there. The app has no door to the outside, and this is on purpose."] }, proxy: { l80: ["bad", "In the proxy itself, nobody is listening on 8080. “Here” is the proxy now."], app: ["ok", "In the same network, the name is enough. No open port is needed."], self: ["bad", "Here, nobody is listening on 5000, either."] }, app: { l80: ["ok", "This works, but watch out: the app is calling itself."], app: ["ok", "It reaches itself, under its own name."], self: ["bad", "TaskFlow listens on 8080 in the container, and not on 5000."] } }; const s = say(); const draw = () => { const [c, t] = R[f][a]; s.className = "say " + c; s.textContent = t; };
      b.append(row(pick("From:", [["me", "my computer"], ["proxy", "the container proxy"], ["app", "the container app"]], v => { f = v; draw(); })), row(pick("To:", [["l80", "localhost:8080"], ["app", "app:8080"], ["self", "localhost:5000"]], v => { a = v; draw(); })), s); draw();
    } };

  S.room25 = { at: [25, 7], title: "The new version comes", intro: "Ana has entered three tasks. Now the container is replaced by a new one. Choose where the data is.",
    run(b) {
      let d = false, k = false; const o = el("div", "cols"), s = say(); const draw = () => { o.replaceChildren(box(d ? "ok" : "bad", "The tasks", P(d ? "3 tasks" : "none", "small")), box(k ? "ok" : "bad", "Ana’s sign-in", P(k && d ? "still valid" : "gone", "small"))); s.className = "say " + (d && k ? "ok" : d ? "" : "bad"); s.textContent = d && k ? "Ana does not notice anything at all." : d ? "All tasks are there. But Ana has to sign in again, after each delivery." : k ? "The cookie would still be valid. But there is no Ana any more." : "An empty TaskFlow, as on the first day. And the old container has been thrown away."; };
      b.append(row(check(" The database is in the volume", false, v => { d = v; draw(); })), row(check(" The keys for the sign-in are in the volume", false, v => { k = v; draw(); })), o, s); draw();
    } };

  S.orchestra = { at: [25, 8], title: "Who begins?", intro: "The app needs 4 seconds until it is ready. Choose what the proxy waits for.",
    run(b) {
      const W = { no: ["nothing", 0, "bad", "The proxy starts first. It does not know the name “app” yet, and ends."], st: ["the app has been started", 1, "", "The proxy is running, and for three seconds, all visitors get an error. “Started” is not “ready”."], he: ["the app is healthy", 5, "ok", "The door is opened when there is somebody behind it."] }, g = svg(420, 92, "When the app and the proxy are ready"), s = say(); const draw = k => { g.clear(); const u = 55, x0 = 60, p = W[k][1]; g.add("text", { x: 4, y: 29 }, "app"); g.add("rect", { x: x0, y: 14, width: 4 * u, height: 22, class: "axis", fill: "none" }); g.add("text", { x: x0 + 8, y: 30 }, "starting"); g.add("rect", { x: x0 + 4 * u, y: 14, width: 2 * u, height: 22, class: "stale" }); g.add("text", { x: 4, y: 69 }, "proxy"); g.add("rect", { x: x0 + p * u, y: 54, width: k === "no" ? u / 2 : (6 - p) * u, height: 22, class: k === "no" ? "badhead" : "stale" }); s.className = "say " + W[k][2]; s.textContent = W[k][3]; };
      b.append(row(pick("The proxy waits for this:", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), g, s); draw("no");
    } };

  S.lockedout = { at: [25, 9], title: "Who is asking?", intro: "Three people are behind a proxy. Ben mistypes his password again and again. After 5 tries, TaskFlow blocks the address.",
    run(b) {
      let t = "no", n; const N = ["Ana", "Ben", "an attacker"], o = el("div", "cols"), r = row(), s = say(); const start = () => { n = { Ana: 0, Ben: 0, "an attacker": 0 }; draw("Click."); }; const key = w => t === "no" ? "the proxy" : t === "own" ? w : w === "an attacker" ? w + n[w] : w; const cnt = w => t === "no" ? N.reduce((a, x) => a + n[x], 0) : t === "all" && w === "an attacker" ? 0 : n[w]; const draw = m => { o.replaceChildren(...N.map(w => box(cnt(w) >= 5 ? "bad" : "ok", w, P(cnt(w) >= 5 ? "blocked" : "may try", "small")))); r.replaceChildren(...N.slice(1).map(w => btn(`${w}: 5 wrong tries`, () => { n[w] += 5; draw(); }, "btn alt")), btn("Start again", start, "btn")); const ana = cnt("Ana") >= 5, any = n.Ben + n["an attacker"]; s.className = "say " + (ana ? "bad" : t === "all" && n["an attacker"] ? "bad" : any ? "ok" : ""); s.textContent = m || (ana ? "Ana has done nothing, and cannot get in." : t === "all" && n["an attacker"] ? "He writes a new invented address into each request. TaskFlow never sees five from the same one." : "Each one only blocks himself."); };
      b.append(row(pick("TaskFlow believes the header", [["no", "from nobody"], ["all", "from everybody"], ["own", "only from our proxy"]], v => { t = v; start(); })), r, o, s); start();
    } };

  S.peel = { at: [25, 10], title: "Lift the sheet", intro: "Three layers. You see what the container shows. Now look at the single layers.",
    run(b) {
      const L = [["FROM …", "bin, etc, usr …", "The system. Nothing special."], ["COPY the whole folder", "app/Dockerfile\napp/.env    PASSWORD=sunshine11", "There it is. It took one click."], ["RUN rm /app/.env", "app/.env    (hidden)", "This layer only contains a note: do not show this file."]], pre = el("pre"), s = say(); const show = i => { if (i < 0) { pre.textContent = "ls /app\nDockerfile"; s.className = "say"; s.textContent = "The container shows no .env. It looks as if everything were fine."; } else { pre.textContent = L[i][1]; s.className = "say " + (i === 1 ? "bad" : ""); s.textContent = L[i][2]; } };
      b.append(row(btn("The running container", () => show(-1), "btn")), ...L.map(([t], i) => row(btn(`Layer ${i + 1}: ${t}`, () => show(i), "btn alt"))), pre, s); show(-1);
    } };

  /* ---------- chapter 26 ---------- */
  S.carfast = { at: [26, 1], title: "Can you check it?", intro: "Is this a requirement for speed that two people can measure, without arguing?",
    run: sorter([["y", "Can be checked"], ["n", "Cannot be checked"]], [
      ["The search must be pleasantly fast.", "n", "Pleasant for whom?", { y: "Try to write a test for “pleasant”." }],
      ["Each page within one second.", "n", "Each answer? With how much data, how many users, on which computer?", { y: "It has a number. But what are the conditions?" }],
      ["With 10,000 tasks and 20 users at once, 95 of 100 searches within 300 ms, on the trial server.", "y", "All five questions are answered.", { n: "Look again: action, data, load, how many, and where." }],
      ["The list must not get slower than today.", "n", "How fast is it today? Somebody has to measure and write it down first.", { y: "And what is “today” in a year?" }],
      ["The nightly report for 1 million rows is finished in 30 minutes, on the real server.", "y", "Not each requirement is about milliseconds.", { n: "An action, data, a time, a computer. The load is one." }]]) };

  S.sorted = { at: [26, 2], title: "Who waits how long?", intro: "20 answers, sorted from quick to slow. Choose how many of them are slow, and which number you look at.", tip: "A quick one takes 10 milliseconds, and a slow one 900.",
    run(b) {
      let n = 1, p = "avg"; const g = svg(420, 130, "Twenty answer times"), out = el("p", "big"), s = say(); const draw = () => { const T = Array.from({ length: 20 }, (_, i) => i < 20 - n ? 10 : 900), avg = T.reduce((a, x) => a + x) / 20; const v = p === "avg" ? avg : T[Math.ceil(20 * p / 100) - 1]; g.clear(); T.forEach((t, i) => g.add("rect", { x: 8 + i * 20.4, y: 118 - Math.max(5, t / 9), width: 15, height: Math.max(5, t / 9), class: t > 100 ? "badhead" : "stale" })); out.textContent = `${p === "avg" ? "Average" : "p" + p}: ${Math.round(v)} ms`; s.className = "say"; s.textContent = p === "avg" ? "Look for a bar that is this high. There is none." : v === 10 ? (n ? `This number says: all is well. ${plural(n, "person")} would disagree.`.replace("persons", "people") : "And it really is.") : "This number has noticed them."; };
      b.append(range("Slow answers:", 0, 8, 1, v => { n = v; draw(); }), row(pick("Look at", [["avg", "the average"], ["50", "p50"], ["90", "p90"], ["95", "p95"], ["100", "p100, the slowest"]], v => { p = v; draw(); })), g, out, s); draw();
    } };

  S.snackbar = { at: [26, 3], title: "Where do you put the new helper?", intro: "Orders take half a minute, the grill four minutes, and paying one. Distribute your people.",
    run(b) {
      const N = ["Order", "Grill", "Pay"], M = [0.5, 4, 1], H = [1, 2, 1], out = el("p", "big"), s = say(), o = el("div", "cols"); const draw = () => { const C = H.map((h, i) => h * 60 / M[i]), m = Math.min(...C), k = C.indexOf(m); o.replaceChildren(...N.map((t, i) => box(i === k ? "bad" : "ok", t, P(`at most ${C[i]} an hour`, "small")))); out.textContent = `${m} burgers an hour`; s.className = "say"; s.textContent = `The narrowest place is: ${N[k]}. ` + (k === 1 ? "More people at the other two change nothing." : "Another helper at the grill would now stand around."); };
      b.append(...N.map((t, i) => range(`${t}, people:`, 1, 10, H[i], v => { H[i] = v; draw(); })), o, out, s); draw();
    } };

  S.fairrace = { at: [26, 4], title: "Is this race fair?", intro: "Somebody compares before and after. Would you believe the result?",
    run: sorter([["y", "Fair"], ["n", "Not fair"]], [
      ["Before: on my laptop. After: on the new server.", "n", "You have measured the computer, and not the change.", { y: "What is different, apart from the code?" }],
      ["The same computer, the same 2,000 tasks, 3 seconds to warm up, twice 10 seconds.", "y", "Only the code is different.", { n: "What would be different?" }],
      ["After the change, 20 percent of the answers are errors. But it is twice as fast!", "n", "Errors are quickly made.", { y: "What did the 20 percent get?" }],
      ["Before: with 2,000 tasks. Then deleted by mistake, after: with 4.", "n", "With 4 tasks, everything is fast.", { y: "How much data was there each time?" }],
      ["Also measured: a page that was not changed. Its times are the same.", "y", "A very good sign.", { n: "This is exactly how you find out whether something else has changed." }]]) };

  S.toothbrush = { at: [26, 5], title: "How much does it bring?", intro: "A page takes 70 milliseconds. One piece of it is made faster. Choose how large the piece is, and how much faster it gets.",
    run(b) {
      let part = 1, f = 100; const g = svg(420, 74, "The page before and after"), out = el("p", "big"), s = say(); const draw = () => { const a = 70 - part + part / f, k = 400 / 70; g.clear(); [[8, part], [42, part / f]].forEach(([y, p]) => { g.add("rect", { x: 10, y, width: (70 - part) * k, height: 22, class: "stale" }); g.add("rect", { x: 10 + (70 - part) * k, y, width: Math.max(1, p * k), height: 22, class: "badhead" }); }); out.textContent = `From 70 to ${a < 69.95 ? a.toFixed(1) : 70} ms`; const w = 70 / a; s.className = "say " + (w > 1.5 ? "ok" : ""); s.textContent = w > 1.5 ? `The page is ${w.toFixed(1)} times as fast. Here it was worth it.` : `The piece is ${f} times as fast, and the page ${w.toFixed(2)} times. Did anybody notice it?`; };
      b.append(range("The piece takes:", 1, 65, 1, v => { part = v; draw(); }, v => `${v} ms`), range("It gets faster by a factor of:", 2, 100, 100, v => { f = v; draw(); }), g, out, s); draw();
    } };

  S.shopping = { at: [26, 6], title: "How far is the supermarket?", intro: "A page with rows, and something has to be looked up for each one. Choose how many rows, and where the database is.",
    run(b) {
      let n = 50, d = "0.02"; const W = [["0.02", "in the same program"], ["1", "on the server next door"], ["30", "in another data center"]], o = el("div", "cols"), s = say(); const fmt = t => t >= 1000 ? `${(t / 1000).toFixed(1)} seconds` : `${t < 10 ? t.toFixed(1) : Math.round(t)} ms`; const draw = () => { const a = (n + 1) * d, c = 2 * d; o.replaceChildren(box(a > 200 ? "bad" : a > 50 ? "" : "ok", "One question for each row", P(`${n + 1} journeys: ${fmt(a)}`, "small")), box("ok", "One question for all", P(`2 journeys: ${fmt(c)}`, "small"))); s.className = "say " + (a > 200 ? "bad" : a > 50 ? "" : "ok"); s.textContent = a < 10 ? "You feel nothing. This is why nobody finds it." : a < 200 ? "You feel that it is “somehow slow”." : "And nobody has changed a line of code. Only the database has moved."; };
      b.append(range("Rows:", 5, 500, 50, v => { n = v; draw(); }), row(pick("The database is", W, v => { d = v; draw(); })), o, s); draw();
    } };

  S.wheretime = { at: [26, 7], title: "What do the numbers say?", intro: "You look at a slow program for ten seconds. Choose what you see, and where you would look on.",
    run(b) {
      const C = { a: ["processor 95 percent, many new objects", "It works. Look for too much: rows that nobody sees, columns that nobody needs."], b: ["processor 5 percent, 400 questions a second to the database", "It waits for the database, again and again. Look for a loop with questions."], c: ["processor 3 percent, hardly any questions, everybody waits", "It waits for something else: a foreign server, a lock, a pause in the code. Look at what the threads are doing."], d: ["all quiet, but the memory grows by 10 MB each hour", "Something is collected and never thrown away: a list, or a cache without a limit. It will end tomorrow night."], e: ["processor 10 percent, and the answers are quick", "The server is not slow. Look at the way to the user: large pictures, a bad network, too much JavaScript."] }, s = say(); const draw = k => { s.className = "say"; s.textContent = C[k][1]; };
      b.append(row(pick("You see:", Object.entries(C).map(([k, x]) => [k, x[0]]), draw)), s); draw("a");
    } };

  S.onebyone = { at: [26, 8], title: "Which one was it?", intro: "Four changes. Each one helps, does nothing, or even hurts. Find out which ones you should keep.",
    run(b) {
      const N = ["pages of 50", "a cleverer loop", "a new library", "the database counts"], E = [40, 0, -6, 18], on = [false, false, false, false], out = el("p", "big"), s = say(); let last = 100, before = [...on]; const draw = () => { const t = 100 - E.reduce((a, x, i) => a + (on[i] ? x : 0), 0), ch = on.filter((x, i) => x !== before[i]).length; out.textContent = `The page takes ${t} ms`; s.className = "say"; s.textContent = on.every(x => x) ? "All four together: much better than at the beginning! But one of them does nothing, and another one even hurts. Switch them off one by one." : on[0] && on[3] && !on[1] && !on[2] ? "These two are worth it. The others can go." : t > last ? "Slower than a moment ago." : t < last ? "Faster than a moment ago." : ch ? "No difference. Do you really want to keep this?" : "Switch something on."; s.classList.toggle("ok", on[0] && on[3] && !on[1] && !on[2]); last = t; before = [...on]; };
      b.append(...N.map((n, i) => row(check(" " + n, false, v => { on[i] = v; draw(); }))), row(btn("All at once", () => { b.querySelectorAll("input[type=checkbox]").forEach((c, i) => { c.checked = true; on[i] = true; }); draw(); }, "btn alt")), out, s); draw();
    } };

  S.lesswork = { at: [26, 9], title: "How much does the list fetch?", intro: "Maya’s tasks have three steps each. Choose how many tasks she has, and which version is running.",
    run(b) {
      let n = 2000, v = "old"; const o = el("div", "cols"), s = say(); const draw = () => { const old = v === "old", rows = old ? n * 3 : n + Math.min(50, n), html = old ? n : Math.min(50, n), kb = Math.round(10 + html * 0.97); o.replaceChildren(box("", "Rows from the database", P(rows.toLocaleString("en-US"), "small")), box("", "Rows on the page", P(html.toLocaleString("en-US"), "small")), box("", "Sent", P(kb > 1000 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`, "small"))); s.className = "say " + (old && n > 500 ? "bad" : n > 20000 ? "" : "ok"); s.textContent = old ? (n > 500 ? "Nobody will look at all of them. And still, each one is fetched, built and sent." : "With so few, both versions are quick.") : n > 20000 ? "The page stays small. But searching and sorting still fetch all tasks. This is the part that we have written down as “not done”." : "The page stays small, no matter how many tasks there are."; };
      b.append(range("Tasks:", 100, 50000, 2000, x => { n = x; draw(); }, x => x.toLocaleString("en-US")), row(pick("The version:", [["old", "before"], ["new", "after"]], x => { v = x; draw(); })), o, s); draw();
    } };

  S.opening = { at: [26, 10], title: "The evening before", intro: "60,000 visitors at once are expected tomorrow. Your test manages 1,100. What do you do?",
    run(b) {
      const C = { open: ["Open. It will be all right", "bad", "250,000 come. Nobody gets through, and the whole country is talking about it."], more: ["Open, and rent more servers overnight", "bad", "You do not know yet where the narrowest place is. If all servers wait for the same database, 100 of them help as little as 10."], few: ["Open for 1,000 people, and show the others a friendly sign", "ok", "Unpleasant news, and headlines. But 1,000 people get through, and you learn each hour what does not work."], late: ["Move the date by four weeks", "", "Honest, and expensive. And only useful if somebody measures each week during these four weeks."] }, s = say(); s.textContent = "There is no good answer any more. There would have been one three months ago.";
      b.append(...Object.values(C).map(([t, c, x]) => row(btn(t, () => { s.className = "say " + c; s.textContent = x; }, "btn alt"))), s);
    } };

  /* ---------- chapter 27 ---------- */
  S.trucks = { at: [27, 1], title: "Which one helps?", intro: "Something is growing. Would a larger computer help, or a second copy, or neither?",
    run: sorter([["u", "Larger"], ["o", "Second copy"], ["n", "Neither"]], [
      ["A small company, one server. The processor is at 90 percent at noon. Nobody has time to rebuild anything.", "u", "An hour of work, and you have peace for a year.", { o: "Possible. But is the program made for it?", n: "The processor is at its limit, so more of it helps." }],
      ["The page must go on running while a computer is being repaired.", "o", "A single one, however large, is gone then.", { u: "And when the large one is being repaired?", n: "This is exactly what several copies are for." }],
      ["A page asks the database 500 times, one after the other, and takes 5 seconds, also at night.", "n", "It is slow for a single person. Repair the page (26.6).", { u: "It waits, it does not calculate.", o: "Then there are two that need 5 seconds." }],
      ["The largest computer that you can rent is already at 80 percent.", "o", "Here, the one direction ends.", { u: "There is no larger one.", n: "Measure first whether it can do less. But then, this is the way." }]]) };

  S.whichdesk = { at: [27, 2], title: "Who answers this time?", intro: "Ana puts things into her shopping cart. Two copies answer in turn. Choose where the cart is kept.",
    run(b) {
      let w = "own", n, C; const o = el("div", "cols"), s = say(), N = ["bread", "milk", "eggs", "jam"]; const start = () => { n = 0; C = [[], []]; draw("Click on “Add something”."); }; const draw = m => { o.replaceChildren(...(w === "own" ? [0, 1].map(i => box(n && (n - 1) % 2 === i ? "ok" : "", `Copy ${i + 1}`, P(C[i].join(", ") || "empty", "small"))) : [box("ok", "Common store", P(C[0].join(", ") || "empty", "small"))])); s.className = "say " + (n < 2 ? "" : w === "own" ? "bad" : "ok"); s.textContent = m || (w === "own" ? `Copy ${(n - 1) % 2 + 1} has answered. Ana sees: ${C[(n - 1) % 2].join(", ")}.` + (n > 1 ? " Where is the rest?" : "") : `Copy ${(n - 1) % 2 + 1} has answered. Ana sees: ${C[0].join(", ")}. All there.`); };
      b.append(row(pick("The cart is", [["own", "in the memory of each copy"], ["com", "in a common store"]], v => { w = v; start(); })), row(btn("Add something", () => { if (n < 4) { C[w === "own" ? n % 2 : 0].push(N[n]); n++; } draw(n >= 4 ? "" : ""); }, "btn"), btn("Start again", () => start(), "btn alt")), o, s); start();
    } };

  S.fridge = { at: [27, 3], title: "Is the note worth it?", intro: "Choose how often something is asked, and how often it changes. The note is valid for 30 seconds.",
    run(b) {
      let a = 60, c = 1; const out = el("p", "big"), s = say(); const draw = () => { const q = 2 + Math.min(c, a), hit = Math.max(0, Math.round((1 - q / a) * 100)); out.textContent = `About ${hit} of 100 questions are answered by the note`; s.className = "say " + (hit >= 80 ? "ok" : hit >= 30 ? "" : "bad"); s.textContent = hit >= 80 ? "A good place for a cache." : hit >= 30 ? "It helps a little. Is it worth the additional code, and the risk of old answers?" : "Almost each time, the note is out of date or nobody needs it. This is only work."; };
      b.append(range("Asked in a minute:", 2, 200, 60, v => { a = v; draw(); }), range("Changed in a minute:", 0, 60, 1, v => { c = v; draw(); }), out, s, P("A rough calculation: a new note is needed each half minute, and after each change.", "small")); draw();
    } };

  S.forget = { at: [27, 4], title: "How long is it wrong?", intro: "The price changes from 10 to 12. Choose who changes it, and how the cache forgets.",
    run(b) {
      let w = "our", r = true, t = 30; const out = el("p", "big"), s = say(); const draw = () => { const now = w === "our" && r, e = now ? 0 : t; out.textContent = e === 0 ? "Right at once" : e > 300 ? "Wrong until somebody restarts the program" : `Wrong for up to ${e} seconds`; s.className = "say " + (e === 0 ? "ok" : e > 300 ? "bad" : ""); s.textContent = now ? "The code that changes the price throws the note away, too." : w === "our" ? "Nobody has told the cache. It waits until the time is up." : r ? "The change went around our code: with SQL, or from another copy. So the throwing away does not help. " + (e > 300 ? "And there is no second net." : "Good that there is a second net.") : e > 300 ? "No net at all." : "Only the time helps here."; };
      b.append(row(pick("Changed by", [["our", "our own code"], ["sql", "somebody directly in the database"]], v => { w = v; draw(); })), row(check(" Our code throws the note away", true, v => { r = v; draw(); })), row(pick("The note runs out after", [["30", "30 seconds"], ["300", "5 minutes"], ["999999", "never"]], v => { t = +v; draw(); })), out, s); draw();
    } };

  S.wherenote = { at: [27, 5], title: "Where does this one belong?", intro: "Five copies of a program are running. Choose the best place for each thing.",
    run: sorter([["m", "Memory of the program"], ["r", "Common store"], ["b", "Browser"], ["n", "Nowhere"]], [
      ["The logo of the page", "b", "Kept there, it does not even reach your server any more.", { m: "Then it is still sent each time.", r: "One journey more, and then it is still sent.", n: "It is the same for months." }],
      ["How often somebody has typed a wrong password", "r", "All five must count together (27.10).", { m: "Then the attacker has five times as many tries.", b: "The attacker would be happy to count for himself.", n: "Somebody has to count." }],
      ["The names of 200 countries", "m", "Small, never changes, and each copy may have its own.", { r: "Possible, but why travel for it?", b: "For a form, perhaps. But the program needs them, too.", n: "They are asked for all the time." }],
      ["The balance of an account", "n", "It must be right. Always ask.", { m: "And if the other copy has just paid something out?", r: "Even a second would be too old.", b: "Certainly not." }]]) };

  S.stampede = { at: [27, 6], title: "The note runs out", intro: "Choose how many visitors come in a second, and how long the database needs for an answer.",
    run(b) {
      let v = 100, d = 0.5, one = false; const out = el("p", "big"), s = say(); const draw = () => { const q = one ? 1 : Math.max(1, Math.round(v * d)); out.textContent = `${plural(q, "question")} at the same time`; s.className = "say " + (q < 5 ? "ok" : q < 50 ? "" : "bad"); s.textContent = one ? "One is on the way, and the others wait for the same answer." : q < 5 ? "You hardly notice it." : q < 50 ? "The database gets slower. So even more people come before the first answer is there." : "The database, which had nothing to do a moment ago, is overloaded. And all these questions are the same one."; };
      b.append(range("Visitors in a second:", 1, 1000, 100, x => { v = x; draw(); }), range("The answer takes:", 1, 30, 5, x => { d = x / 10; draw(); }, x => `${(x / 10).toFixed(1)} s`), row(check(" One asks, the others wait", false, x => { one = x; draw(); })), out, s); draw();
    } };

  S.readers27 = { at: [27, 7], title: "Do copies for reading help?", intro: "One database manages 1,000 operations a second. Each change has to be done by the original and by each copy.",
    run(b) {
      let w = 10, n = 1; const out = el("p", "big"), s = say(); const draw = () => { const t = Math.round(1000 * n / ((100 - w) / 100 + n * w / 100)); out.textContent = `About ${t.toLocaleString("en-US")} operations a second`; const g = t / 1000 / n; s.className = "say " + (g > 0.7 ? "ok" : g > 0.35 ? "" : "bad"); s.textContent = n === 1 ? "One database." : g > 0.7 ? "Almost all operations are reading, and reading can be shared." : g > 0.35 ? "It helps, but each copy also has to take part in all changes." : "Everybody is busy writing down the changes of the others. More copies bring almost nothing."; };
      b.append(range("Share of changes:", 1, 90, 10, v => { w = v; draw(); }, v => `${v}%`), range("Databases:", 1, 10, 1, v => { n = v; draw(); }), out, s); draw();
    } };

  S.envelope = { at: [27, 8], title: "On the back of an envelope", intro: "Move the numbers, and see on which one everything depends.",
    run(b) {
      let p = 2000, m = 4, k = 3, c = 200; const out = el("p", "big"), s = say(); const draw = () => { const r = p * m / 60 * k, n = Math.ceil(r / (c * 0.6)); out.textContent = `${n} + 1 in reserve = ${plural(n + 1, "copy").replace("copys", "copies")}`; s.className = "say"; s.textContent = `At the busiest time, ${Math.round(r).toLocaleString("en-US")} pages a second. ` + (n === 1 ? "A single computer is enough. Is the reserve worth the work of a second copy?" : n < 20 ? "A manageable number. Is the database able to do this, too?" : "This is another kind of project. First ask whether each page can do less."); };
      b.append(range("People:", 50, 50000, 2000, v => { p = v; draw(); }, v => v.toLocaleString("en-US")), range("Pages in a minute for each:", 1, 20, 4, v => { m = v; draw(); }), range("The busiest time, times:", 1, 20, 3, v => { k = v; draw(); }), range("One copy manages in a second:", 20, 2000, 200, v => { c = v; draw(); }), out, s); draw();
    } };

  S.noise = { at: [27, 9], title: "Is it really faster?", intro: "Somebody measures without and with a cache. In truth, it brings nothing at all. Choose how restless the computer is, and measure.",
    run(b) {
      let r = 30; const o = el("div", "cols"), s = say(); const one = () => Math.round(1000 * (1 + (Math.random() * 2 - 1) * r / 100)); const go = twice => { const a = [one(), one()], c = [one(), one()], A = twice ? a : [a[0]], C = twice ? c : [c[0]]; o.replaceChildren(box("", "Without", P(A.join(" and ") + " a second", "small")), box("", "With", P(C.join(" and ") + " a second", "small"))); const d = Math.round((C[0] / A[0] - 1) * 100); if (!twice) { s.className = "say " + (Math.abs(d) > 5 ? "bad" : ""); s.textContent = d > 5 ? `“${d} percent faster!” It would be in the report tomorrow. And it is pure chance.` : d < -5 ? `“${-d} percent slower. Out with it!” Also pure chance.` : "No difference. This time."; } else { const clear = Math.min(...c) > Math.max(...a) || Math.max(...c) < Math.min(...a); s.className = "say " + (clear ? "" : "ok"); s.textContent = clear ? "Both are on the same side, by chance. This happens, too. Measure once more by turns if something depends on it." : "The pairs overlap. An honest answer: we do not see any difference."; } };
      b.append(range("How much it varies:", 2, 60, 30, v => { r = v; }, v => `${v}%`), row(btn("Measure once", () => go(false), "btn"), btn("Twice by turns", () => go(true), "btn alt")), o, s); go(false);
    } };

  S.twocopies27 = { at: [27, 10], title: "What happens to the limit?", intro: "20 requests in 10 seconds are allowed. A program sends 100. Choose how many copies there are, and where they count.",
    run(b) {
      let n = 2, c = false; const out = el("p", "big"), s = say(); const draw = () => { const ok = Math.min(100, c ? 20 : 20 * n); out.textContent = `${ok} get through, ${100 - ok} are refused`; s.className = "say " + (ok === 20 ? "ok" : "bad"); s.textContent = ok === 20 ? (c && n > 1 ? "All copies count in the same place. It costs each request a short journey." : "One copy, one counter. Right.") : `Each copy has seen only its share, and finds: all in order. The limit is now ${20 * n}, and no test is red.`; };
      b.append(range("Copies:", 1, 10, 2, v => { n = v; draw(); }), row(check(" They count in a common store", false, v => { c = v; draw(); })), out, s); draw();
    } };

  S.loop27 = { at: [27, 11], title: "The helper", intro: "10,000 servers have a note with a setting. Somebody puts a value into the database that looks invalid. Choose how the helper behaves.",
    run(b) {
      const on = [false, false, false], out = el("p", "big"), s = say(); const draw = () => { const [k, w, one] = on; const q = k ? (one ? 1 : 1) * 10000 : w ? 20000 : one ? 100000 : 900000; out.textContent = k ? "10,000 questions, once" : `About ${q.toLocaleString("en-US")} questions a second`; s.className = "say " + (k ? "ok" : q < 50000 ? "" : "bad"); s.textContent = k ? "The new value looks wrong, so each server keeps the old one and reports it. Facebook goes on running, with an old setting." : q >= 900000 ? "Delete, ask, invalid, delete, ask … The database gets slower, sends errors, and the helper takes them for invalid values, too." : q > 50000 ? "On each server, only one is on the way at a time. Still too many, and it does not stop." : "The pauses get longer. The database can breathe, and somebody has time to correct the setting."; };
      b.append(...["Keep the old note if the new value looks wrong", "Wait longer after each try", "On each server, only one asks at a time"].map((t, i) => row(check(" " + t, false, v => { on[i] = v; draw(); }))), out, s, P("The numbers are invented. The real ones were “hundreds of thousands”.", "small")); draw();
    } };

  /* ---------- chapter 28 ---------- */
  S.mailbox = { at: [28, 1], title: "What has happened?", intro: "You have asked another server to reserve a chair. Choose what really happens, and look at it from your side.",
    run(b) {
      const W = { ok: ["all goes well", "“Reserved.”", "reserved", "ok", "You know that it has worked."], a: ["the request gets lost", "… silence", "not reserved", "", "Asking again would be right."], c: ["the answer gets lost", "… silence", "reserved", "", "Asking again would reserve a second one."], s: ["the server is slow", "… silence, and after 40 seconds “Reserved.”", "reserved, later", "", "You gave up after 10 seconds. It happened anyway."] }, o = el("div", "cols"), s = say(); const draw = k => { o.replaceChildren(box("", "You see", P(W[k][1], "small")), box(k === "ok" ? "ok" : "", "In truth", P(W[k][2], "small"))); s.className = "say " + W[k][3]; s.textContent = W[k][4] + (k === "ok" ? "" : " And you cannot tell it apart from the other two."); };
      b.append(row(pick("In truth,", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("ok");
    } };

  S.chairs28 = { at: [28, 2], title: "Order ten chairs", intro: "Choose how bad the line is, and how you order. Then order.",
    run(b) {
      let l = 25, w = "one"; const o = el("div", "cols"), s = say(); const go = () => { let conf = 0, res = 0, req = 0; const known = new Set(); for (let i = 1; i <= 10; i++) { const tries = w === "one" ? 1 : 8; for (let t = 0; t < tries; t++) { req++; if (Math.random() * 100 < l) continue; if (w !== "key" || !known.has(i)) { res++; known.add(i); } if (Math.random() * 100 < l) continue; conf++; break; } } o.replaceChildren(box(conf === 10 ? "ok" : "bad", "Confirmed", P(`${conf} of 10`, "small")), box(res === 10 ? "ok" : "bad", "Reserved", P(String(res), "small")), box("", "Calls", P(String(req), "small"))); s.className = "say " + (conf === 10 && res === 10 ? "ok" : "bad"); s.textContent = conf === res && conf === 10 ? "Ten confirmed, ten reserved." : res > 10 ? `${res - 10} too many. The shop is pleased.` : res > conf ? `For ${res - conf}, you believe that it did not work. And they are reserved.` : "Some calls got lost, and nobody tried again."; };
      b.append(range("Lost on the way:", 0, 60, 25, v => { l = v; go(); }, v => `${v}%`), row(pick("You order", [["one", "once"], ["rep", "again if there is no answer"], ["key", "again, with a key"]], v => { w = v; go(); })), row(btn("Order again from the beginning", go, "btn alt")), o, s); go();
    } };

  S.again28 = { at: [28, 3], title: "Pull again?", intro: "Decide for each situation.",
    run: sorter([["y", "Try again"], ["n", "Stop"], ["l", "Look first"]], [
      ["Reading a list. No answer after 2 seconds.", "y", "Reading does no harm, and next time it may work.", { n: "Silence can be over in a second.", l: "What should have happened twice?" }],
      ["Creating a customer: “422, the e-mail address is missing”.", "n", "It will also be missing next time.", { y: "What would be different?", l: "The answer is clear." }],
      ["Transferring 50 dollars, without a key. Silence.", "l", "Perhaps it was done. Look at the account, and next time send a key along.", { y: "And if only the answer got lost?", n: "Then perhaps it has not been done at all, and nobody notices it." }],
      ["Transferring 50 dollars, with a key. Silence.", "y", "With the same key, the other side recognizes it.", { n: "With a key, you may.", l: "Not necessary. This is exactly what the key is for." }],
      ["“429, Retry-After: 30”", "y", "After 30 seconds. It was even kind enough to tell you.", { n: "“Too many” does not mean “never”.", l: "It was refused, so nothing has happened." }]]) };

  S.fuse28 = { at: [28, 4], title: "Put in the fuse", intro: "The mail server is gone. Each request waits 5 seconds for it. TaskFlow can hold 200 requests at the same time.",
    run(b) {
      let r = 30, f = false; const out = el("p", "big"), s = say(), g = svg(420, 46, "Places that are taken by waiting requests"); const draw = () => { const w = f ? 1 : r * 5, p = Math.min(1, w / 200); g.clear(); g.add("rect", { x: 10, y: 12, width: 400, height: 22, class: "axis", fill: "none" }); g.add("rect", { x: 10, y: 12, width: Math.max(2, 400 * p), height: 22, class: p >= 1 ? "badhead" : "stale" }); out.textContent = f ? "At most 1 is waiting" : `${w} are waiting`; s.className = "say " + (f ? "ok" : p >= 1 ? "bad" : ""); s.textContent = f ? "All others hear “not now” at once. The lists, the search and everything else go on working." : p >= 1 ? "All places are taken. Nobody gets in any more, not even those who have nothing to do with e-mails." : "It is still enough. But what if more people come?"; };
      b.append(range("Requests in a second that send an e-mail:", 1, 100, 30, v => { r = v; draw(); }), row(check(" With a fuse", false, v => { f = v; draw(); })), g, out, s); draw();
    } };

  S.letterbox = { at: [28, 5], title: "How full does the box get?", intro: "In the first 5 minutes, many orders come, and then 50 in a minute. Choose how many, and how many receivers there are. Each one manages 100 in a minute.",
    run(b) {
      let p = 400, n = 1; const g = svg(420, 130, "How many messages are waiting"), s = say(); const draw = () => { const Q = []; let q = 0; for (let m = 0; m < 30; m++) { q = Math.max(0, q + (m < 5 ? p : 50) - n * 100); Q.push(q); } const mx = Math.max(...Q, 1), e = Q.findIndex((x, i) => i >= 5 && x === 0); g.clear(); Q.forEach((x, i) => g.add("rect", { x: 10 + i * 13.5, y: 118 - 104 * x / Math.max(mx, 500), width: 10, height: 104 * x / Math.max(mx, 500) + 1, class: "stale" })); s.className = "say " + (mx < 2 ? "ok" : e > 0 ? "ok" : "bad"); s.textContent = mx < 2 ? "Nothing piles up at all." : e > 0 ? `Up to ${Q.reduce((a, x) => Math.max(a, x))} are waiting, and after ${e} minutes, the box is empty. Nobody had to stand in line, and nothing got lost.` : "After half an hour, it still is not empty. Somebody should notice this. Put a second receiver next to it."; };
      b.append(range("Orders in a minute at the beginning:", 50, 1000, 400, v => { p = v; draw(); }), range("Receivers:", 1, 5, 1, v => { n = v; draw(); }), g, s); draw();
    } };

  S.twice28 = { at: [28, 6], title: "When does he fall over?", intro: "A receiver sends an e-mail, and writes down the number of the message. In between, he falls over. Then the message comes again.",
    run(b) {
      let o = "after", c = "mid"; const out = el("p", "big"), s = say(); const draw = () => { const n = c === "no" ? 1 : o === "before" ? 0 : 2; out.textContent = n === 1 ? "One e-mail" : n === 0 ? "No e-mail, never" : "Two e-mails"; s.className = "say " + (n === 1 ? "ok" : n === 0 ? "bad" : ""); s.textContent = n === 1 ? "If nothing goes wrong, the order does not matter." : n === 0 ? "The number was written down already. The second time, he believes that it has been done. Nobody will ever notice it." : "It was sent, but not written down. So he sends it again. Annoying, but nobody has missed anything."; };
      b.append(row(pick("He writes the number down", [["after", "after sending"], ["before", "before sending"]], v => { o = v; draw(); })), row(pick("He falls over", [["mid", "between the two"], ["no", "not at all"]], v => { c = v; draw(); })), out, s); draw();
    } };

  S.newsorder = { at: [28, 7], title: "Is this news, or an order?", intro: "Look at the names.",
    run: sorter([["e", "News"], ["c", "Order"]], [
      ["TaskCompleted", "e", "Past tense. Whoever likes may do something with it.", { c: "Who should do what?" }],
      ["ResizePicture", "c", "Somebody is supposed to do exactly this.", { e: "Has anything happened yet?" }],
      ["EmailMustBeSent", "c", "An order that has dressed up as news.", { e: "What has happened? And who is meant?" }],
      ["AddressChanged", "e", "The warehouse, the accounting and the statistics may listen. The sender does not know them.", { c: "Nobody is told to do anything here." }]]) };

  S.birthday = { at: [28, 8], title: "The line is cut", intro: "Two shops, one last chair. The line between them is broken, and in both, somebody wants to buy it. What do the shops do?",
    run(b) {
      const W = { sell: ["Both sell it", "2 customers are pleased, and one of them will get a call tomorrow.", "Answering was more important than being sure. For chairs, this is often a good choice.", ""], no: ["Both refuse", "Nobody gets it, and the chair stays.", "Being sure was more important. For a chair, this is strict. For the key of a safe, it would be right.", ""], one: ["Shop A may sell, and B has to refuse", "1 customer is pleased.", "A clever middle way: for each chair, one shop is responsible. But without the line, the customers of shop B get nothing, even if the chair is still there.", "ok"] }, o = el("div", "cols"), s = say(); const draw = k => { o.replaceChildren(box("", "What happens", P(W[k][1], "small"))); s.className = "say " + W[k][3]; s.textContent = W[k][2]; };
      b.append(row(pick("Without a line:", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("sell");
    } };

  S.outbox28 = { at: [28, 9], title: "Pull the plug", intro: "Ana finishes a task. Ben should get an e-mail. Choose how TaskFlow is built, and when the plug is pulled.",
    run(b) {
      let n = false, p = "1"; const o = el("div", "cols"), s = say(); const draw = () => { const done = n ? p !== "1" : true, mail = p === "4" ? 1 : n ? (p === "1" ? 0 : p === "3" ? 2 : 1) : 0; o.replaceChildren(box(done ? "ok" : "", "The task", P(done ? "done" : "still open", "small")), box(mail === 1 || (!done) ? "ok" : "bad", "Ben’s e-mail", P(mail === 0 ? "never comes" : mail === 1 ? (p === "2" && n ? "comes after the next start" : "comes") : "comes twice", "small"))); const good = mail === 1 || !done; s.className = "say " + (good ? "ok" : mail === 2 ? "" : "bad"); s.textContent = !n ? (p === "4" ? "If nothing happens, everything is fine. It was always like this in the tests." : p === "3" ? "It was sent, but nobody has written anything down. Whether Ben has it, TaskFlow does not know." : "The task is done, and nobody will ever hear about it. No error, no row, nothing.") : p === "1" ? "Nothing was saved, not even the task. Ana sees an error, and clicks again. This is fine." : p === "2" ? "The row is in the database. After the next start, somebody comes by and sends it." : p === "3" ? "Sent, but not written down yet. So it is sent again. Rather twice than never." : "As it should be."; if (!n && p === "3") o.lastChild.replaceWith(box("", "Ben’s e-mail", P("came, by luck", "small"))); };
      b.append(row(check(" With an outbox", false, v => { n = v; draw(); })), row(pick("The plug is pulled", [["1", "while saving"], ["2", "after saving, before sending"], ["3", "right after sending"], ["4", "not at all"]], v => { p = v; draw(); })), o, s); draw();
    } };

  S.houses = { at: [28, 10], title: "How many houses?", intro: "Choose how many people you are, and how many services you have.", tip: "A rule of thumb, and no law of nature.",
    run(b) {
      let p = 5, n = 12; const out = el("p", "big"), s = say(); const draw = () => { const c = n * (n - 1) / 2, t = p / n; out.textContent = n === 1 ? "No connections over the network" : `Up to ${plural(c, "connection")} that can be silent`; s.className = "say " + (n === 1 ? (p > 60 ? "" : "ok") : t >= 4 ? "ok" : t >= 1.5 ? "" : "bad"); s.textContent = n === 1 ? (p > 60 ? "So many people in one program: are they often waiting for each other? Then a few houses would be worth a thought." : "One program, clear rooms. Everything can be said across the hall.") : t >= 4 ? "Each house has a family that looks after it." : t >= 1.5 ? "One or two people for each service. Who steps in when somebody is ill?" : `${p} people look after ${n} services. Most of the time, they are repairing connections.`; };
      b.append(range("People:", 1, 120, 5, v => { p = v; draw(); }), range("Services:", 1, 30, 12, v => { n = v; draw(); }), out, s); draw();
    } };

  S.payroll = { at: [28, 11], title: "Run it twice", intro: "A job pays wages to 4 people. Choose which number each payment gets, and start the job as often as you like.",
    run(b) {
      let k = "none", r, paid, seen; const o = el("div", "cols"), s = say(), N = ["Ana", "Ben", "Cleo", "Dan"]; const start = () => { r = 0; paid = N.map(() => 0); seen = new Set(); draw(); }; const draw = () => { o.replaceChildren(...N.map((n, i) => box(paid[i] > 1 ? "bad" : paid[i] ? "ok" : "", n, P(paid[i] ? `paid ${plural(paid[i], "time")}` : "waiting", "small")))); const d = paid.some(x => x > 1); s.className = "say " + (d ? "bad" : r ? "ok" : ""); s.textContent = !r ? "It is the evening before Christmas." : d ? "Merry Christmas! " + (k === "run" ? "The number contained the time of the run. So each run had new ones." : "Nobody has written down that it has been done already.") : r === 1 ? "All have their money. Now start it once more." : `Run ${r}: “December, Ana: done already.” Nothing happens.`; }; const go = () => { r++; N.forEach((n, i) => { const id = k === "none" ? null : k === "run" ? `${r}-${n}` : `dec-${n}`; if (id && seen.has(id)) return; if (id) seen.add(id); paid[i]++; }); draw(); };
      b.append(row(pick("The number:", [["none", "none"], ["run", "the time of the run, and the name"], ["pay", "the month, and the name"]], v => { k = v; start(); })), row(btn("Start the job", go, "btn"), btn("From the beginning", () => start(), "btn alt")), o, s); start();
    } };

  /* ---------- chapter 29 ---------- */
  S.nonews = { at: [29, 1], title: "How many say something?", intro: "A page is broken. 1,000 people open it each day. Choose how many of them write to you, and after how many messages somebody has a look.", tip: "The numbers are invented. What matters is how it grows.",
    run(b) {
      let p = 2, n = 5; const out = el("p", "big"), s = say(); const draw = () => { const h = n / (1000 * p / 1000 / 24), a = Math.round(h * 1000 / 24); out.textContent = `After ${h < 48 ? plural(Math.max(1, Math.round(h)), "hour") : plural(Math.round(h / 24), "day")}`; s.className = "say " + (h > 24 ? "bad" : ""); s.textContent = `By then, about ${a.toLocaleString("en-US")} people have seen the broken page. ${a - n > 0 ? (a - n).toLocaleString("en-US") : 0} of them said nothing. A program that checks itself would have noticed it within a minute.`; };
      b.append(range("Of 1,000 people, this many write:", 1, 20, 2, v => { p = v; draw(); }), range("Somebody looks after this many messages:", 1, 20, 5, v => { n = v; draw(); }), out, s); draw();
    } };

  S.diary29 = { at: [29, 2], title: "Ask the log", intro: "The same four events, once as sentences, once with fields. Choose a question.",
    run(b) {
      const L = [[1041, "refused", 12.5], [1042, "placed", 99], [1043, "refused", 80], [1044, "refused", 240]], Q = { over: ["Refused, and over 50", l => l[1] === "refused" && l[2] > 50, "Search the sentences for “over 50”? No sentence contains this. You would have to read all of them."], all: ["Everything about order 1043", l => l[0] === 1043, "This also works with sentences: search for “1043”. Unless somebody has a total of 1043."], sum: ["Everything that was refused", l => l[1] === "refused", "The word is in the sentences. This works, as long as nobody writes “declined” one day."] }, o = el("div", "cards"), s = say(); const draw = k => { o.replaceChildren(...L.map(l => { const c = el("div", "card"); c.append(P(`OrderId: ${l[0]}, Result: ${l[1]}, Total: ${l[2]}`, Q[k][1](l) ? "" : "note")); c.style.opacity = Q[k][1](l) ? 1 : .35; return c; })); s.textContent = `With fields: ${plural(L.filter(Q[k][1]).length, "hit")} of 4. ${Q[k][2]}`; };
      b.append(row(pick("Show me:", Object.entries(Q).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("over");
    } };

  S.kinds29 = { at: [29, 3], title: "Which display do you need?", intro: "Each question needs one of the three kinds.",
    run: sorter([["c", "Counter"], ["g", "Gauge"], ["h", "Histogram"]], [
      ["How many orders came in the last hour?", "c", "It only goes up. The difference between now and an hour ago is the answer.", { g: "An order that has come does not go away again.", h: "You only want to know how many, and not how large." }],
      ["How many people are signed in right now?", "g", "They come and go.", { c: "And when somebody signs out?", h: "There is one value for this moment." }],
      ["How slow is the page for the slowest 5 of 100?", "h", "For this, you have to know how the values are spread.", { c: "It would only tell you how many requests there were.", g: "The time of the last request says little." }],
      ["How often was a wrong password typed in?", "c", "Another thing that only adds up.", { g: "A wrong password cannot be taken back.", h: "There is nothing to measure, only to count." }],
      ["How full is the disk?", "g", "More today, and less after cleaning up.", { c: "After cleaning up, it would have to go down.", h: "One number for now is enough." }]]) };

  S.waterfall29 = { at: [29, 4], title: "Where would you begin?", intro: "An order takes 328 milliseconds. Make one of the parts twice as fast, and see what it brings.",
    run(b) {
      const g = svg(420, 110, "The pieces of work of one request, as bars"), s = say(); const draw = k => { const q = k === "q" ? 146 : 292, c = k === "c" ? 7 : 14, own = k === "s" ? 11 : 22, t = q + c + own; const B = [["whole order", 0, t], ["check the card", own / 2, c], ["warehouse", own / 2 + c, q + own / 2]]; g.clear(); B.forEach(([n, x, w], i) => { g.add("rect", { x: 110 + x * .9, y: 14 + i * 32, width: Math.max(2, w * .9), height: 18, class: i === 2 ? "stale" : "axisfill" }); g.add("text", { x: 104, y: 28 + i * 32, "text-anchor": "end", class: "soft" }, n); }); s.className = "say " + (k === "q" ? "ok" : ""); s.textContent = k === "n" ? "328 milliseconds. Which one would you repair?" : `${Math.round(t)} milliseconds. ${k === "q" ? "Almost half of the time is gone. This is the place." : `This has saved ${Math.round(328 - t)} milliseconds. Nobody will notice it.`}`; };
      b.append(row(pick("Twice as fast:", [["n", "nothing yet"], ["s", "the code of the shop"], ["c", "checking the card"], ["q", "the query in the warehouse"]], draw)), g, s); draw("n");
    } };

  S.budget29 = { at: [29, 5], title: "Spend the budget", intro: "28 days. Choose an aim, and how often something goes wrong.",
    run(b) {
      let a = 99.5, n = 3, m = 25; const g = svg(420, 40, "How much of the budget is used"), out = el("p", "big"), s = say(); const draw = () => { const t = 40320 * (100 - a) / 100, u = n * m, p = Math.min(1, u / t); g.clear(); g.add("rect", { x: 10, y: 8, width: 400, height: 22, class: "axis", fill: "none" }); if (u) g.add("rect", { x: 10, y: 8, width: Math.max(2, 400 * p), height: 22, class: u > t ? "badhead" : "stale" }); out.textContent = `${u} of ${t < 10 ? t.toFixed(1) : Math.round(t)} minutes used`; s.className = "say " + (u > t ? "bad" : "ok"); s.textContent = u > t ? `Overdrawn. ${t < 10 ? "With this aim, no person can react in time. Everything would have to repair itself." : "Now the work that makes it more reliable comes first."}` : u > t * .7 ? "It is getting tight. Perhaps do not deliver the large change this week." : "There is something left. Build, deliver, and dare something."; };
      b.append(row(pick("Aim:", [["99", "99 percent"], ["99.5", "99.5 percent"], ["99.9", "99.9 percent"], ["99.99", "99.99 percent"]], v => { a = +v; draw(); }, "99.5")), range("Incidents:", 0, 10, 3, v => { n = v; draw(); }), range("Minutes for each one:", 1, 90, 25, v => { m = v; draw(); }), g, out, s); draw();
    } };

  S.phone29 = { at: [29, 6], title: "Does the phone ring?", intro: "It is 3 in the morning. Decide.",
    run: sorter([["w", "Wake somebody"], ["t", "Tomorrow"], ["n", "No message"]], [
      ["Nobody has been able to sign in for 5 minutes.", "w", "People are stuck, and it does not go away by itself.", { t: "Until tomorrow, nobody can work.", n: "How would you find out then?" }],
      ["The processor was at 95 percent for two minutes. All pages are fast.", "n", "It was working. This is what it was bought for.", { w: "And what should this person do?", t: "Nobody has noticed anything. It can stay a number on a page." }],
      ["The disk will be full in 9 days.", "t", "Something has to be done, but not in pajamas.", { w: "In the morning, there are still 8 days left.", n: "On the ninth day, you will wish that it had told you." }],
      ["A single request has failed. The next ones are all right.", "n", "It is in the log. If it happens more often, the counter will show it.", { w: "For a single one?", t: "One of many thousands. Look at the share." }],
      ["The backup has not reported tonight.", "t", "In the morning, first thing. The last one is from yesterday.", { w: "As long as the database is fine, nobody is suffering.", n: "This is exactly the signal that is missing!" }]]) };

  S.guard29 = { at: [29, 7], title: "Who still calls?", intro: "Choose where the guard runs, and what breaks.",
    run(b) {
      let w = "in", f = "app"; const o = el("div", "cols"), s = say(); const draw = () => { const ok = f === "mail" ? true : f === "app" ? w !== "in" : f === "pc" ? w === "out" || w === "two" : w === "two"; o.replaceChildren(box(f === "guard" ? "ok" : "bad", "TaskFlow", P(f === "guard" ? "running, for now" : f === "mail" ? "running, but e-mails are stuck" : "gone", "small")), box(ok ? "ok" : "bad", "A message", P(ok ? "comes" : "never comes", "small"))); s.className = "say " + (ok ? "ok" : "bad"); s.textContent = f === "mail" ? "All can see this, as long as the message does not go by the same mail server." : f === "guard" ? (w === "two" ? "“The guard has not reported for an hour.” The signal that is missing." : "Nobody notices it. Until the day on which you need him.") : ok ? "He asks, gets no answer, and calls." : f === "app" ? "He was a part of the program that has crashed." : "The computer is gone, and he was on it."; };
      b.append(row(pick("The guard is", [["in", "inside TaskFlow"], ["same", "on the same computer"], ["out", "on another computer"], ["two", "on another one, and reports that he is awake"]], v => { w = v; draw(); })), row(pick("What breaks:", [["app", "TaskFlow crashes"], ["pc", "the whole computer"], ["mail", "the mail server"], ["guard", "the guard himself"]], v => { f = v; draw(); })), o, s); draw();
    } };

  S.fire29 = { at: [29, 8], title: "It is burning", intro: "10:00. Since the delivery at 9:50, half of the pages have been failing. 20 people are affected in each minute. What do you do first?",
    run(b) {
      const W = { log: ["Read the log until I understand it", 45, "You have found it! A missing column. And then you went back to the old version after all."], fix: ["Write a quick repair, and deliver it", 35, "The first repair had a mistake of its own. Under pressure, this is normal."], back: ["Go back to the version from yesterday", 3, "Nobody knows yet what it was. But the pages are working, and you can look for it in peace."], who: ["Ask who delivered this", 60, "Now somebody is crying, and the pages are still failing."] }, out = el("p", "big"), s = say("Choose."); const go = k => { out.textContent = `${W[k][1]} minutes, ${W[k][1] * 20} people`; s.className = "say " + (k === "back" ? "ok" : "bad"); s.textContent = W[k][2]; };
      b.append(row(...Object.entries(W).map(([k, x]) => btn(x[0], () => go(k), "btn alt"))), out, s);
    } };

  S.chimney = { at: [29, 9], title: "Now, or later?", intro: "Each month, two packages get an update. Choose how often you take them over.", tip: "The hours are a rough guess: 15 minutes for each update, and more and more on top the more there are at once, because you have to find out which one is to blame.",
    run(b) {
      const out = el("p", "big"), s = say(); const draw = m => { const k = 2 * m, one = k * .25 + k * (k - 1) / 2 * .1, h = one * 24 / m; out.textContent = `About ${Math.round(h)} hours in two years`; s.className = "say " + (m <= 2 ? "ok" : m > 11 ? "bad" : ""); s.textContent = m === 1 ? "Half an hour each month. Boring, and that is good." : `${k} updates at once, each time about ${one < 10 ? one.toFixed(1) : Math.round(one)} hours. And a known hole stays open for up to ${plural(m, "month")}.`; };
      b.append(range("Every … months:", 1, 24, 6, draw), out, s); draw(6);
    } };

  S.spy29 = { at: [29, 10], title: "Two pages, one failure", intro: "Choose what is broken, and look at what each page says, and who does what.",
    run(b) {
      const W = { no: ["nothing", "Healthy", "Healthy", "Nobody does anything. The guard is silent, and reports somewhere else that he is awake."], mail: ["the mail server", "Healthy", "Degraded", "TaskFlow goes on running. The guard writes a note for tomorrow. The e-mails are waiting in the outbox."], db: ["the database", "Unhealthy", "Unhealthy", "After two failures in a row, somebody is woken up. During a delivery, the old version would come back by itself."], all: ["TaskFlow has crashed", "no answer", "no answer", "The system starts it again. If this does not help within a minute, somebody is woken up."] }, o = el("div", "cols"), s = say(), c = x => x === "Healthy" ? "ok" : x === "Degraded" ? "" : "bad"; const draw = k => { o.replaceChildren(box(c(W[k][1]), "/health", P(W[k][1], "small")), box(c(W[k][2]), "/health/details", P(W[k][2], "small"))); s.textContent = W[k][3]; };
      b.append(row(pick("Broken:", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("no");
    } };

  S.fivebackups = { at: [29, 11], title: "How many of them really work?", intro: "You have several kinds of backups. Nobody has ever tried them out. Choose how many there are, and how likely it is that one of them works.",
    run(b) {
      let n = 4, p = 50, t = false; const out = el("p", "big"), s = say(); const draw = () => { const q = t ? 99 : p, x = 100 * (1 - Math.pow(1 - q / 100, t ? 1 : n)); out.textContent = `${x > 99.9 ? "More than 99.9" : Math.round(x * 10) / 10} percent`; s.className = "say " + (x >= 99 ? "ok" : x < 95 ? "bad" : ""); s.textContent = t ? "A single one that you bring back each month is worth more than many that nobody has ever tried." : `This is how likely it is that at least one works, if they break independently of each other. ${n > 1 ? "But they rarely do: the same person set them up, and nobody looks at any of them." : "Would you bet your company on it?"}`; };
      b.append(range("Kinds of backups:", 1, 6, 4, v => { n = v; draw(); }), range("One of them works with a chance of:", 10, 95, 50, v => { p = v; draw(); }, v => `${v}%`), row(check(" Only one, but tried out each month", false, v => { t = v; draw(); })), out, s); draw();
    } };

  /* ---------- chapter 30 ---------- */
  S.claims30 = { at: [30, 1], title: "Would you believe it?", intro: "Somebody wants to release on Monday. Is this a claim, or evidence?",
    run: sorter([["c", "A claim"], ["e", "Evidence"]], [
      ["“Our tests are very good.”", "c", "How good, and who says so?", { e: "What could you look at here?" }],
      ["“Yesterday at 4, a broken version took itself back after 9 seconds. Here is the log.”", "e", "A date, a result, and something to look at.", { c: "You could repeat it yourself." }],
      ["“We have a page with instructions for emergencies.”", "c", "It exists. But has anybody ever worked with it?", { e: "It is evidence that there is a page. Not that it helps." }],
      ["“Cleo, who has never seen it, added a task in 40 seconds.”", "e", "One person is not much, but it is a real observation.", { c: "It happened, and you can ask Cleo." }],
      ["“Nobody has ever complained about security.”", "c", "Those who find a hole rarely write to you.", { e: "Silence is no evidence (29.1)." }]]) };

  S.halves30 = { at: [30, 2], title: "Machine, or people?", intro: "Who should check this?",
    run: sorter([["m", "The machine"], ["p", "People"]], [
      ["Does each setting appear in the instructions?", "m", "A test compares both. It never gets tired.", { p: "Would you like to do this before each release?" }],
      ["Does the text in the instructions help somebody who is tired?", "p", "Give it to somebody who is tired.", { m: "It can count the words, but not that." }],
      ["Is losing one day of tasks acceptable?", "p", "Somebody has to answer for this.", { m: "A machine has nothing to lose." }],
      ["Has the API changed since the last version?", "m", "A comparison with the approved file (15.10).", { p: "Nobody sees a renamed field among 200." }],
      ["Is the change that the API has made a good one?", "p", "The machine says that something is different. Whether it may be is up to you.", { m: "It only knows “the same” and “not the same”." }]]) };

  S.greenlie = { at: [30, 3], title: "Is this check awake?", intro: "A check looks for known holes in packages. Choose how it is built, and what the truth is.",
    run(b) {
      let h = "bad", t = "ok"; const o = el("div", "cols"), s = say(); const draw = () => { const green = h === "good" ? t === "ok" : t !== "hole", right = h === "good" ? true : t !== "net"; o.replaceChildren(box(green ? "ok" : "bad", "The check says", P(green ? "ok" : "NOT OK", "small")), box(t === "ok" ? "ok" : t === "hole" ? "bad" : "", "In truth", P(t === "ok" ? "no known hole" : t === "hole" ? "one package has a hole" : "nobody could ask", "small"))); s.className = "say " + (right ? "ok" : "bad"); s.textContent = !right ? "Green, and nobody has checked anything. This is how one can sleep well for months." : t === "net" ? "No good news has come, so it turns red. Somebody has a look, and finds the network." : t === "hole" ? "It can turn red. Now you have seen it." : "Green, and it is true. But from this alone, you cannot tell whether the check is awake."; };
      b.append(row(pick("The check", [["bad", "looks for bad news"], ["good", "waits for the good news"]], v => { h = v; draw(); })), row(pick("The truth:", [["ok", "all is well"], ["hole", "there is a hole"], ["net", "the network is down"]], v => { t = v; draw(); })), o, s); draw();
    } };

  S.stranger30 = { at: [30, 4], title: "What does it notice?", intro: "Something is wrong on the server. Which of the two scripts notices it?",
    run(b) {
      const W = { start: ["TaskFlow does not start", 1, 1, "Both. Nothing answers at all."], css: ["The styles are missing", 1, 0, "The five questions ask for the styles. The new user is a script, and does not care how it looks."], ro: ["The database can be read, but not written", 0, 1, "All pages are there! Only when somebody registers does it break. This is exactly why somebody has to walk through."], tok: ["The protected forms refuse everything", 0, 1, "You only notice it when you send a form."], calc: ["A date is calculated wrongly on February 29", 0, 0, "Neither. This is a job for a small test, long before."] }, o = el("div", "cols"), s = say(); const draw = k => { const w = W[k]; o.replaceChildren(box(w[1] ? "ok" : "", "Five questions", P(w[1] ? "notices it" : "all ok", "small")), box(w[2] ? "ok" : "", "A new user", P(w[2] ? "notices it" : "all ok", "small"))); s.textContent = w[3]; };
      b.append(row(pick("Wrong:", Object.entries(W).map(([k, x]) => [k, x[0]]), draw)), o, s); draw("start");
    } };

  S.missing30 = { at: [30, 5], title: "Destroy it, and bring it back", intro: "Choose what is in your backup. Then the disk breaks.",
    run(b) {
      let d = true, k = false, t = false; const out = el("p", "big"), s = say("The disk is still spinning."), reset = () => { out.textContent = ""; s.className = "say"; s.textContent = "The disk is still spinning."; }; const go = () => { out.textContent = !d ? "Everything is gone" : t && k ? "All is back" : k ? "All is back, this time" : "Almost all is back"; s.className = "say " + (!d ? "bad" : t && k ? "ok" : ""); s.textContent = !d ? "You have saved everything that could have been built again anyway." : !k ? "The tasks are there. But the keys are missing, and everybody is signed out. " + (t ? "You would have noticed this when trying it out, so add them now." : "Now they are all calling you.") : t ? "And you knew how long it takes, because you have done it before." : "It was the first time. It took four hours, because nobody knew the right order."; };
      b.append(row(check(" The database", true, v => { d = v; reset(); })), row(check(" The keys for the sign-in", false, v => { k = v; reset(); })), row(check(" We have tried it out", false, v => { t = v; reset(); })), row(btn("The disk breaks", go, "btn")), out, s);
    } };

  S.cold30 = { at: [30, 6], title: "Cold or warm?", intro: "These are our four real measurements, one after the other. Choose which ones you compare with the 141 from Chapter 26.",
    run(b) {
      const R = [59, 115, 186, 177], g = svg(420, 130, "Lists in a second, in four runs"), s = say(); const draw = n => { const use = R.slice(n), a = Math.round(use.reduce((x, y) => x + y, 0) / use.length); g.clear(); R.forEach((v, i) => { g.add("rect", { x: 30 + i * 95, y: 112 - v * .5, width: 60, height: v * .5, class: i < n ? "hit" : "stale" }); g.add("text", { x: 60 + i * 95, y: 126, "text-anchor": "middle", class: "soft" }, String(v)); }); g.add("line", { x1: 20, x2: 410, y1: 112 - 70.5, y2: 112 - 70.5, class: "badline" }); s.className = "say " + (n === 2 ? "ok" : ""); s.textContent = `Average: ${a}. ` + ["“A little slower than before.” The cold runs pull it down.", "“About the same.” Better, but the second one was not warm, either.", "The last two are close together. It has settled down, and it is not slower than in Chapter 26.", "One single run. Perhaps luck, and perhaps not. Who knows?"][n]; };
      b.append(range("Throw away at the beginning:", 0, 3, 0, draw), g, s); draw(0);
    } };

  S.limits30 = { at: [30, 7], title: "Where does it belong?", intro: "You find these things while checking. What do you do with them?",
    run: sorter([["f", "Repair it now"], ["l", "Known limit"], ["p", "List of plans"]], [
      ["With two clicks, Ben can see Ana’s tasks.", "f", "This hurts somebody. No release before that.", { l: "Would you tell Ana this?", p: "Later is too late." }],
      ["With more than 50,000 tasks for one user, the list gets slow.", "l", "The largest user has 2,000. Write down when you will look again: at 20,000.", { f: "It affects nobody at the moment.", p: "It is not a wish, it is a boundary." }],
      ["Somebody would like a dark design.", "p", "Nice. It has nothing to do with this release.", { f: "Nobody is suffering.", l: "It is not a risk that somebody has to accept." }],
      ["The instructions for going back contain a wrong command.", "f", "Five minutes now, or two hours at night.", { l: "And who reads the limits while it is burning?", p: "It will be needed before that." }],
      ["While the server is being updated, TaskFlow is gone for 20 seconds.", "l", "Acceptable for a small company in the evening. Not for a hospital.", { f: "For this, you would need a second copy. Is it worth it?", p: "People have to know it today." }]]) };

  S.number30 = { at: [30, 8], title: "Which number comes next?", intro: "Now it is 1.0.0. Choose what has changed.",
    run(b) {
      const C = [["A mistake was repaired", 0], ["There is a new search box", 1], ["Everything inside was rebuilt", -1], ["A setting was renamed", 2], ["A field was removed from the API", 2]], on = new Set(); const out = el("p", "big"), s = say(); const draw = () => { const m = Math.max(-2, ...[...on].map(i => C[i][1])); out.textContent = m === 2 ? "2.0.0" : m === 1 ? "1.1.0" : m >= -1 ? "1.0.1" : "1.0.0"; s.className = "say " + (m === 2 ? "bad" : m === -2 ? "" : "ok"); s.textContent = m === 2 ? "Somebody has to change something before they can update. Say so in the first sentence." : m === 1 ? "There is more than before, and everything old goes on working." : m === 0 ? "Simply update." : m === -1 ? "Nobody notices anything. A lot of work, and the smallest number. So it should be." : "Nothing has changed."; };
      b.append(...C.map(([t], i) => row(check(" " + t, false, v => { v ? on.add(i) : on.delete(i); draw(); }))), out, s); draw();
    } };

  S.handover = { at: [30, 9], title: "Do you take it over?", intro: "You are to look after this service from Monday on, at night, too. Ask, and then decide.",
    run(b) {
      const A = [["Who is called, and how?", "“Well, the users usually call us.”", 0], ["What does it depend on?", "“Five other services. Here is the picture, and what happens if each one is gone.”", 1], ["When did you last go back to an older version?", "“We have never had to.”", 0], ["How much more can it take?", "“Measured last week: three times as much as on the busiest day.”", 1], ["May I see the instructions?", "“They are in Peter’s head. He is on vacation.”", 0]], o = el("div", "cards"), s = say("Click on the questions."), asked = new Set(); const r = row(); A.forEach(([q, a, k], i) => { const x = btn(q, () => { x.disabled = true; asked.add(i); const c = box(k ? "ok" : "bad", q, P(a, "small")); o.append(c); const bad = [...asked].filter(j => !A[j][2]).length; s.textContent = asked.size < A.length ? `${plural(asked.size, "answer")}. ${bad ? `${bad} of them would keep you awake.` : "So far, so good."}` : "Three things are still to be done. This is not a no, but a list. With it, both teams know what to do until Monday, or that Monday is too early."; }, "btn alt"); r.append(x); });
      b.append(r, s, o);
    } };

  S.plan30 = { at: [30, 10], title: "When do you deliver?", intro: "Your project has 6 functions, and each takes a week. The first delivery always brings surprises. Choose when it comes.", tip: "A simple model: each function that is finished but not delivered yet adds two days of work to the first delivery.",
    run(b) {
      const g = svg(420, 60, "Weeks of work, and the surprises at the first delivery"), s = say(); const draw = n => { const extra = n * 2; g.clear(); for (let i = 0; i < 6; i++) g.add("rect", { x: 10 + i * 46 + (i >= n ? extra * 9 : 0), y: 16, width: 42, height: 26, class: "axisfill" }); g.add("rect", { x: 10 + n * 46, y: 16, width: extra * 9 - 4, height: 26, class: "stale" }); s.className = "say " + (n <= 2 ? "ok" : n >= 5 ? "bad" : ""); s.textContent = `${plural(extra, "day")} of surprises after week ${n}. ` + (n === 6 ? "And everything was finished already, you thought. This is how projects stay at 90 percent." : n <= 2 ? "You have them behind you, and somebody can use it from now on. Each further function goes out on the same day." : "Somebody has been waiting for weeks, and you do not know whether it is what they need."); };
      b.append(range("First delivery after function number:", 1, 6, 1, draw), g, s); draw(1);
    } };

  S.loop30 = { at: [30, 11], title: "How large is your step?", intro: "A last experiment. 24 changes are to be made, and one in eight contains a mistake. Choose how many you put into one step.", tip: "A simple model: to find a mistake, you look through half of the changes in the step, 20 minutes for each one. Each step costs 10 minutes for proving and delivering.",
    run(b) {
      const S2 = [1, 2, 3, 4, 6, 8, 12, 24], out = el("p", "big"), s = say(); const draw = i => { const k = S2[i], search = 3 * Math.max(1, k / 2) * 20, steps = 24 / k * 10; out.textContent = `${((search + steps) / 60).toFixed(1)} hours on top`; s.className = "say " + (k <= 4 ? "ok" : k >= 12 ? "bad" : ""); s.textContent = `${plural(24 / k, "step")}. ${Math.round(steps)} minutes for proving and delivering, and ${Math.round(search)} minutes for finding the 3 mistakes. ` + (k === 1 ? "You know at once where to look. And if delivering took only 1 minute, this would be the best of all." : k <= 4 ? "Small enough to look at, and to take back." : k >= 12 ? "Somewhere in there is the mistake. Have fun." : "The search is beginning to cost more than the steps."); };
      b.append(range("Changes in one step:", 0, 7, 7, draw, i => S2[i]), out, s); draw(7);
    } };

})();
