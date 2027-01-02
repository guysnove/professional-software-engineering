var service = new Shaky([503, 503, 200]);
var (status, waited) = Ask(service);
Console.WriteLine($"{status} after {service.Calls} calls, waited {waited} s");

service = new Shaky([400, 200]);
(status, waited) = Ask(service);
Console.WriteLine($"{status} after {service.Calls} call, waited {waited} s");

// Busy or broken: wait, each time twice as long. Our own mistake: asking again does not help.
static (int Status, int Waited) Ask(Shaky service)
{
    int waited = 0;
    for (int pause = 1; ; pause *= 2)
    {
        int status = service.Get();
        bool worthAnotherTry = status is 429 or >= 500;
        if (!worthAnotherTry || pause > 4) return (status, waited);
        waited += pause;                                        // really: await Task.Delay(...)
    }
}

class Shaky(int[] answers) { public int Calls { get; private set; } public int Get() => answers[Math.Min(Calls++, answers.Length - 1)]; }
