const int Commits = 1000, Broken = 637;              // nobody knows the 637. We can only try out a commit
int tries = 0;

int good = 0, bad = Commits;                         // version 0 worked, version 1000 does not
while (bad - good > 1)
{
    int middle = (good + bad) / 2;
    if (Works(middle)) good = middle; else bad = middle;
    Console.WriteLine($"{tries,2}. try: commit {middle,3}  still between {good} and {bad}");
}
Console.WriteLine($"Commit {bad} has broken it. Found with {tries} tries.");

bool Works(int commit)
{
    tries++;
    return commit < Broken;
}
