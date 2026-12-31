# C# in the browser

Build it with the .NET 10 SDK:

```
dotnet build server/efcore -c Release
dotnet publish -c Release -o out
```

Then copy `out/wwwroot/_framework` and `worker.js` into `docs/assets/cs/`.

Do this again after a change in `data/server/AspNetCore.cs` or `data/server/EntityFrameworkCore.cs`. Otherwise the exercises still work, but they start slowly.
