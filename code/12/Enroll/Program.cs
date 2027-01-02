var courses = new MemoryCourses(places: 2);
var enroll = new EnrollInCourse(courses);
Console.WriteLine($"{enroll.Run("C#", "Ana")} {enroll.Run("C#", "Ana")} {enroll.Run("C#", "Ben")} {enroll.Run("C#", "Cleo")}");

enum Answer { Welcome, AlreadyIn, Full }

interface ICourses
{
    int PlacesIn(string course);
    IReadOnlyCollection<string> StudentsIn(string course);
    void Add(string course, string student);
}

class EnrollInCourse(ICourses courses)
{
    public Answer Run(string course, string student)
    {
        var students = courses.StudentsIn(course);
        if (students.Contains(student)) return Answer.AlreadyIn;
        if (students.Count >= courses.PlacesIn(course)) return Answer.Full;
        courses.Add(course, student);
        return Answer.Welcome;
    }
}

class MemoryCourses(int places) : ICourses
{
    private readonly Dictionary<string, List<string>> _students = [];
    public int PlacesIn(string course) => places;
    public IReadOnlyCollection<string> StudentsIn(string course) => _students.GetValueOrDefault(course) ?? [];
    public void Add(string course, string student)
    {
        if (!_students.TryGetValue(course, out var list)) _students[course] = list = [];
        list.Add(student);
    }
}
