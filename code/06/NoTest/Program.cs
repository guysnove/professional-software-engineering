static List<string> WithoutTest(string[] requirements, string[] testedIds)
{
    var tested = new HashSet<string>(testedIds);
    return requirements.Where(r => !tested.Contains(r)).ToList();
}

Console.WriteLine(string.Join(" ", WithoutTest(["FR-1", "FR-2", "FR-3"], ["FR-1", "FR-3", "FR-3"])));
