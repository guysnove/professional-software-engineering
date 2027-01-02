using System.ComponentModel.DataAnnotations;

namespace TaskFlow.Models;

// Book 2, chapter 20: no control characters in texts from outside. A line break in a title can forge a line in the log
// or in an e-mail. In notes, line breaks are fine.
[AttributeUsage(AttributeTargets.Property)]
public sealed class PlainTextAttribute : ValidationAttribute
{
    public bool LineBreaks { get; init; }

    public PlainTextAttribute() : base("This text contains characters that cannot be shown.") { }

    public override bool IsValid(object? value) =>
        value is not string text || !text.Any(c => char.IsControl(c) && !(LineBreaks && c is ('\r' or '\n' or '\t')));
}
