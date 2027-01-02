"""Runs the programs of the book with the .NET SDK. "python tools/run_code.py" writes data/outputs.json;
with --check it only compares, and stops if a lesson shows a result that the program does not give."""
import hashlib, json, os, pathlib, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
runs = yaml.safe_load((ROOT / "data/runs.yml").read_text(encoding="utf-8")); target = ROOT / "data/outputs.json"
built, out, bad = {}, {}, []


CACHE = pathlib.Path(os.environ.get("BOOK_CACHE") or tempfile.mkdtemp())    # finished builds, named after their content


def build(run):
    """Copies the program to a folder of its own and compiles it there. The same content is compiled only once."""
    files = sorted(f for f in (ROOT / "code" / run).rglob("*") if f.is_file() and not {"bin", "obj"} & set(f.parts))
    name = hashlib.sha256(b"".join(str(f.relative_to(ROOT)).encode() + f.read_bytes() for f in files)).hexdigest()[:20]
    d = CACHE / name / "Program"
    if not (d / "done").exists():
        shutil.rmtree(d.parent, ignore_errors=True); shutil.copytree(ROOT / "code" / run, d, ignore=shutil.ignore_patterns("bin", "obj"))
        if not list(d.glob("*.csproj")):
            (d / "Program.csproj").write_text('<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net10.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings><Nullable>enable</Nullable></PropertyGroup></Project>')
        r = subprocess.run(["dotnet", "build", "-v", "q", "-nologo", "-o", str(d / "out")], cwd=d, capture_output=True, text=True)
        if r.returncode: return run, None, f"{run} does not compile:\n{r.stdout}"
        shutil.rmtree(d / "obj", ignore_errors=True); (d / "done").write_text("")
    return run, (d, next((d / "out").glob("*.runtimeconfig.json")).name.replace(".runtimeconfig.json", ".dll")), ""


names = {x["run"] for x in runs.values()} | {str(f.relative_to(ROOT / "code")) for f in (ROOT / "code").glob("[0-9][0-9]/*") if f.is_dir()}
with ThreadPoolExecutor(os.cpu_count() or 2) as pool:
    for run, result, problem in pool.map(build, sorted(names)):
        if problem: sys.exit(problem)
        built[run] = result
for key, x in runs.items():
    d, dll = built[x["run"]]; env = {k: v for k, v in os.environ.items() if k not in ("LANG", "LC_ALL", "LANGUAGE")}
    if x.get("culture"): env["LANG"] = env["LC_ALL"] = x["culture"] + ".UTF-8"
    r = subprocess.run(["dotnet", str(d / "out" / dll)], cwd=d, capture_output=True, text=True, env=env); text = r.stdout
    if r.returncode: bad.append(f"{key}: the program stopped with an error: {r.stderr[:300]}")
    if "says" in x:
        if x["says"] not in text: bad.append(f"{key}: the output does not contain “{x['says']}”")
        continue
    if "lines" in x: a, b = map(int, x["lines"].split("-")); text = "\n".join(text.split("\n")[a - 1:b])
    out[key] = text.rstrip() + "\n"
if "--check" in sys.argv:
    if json.loads(target.read_text(encoding="utf-8")) != out: bad.append("data/outputs.json is not what the programs print. Run python tools/run_code.py")
else: target.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("\n".join(bad) or f"{len(runs)} results are right, and {len(built)} programs compile."); sys.exit(bool(bad))
