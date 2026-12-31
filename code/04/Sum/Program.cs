static int Total(int[] numbers)
{
    if (numbers.Length == 0) return 0;
    return numbers[0] + Total(numbers[1..]);
}

Console.WriteLine(Total([4, 5, 6]));
