static decimal Fee(int age, bool student, bool evening)
{
    decimal fee = BaseFee(age);
    if (student) fee -= 2;
    if (evening) fee += 1;
    return fee;
}

static decimal BaseFee(int age) => age < 6 ? 0 : age < 18 ? 5 : 9;

Console.WriteLine(Fee(30, true, false));
