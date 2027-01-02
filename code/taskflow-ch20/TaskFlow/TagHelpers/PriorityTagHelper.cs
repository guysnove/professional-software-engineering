using Microsoft.AspNetCore.Razor.TagHelpers;

namespace TaskFlow.TagHelpers;

// <priority value="High" />  becomes  <span class="priority priority-high">High</span>
// With chosen="Low" because="overdue", it also says why it is higher than chosen (book 2, chapter 19).
public class PriorityTagHelper : TagHelper
{
    public string? Value { get; set; }
    public string? Chosen { get; set; }
    public string? Because { get; set; }

    public override void Process(TagHelperContext context, TagHelperOutput output)
    {
        string text = Value ?? "Medium";
        output.TagName = "span";
        output.TagMode = TagMode.StartTagAndEndTag;
        output.Attributes.SetAttribute("class", $"priority priority-{text.ToLowerInvariant()}");
        output.Content.SetContent(text);
        if (string.IsNullOrEmpty(Because)) return;                                            // the page hands over null as an empty text
        string why = $"raised from {Chosen}: {Because}";
        output.Attributes.SetAttribute("title", why);                                       // for the mouse
        output.Content.AppendHtml(" <span aria-hidden=\"true\">↑</span><span class=\"visually-hidden\">, ");
        output.Content.Append(why);                                                         // for programs that read the page aloud
        output.Content.AppendHtml("</span>");
    }
}
