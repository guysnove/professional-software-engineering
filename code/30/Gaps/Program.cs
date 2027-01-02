static List<string> Gaps((string Id, bool Built)[] needs, string[] tested) =>
    [.. needs.Where(n => n.Built && !tested.Contains(n.Id)).Select(n => n.Id).Order()];

Console.WriteLine(string.Join(", ", Gaps([("FR-2", true), ("FR-1", true), ("FR-9", false)], ["FR-2"])));
