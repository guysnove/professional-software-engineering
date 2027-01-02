using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace TaskFlow.Api;

// Book 2, chapter 15: GET /api/tasks?done=false&page=2&pageSize=20. All of them are optional.
public class TaskQuery
{
    [FromQuery(Name = "done")]
    public bool? Done { get; set; }

    [FromQuery(Name = "page"), Range(1, int.MaxValue)]
    public int? Page { get; set; }

    [FromQuery(Name = "pageSize"), Range(1, 100)]
    public int? PageSize { get; set; }
}
