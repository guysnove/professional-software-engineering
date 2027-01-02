# Professional Software Engineering

A free interactive book. It continues [C# and ASP.NET Core: From Zero to a Real Web App](https://guysnove.github.io/dotnet-book/) and shows how to build software that other people can trust, change and run for years.

**Read it here: https://guysnove.github.io/professional-software-engineering/**

The book is growing. Chapters 1 to 28 of 30 are ready.

## What is inside

| Folder or file | What it holds |
|---|---|
| `docs/chapters/` | The text, one file for each lesson |
| `code/` | The programs of the book, and TaskFlow version 1 in `code/taskflow-v1/`, and as it is after later chapters in `code/taskflow-ch02/` and so on |
| `data/` | Chapter names, quizzes, questions, exercises, words and the learning graph |
| `figures/` | The drawings |
| `docs/assets/js/sims.js` | The experiments |
| `hooks.py` | Joins the text, the code and the questions when the book is built |
| `tools/run_code.py` | Runs the programs and compares the results with the book |
| `tools/check.py` | Checks the text, the questions and the links, and builds the book |
| `tools/crawl.py` | Opens every page in a browser and tries every slider, program and exercise |
| `tools/browser-csharp/` | How the C# compiler for the browser is built |

## Change something

Every change to the `main` branch is checked and then published.

- **A sentence:** change the lesson in `docs/chapters/`. Sentences with words such as “always”, “never” or “only” must be read twice. The check stops until you run `python tools/check.py --claims`, which writes down that you have read them.
- **A program:** change the file in `code/`. A line such as `{{code 01/Money/Program.cs 1-16}}` in a lesson shows these lines of the file. Then run `python tools/run_code.py`, which writes the new results.
- **A question:** `data/questions.yml` (in the lessons), `data/quizzes.yml` (at the end of a chapter), `data/tell.yml` (explain it yourself).
- **An exercise that checks itself:** `data/exercises.yml`.
- **An idea on the learning graph:** `data/learning-graph.txt`.
- **A video link:** `data/videos.yml`, for example `1: https://youtu.be/...`.

Boxes in a lesson start with `::: rule Name`, `::: example Name`, `::: why`, `::: mistakes`, `::: own` or `::: idea`, and end with `:::`.

## See the book on your own computer

You need Python 3 and, for the programs, the .NET 10 SDK.

```
pip install -r requirements.txt
mkdocs serve
```

Then open http://127.0.0.1:8000/professional-software-engineering/ in your browser.

## Thanks to Dan McCreary

The [learning graph](https://guysnove.github.io/professional-software-engineering/learning-graph/) uses the method, the file format and the Concept Impact Score of Dan McCreary: [Building Intelligent Textbooks With AI](https://github.com/dmccreary/intelligent-textbooks) and [Agent Skills for Intelligent Textbooks](https://github.com/dmccreary/ibook-skills). The small experiments follow his idea of [MicroSims](https://dmccreary.github.io/microsims/). His work has the license [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). `data/learning-graph.txt`, `docs/learning-graph.md`, `docs/assets/js/graph.js` and the graph files made from them have the same license.

## Tools used

[MkDocs](https://www.mkdocs.org/) and [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) build the pages. [.NET](https://github.com/dotnet/runtime) and [Roslyn](https://github.com/dotnet/roslyn) (MIT license) run C# in the browser. The fonts are Literata, Schibsted Grotesk and Cascadia Code (SIL Open Font License).
