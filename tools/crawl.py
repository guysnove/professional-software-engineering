"""Opens every page in a real browser: phone and computer width, light and dark, every slider, button and choice, every program and exercise.
Usage: mkdocs serve, then: python tools/crawl.py http://127.0.0.1:8000/professional-software-engineering/ [part of an address]
Needs Playwright. It is run by hand before a release; the publishing job does not run it."""
import glob, os, sys, yaml
from playwright.sync_api import sync_playwright
U = sys.argv[1]; ONLY = sys.argv[2] if len(sys.argv) > 2 else ""; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); bad = []
EX = yaml.safe_load(open(f"{ROOT}/data/exercises.yml", encoding="utf-8"))
pages = sorted(os.path.relpath(os.path.dirname(p), f"{ROOT}/site") for p in glob.glob(f"{ROOT}/site/**/index.html", recursive=True)); pages = [q for q in pages if ONLY in q]
SIM = r"""async () => { const bad=[], wait=ms=>new Promise(r=>setTimeout(r,ms)); for (const el of document.querySelectorAll('.sim')) { const n=el.dataset.sim;
  const look=w=>{ if(/NaN|undefined|\[object|Infinity/.test(el.innerText)) bad.push(n+' '+w+': '+el.innerText.match(/.{0,30}(NaN|undefined|\[object|Infinity).{0,30}/)[0]); el.querySelectorAll('svg.plot').forEach(s=>{ const B=s.viewBox.baseVal, T=[...s.querySelectorAll('text')].filter(t=>t.textContent).map(t=>[t,t.getBBox()]); T.forEach(([t,b])=>{ if(b.x<-2||b.x+b.width>B.width+2||b.y<-3||b.y+b.height>B.height+5) bad.push(n+' '+w+': text outside: '+t.textContent); });
    for(let i=0;i<T.length;i++) for(let j=i+1;j<T.length;j++){ const a=T[i][1],b=T[j][1]; if(a.x+2<b.x+b.width&&b.x+2<a.x+a.width&&a.y+4<b.y+b.height&&b.y+4<a.y+a.height) bad.push(n+' '+w+': texts on top of each other: '+T[i][0].textContent+' / '+T[j][0].textContent); } }); };
  if(!el.querySelector('h3')){ bad.push(n+' did not start'); continue; } look('start');
  const R=[...el.querySelectorAll('input[type=range]')], start=R.map(i=>i.value);
  for(const i of R){ for(let k=+i.min;k<=+i.max;k+=Math.max(1,Math.round((i.max-i.min)/15))){ i.value=k; i.oninput(); look('slider '+k); } }
  for(let q=0;q<60;q++){ R.forEach(i=>{ i.value=+i.min+Math.round((i.max-i.min)*Math.random()); i.oninput(); }); look(R.map(i=>i.value).join(',')); }
  R.forEach((i,k)=>{ i.value=start[k]; i.oninput(); });
  for(const c of el.querySelectorAll('input[type=checkbox]')){ c.click(); look('box'); c.click(); look('box'); }
  for(const c of el.querySelectorAll('select')) for(const o of c.options){ c.value=o.value; c.onchange(); look(o.value); for(const b of [...el.querySelectorAll('button')]) if(!b.disabled) b.click(); look(o.value+' end'); }
  for(const b of [...el.querySelectorAll('button')]) if(!b.disabled){ b.click(); look(b.textContent); } await wait(60); look('end'); }
  return [...new Set(bad)].slice(0,10) }"""
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for w, dark in ((360, False), (360, True), (1280, False)):
        c = b.new_context(viewport={"width": w, "height": 800}, color_scheme="dark" if dark else "light", reduced_motion="reduce"); p = c.new_page(); cur = [""]
        p.on("pageerror", lambda e: bad.append(f"{cur[0]}: {e}")); p.on("console", lambda m: m.type == "error" and "Failed to load" not in m.text and bad.append(f"{cur[0]}: {m.text}")); p.on("response", lambda r: r.status >= 400 and "api.github" not in r.url and bad.append(f"{cur[0]}: {r.status} {r.url}"))
        for q in pages:
            cur[0] = f"{q} at {w}{' dark' if dark else ''}"; p.goto(U + ("" if q == "." else q + "/")); p.wait_for_load_state("load")
            x = p.evaluate("document.documentElement.scrollWidth-innerWidth")
            if x > 0: bad.append(f"{cur[0]}: {x} pixels too wide")
            if dark: continue
            bad += [f"{cur[0]}: {m}" for m in p.evaluate(SIM)]
            # every choice of every question must give an answer, and only one is right
            r = p.evaluate("""() => [...document.querySelectorAll('.quiz fieldset')].filter(f=>f.querySelector('input')).map(f=>{ const I=[...f.querySelectorAll('input')]; const t=I.map(i=>{ i.click(); return f.querySelector('.why').textContent; }); return [t.filter(x=>/^Correct/.test(x)).length===1&&t.every(x=>x.length>25), f.querySelector('legend').textContent]; }).filter(x=>!x[0]).map(x=>x[1])""")
            bad += [f"{cur[0]}: question: {m}" for m in r]
            r = p.evaluate("""() => [...document.querySelectorAll('.tell')].filter(e=>{const b=e.querySelector('textarea'),k=e.querySelector('.cmp'),q=e.querySelector('.pts'),s=e.querySelector('.res'); k.onclick(); const a=q.hidden&&/first/.test(s.textContent); b.value='x'; k.onclick(); const o=!q.hidden; const c=[...q.querySelectorAll('input')]; c.forEach(i=>{i.checked=true;i.onchange()}); return !(a&&o&&/every/.test(s.textContent)) }).length""")
            if r: bad.append(f"{cur[0]}: “Explain it yourself” does not work")
            if w == 1280:
                for i in range(p.locator(".acts").count()):   # run every program
                    a = p.locator(".acts").nth(i); a.locator("button").first.click(); con = a.locator("xpath=../following-sibling::*[1]").locator(".con")
                    try: p.wait_for_function("e=>e.innerText.trim()&&!/Running|Getting the C#|appears here/.test(e.innerText)", arg=con.element_handle(), timeout=120000)
                    except Exception: bad.append(f"{cur[0]}: program {i} gives no output"); continue
                    if "did not run" in con.inner_text(): bad.append(f"{cur[0]}: program {i}: {con.inner_text()[:200]}")
                    L = a.locator("xpath=../following-sibling::*[1]")
                    if L.locator(".culture").count():
                        for v, want in (("fr-FR", "Processed 0 orders, revenue 0"), ("de-DE", "Processed 5 orders, revenue 23960,4"), ("", "Processed 5 orders, revenue 270.922")):
                            L.locator(".culture select").select_option(v)
                            try: p.wait_for_function("([e,t])=>e.textContent.includes(t)", arg=[con.element_handle(), want], timeout=30000)
                            except Exception: bad.append(f"{cur[0]}: with {v or 'no language'}: {con.inner_text()[-80:]}")
                for e in p.locator(".exercise").all():   # the start must fail, and the book's own answer must pass
                    i = e.get_attribute("data-id"); go = e.locator("button", has_text="Check my answer"); res = e.locator(".result")
                    for text, want in ((None, False), (open(f"{ROOT}/code/{EX[i]['solution']}/Program.cs", encoding="utf-8").read(), True), *[(t, False) for t in EX[i].get("wrong", [])]):
                        if text: e.locator("textarea").first.fill(text)
                        go.click(); p.wait_for_function("e=>/pass|right yet|did not run/.test(e.innerText)", arg=res.element_handle(), timeout=120000); t = res.inner_text()
                        if (f"All {len(EX[i]['tests'])} tests pass" in t) != want: bad.append(f"{cur[0]}: exercise {i}: {t[:300]}")
                        print(i, want, t.split("\n")[0])
        c.close()
    b.close()
print("\n".join(dict.fromkeys(bad))); print(f"{len(pages)} pages opened, {len(set(bad))} problems"); sys.exit(bool(bad))
