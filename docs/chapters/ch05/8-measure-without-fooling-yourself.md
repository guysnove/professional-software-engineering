---
chapter: 5
lesson: 8
needs:
  - "5.2 seconds depend on the computer"
---

# Measure without fooling yourself

We measured the same small search four times in a row. The first time it took 834 microseconds, then 5.9, then 2.5, then 2.2. The code was the same, and the data was the same. If we had measured once, we would have been wrong by a factor of 300.

## Why was the first one so slow?

.NET translates a method into instructions for the processor when it is called **for the first time**. So the first call pays for the translation. Later, .NET may translate a busy method once more, into a faster version.

::: rule Benchmark
A **benchmark** is a careful measurement of how long a piece of code takes. It warms up first, repeats the measurement many times, and shows how much the results differ.
:::

## Six traps

| Trap | What happens | What to do |
|---|---|---|
| The first call | You measure the translation | Call it a few times before |
| A **Debug** build | It is made for finding mistakes, not for speed | Measure with `-c Release` |
| One single run | Another program was busy | Repeat, and look at the spread |
| Cleaning the memory | It falls into some runs and not into others | Measure the memory too |
| Nobody uses the result | .NET may leave out the work | Give the result back |
| Unusual data | Too small, or sorted already | Use data as in real life |

{{sim measure}}

## BenchmarkDotNet

You do not have to handle these traps alone. **BenchmarkDotNet** is a free library that is used by many .NET projects, also by the makers of .NET. You mark the methods, and it does the rest:

```csharp
[MemoryDiagnoser]                                  // also show the memory
public class SearchBenchmarks
{
    [Params(10, 1_000, 100_000)] public int N;     // three sizes
    private int[] items = [];
    private HashSet<int> set = [];

    [GlobalSetup]                                  // not measured
    public void Prepare()
    {
        items = Enumerable.Range(0, N).ToArray();
        set = [.. items];
    }

    [Benchmark(Baseline = true)] public bool Loop() => Array.IndexOf(items, N * 3 / 4) >= 0;
    [Benchmark] public bool Set() => set.Contains(N * 3 / 4);
}
```

This needs a project of its own on your computer, so there is no “Run” button here. The result is a table with these columns:

- **Mean:** the average time for one call
- **Error:** how uncertain the average is. If the errors of two methods are larger than their difference, you cannot say which one is faster
- **Allocated:** how much new memory one call took

::: example Read this result
| Method | Mean | Error |
|---|---|---|
| A | 326 ns | 17 ns |
| B | 343 ns | 27 ns |

A nanosecond (ns) is a billionth of a second. The difference is 17 ns, and B alone is uncertain by 27. The honest answer: “For this size, we see no difference.”
:::

::: why
Why not measure in the finished app? You should, too. A benchmark tells you how fast *one method* is. A **profiler** shows where a whole running program spends its time. First find out *which* method is slow, and then improve it. Chapter 26 shows this.
:::

::: mistakes
- **Reporting one number.** Report the size, the average and the spread.
- **Measuring a Debug build.** The order of two methods can even be the other way round.
- **Preparing the data inside the measured method.** Then you measure the preparation.
:::

## Quick check

{{ask ch5-8}}

## Explain it yourself

{{tell ch5-8}}
