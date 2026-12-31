"""Runs the programs of the book with the .NET SDK. "python tools/run_code.py" writes data/outputs.json;
with --check it only compares, and stops if a lesson shows a result that the program does not give."""
import json, os, pathlib, shutil, subprocess, sys, tempfile
import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
runs = yaml.safe_load((ROOT / "data/runs.yml").read_text(encoding="utf-8")); target = ROOT / "data/outputs.json"
built, out, bad = {}, {}, []


def build(run):
    """Copies the program to a temporary folder and compiles it there."""
    if run in built: return built[run]
    d = pathlib.Path(tempfile.mkdtemp()) / "Program"; shutil.copytree(ROOT / "code" / run, d, ignore=shutil.ignore_patterns("bin", "obj"))
    if not list(d.glob("*.csproj")):
        (d / "Program.csproj").write_text('<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net10.0</TargetFramework><ImplicitUsings>enable</ImplicitUsings><Nullable>enable</Nullable></PropertyGroup></Project>')
    r = subprocess.run(["dotnet", "build", "-v", "q", "-nologo", "-o", str(d / "out")], cwd=d, capture_output=True, text=True)
    if r.returncode: sys.exit(f"{run} does not compile:\n{r.stdout}")
    built[run] = d, next((d / "out").glob("*.runtimeconfig.json")).name.replace(".runtimeconfig.json", ".dll")
    return built[run]


for key, x in runs.items():
    d, dll = build(x["run"]); env = {k: v for k, v in os.environ.items() if k not in ("LANG", "LC_ALL", "LANGUAGE")}
    if x.get("culture"): env["LANG"] = env["LC_ALL"] = x["culture"] + ".UTF-8"
    r = subprocess.run(["dotnet", str(d / "out" / dll)], cwd=d, capture_output=True, text=True, env=env); text = r.stdout
    if r.returncode: bad.append(f"{key}: the program stopped with an error: {r.stderr[:300]}")
    if "says" in x:
        if x["says"] not in text: bad.append(f"{key}: the output does not contain “{x['says']}”")
        continue
    if "lines" in x: a, b = map(int, x["lines"].split("-")); text = "\n".join(text.split("\n")[a - 1:b])
    out[key] = text.rstrip() + "\n"
for f in sorted((ROOT / "code").glob("[0-9][0-9]/*")):   # everything else must at least compile
    if f.is_dir(): build(str(f.relative_to(ROOT / "code")))
if "--check" in sys.argv:
    if json.loads(target.read_text(encoding="utf-8")) != out: bad.append("data/outputs.json is not what the programs print. Run python tools/run_code.py")
else: target.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print("\n".join(bad) or f"{len(runs)} results are right, and {len(built)} programs compile."); sys.exit(bool(bad))
