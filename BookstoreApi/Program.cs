using Microsoft.Data.Sqlite;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:5174").AllowAnyHeader().AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors();

app.MapGet("/api/books", () =>
{
    var dbPath = Path.Combine(AppContext.BaseDirectory, "Bookstore.sqlite");
    var books = new List<Book>();

    using var connection = new SqliteConnection($"Data Source={dbPath}");
    connection.Open();

    var command = connection.CreateCommand();
    command.CommandText = "SELECT BookID, Title, Author, Publisher, ISBN, Classification, Category, PageCount, Price FROM Books";

    using var reader = command.ExecuteReader();
    while (reader.Read())
    {
        books.Add(new Book(
            reader.GetInt32(0),
            reader.GetString(1),
            reader.GetString(2),
            reader.GetString(3),
            reader.GetString(4),
            reader.GetString(5),
            reader.GetString(6),
            reader.GetInt32(7),
            reader.GetDouble(8)
        ));
    }

    return Results.Ok(books);
});

app.MapGet("/api/categories", () =>
{
    var dbPath = Path.Combine(AppContext.BaseDirectory, "Bookstore.sqlite");
    var categories = new List<string>();

    using var connection = new SqliteConnection($"Data Source={dbPath}");
    connection.Open();

    var command = connection.CreateCommand();
    command.CommandText = "SELECT DISTINCT Category FROM Books ORDER BY Category";

    using var reader = command.ExecuteReader();
    while (reader.Read())
    {
        categories.Add(reader.GetString(0));
    }

    return Results.Ok(categories);
});

app.Run();

record Book(
    int BookID,
    string Title,
    string Author,
    string Publisher,
    string ISBN,
    string Classification,
    string Category,
    int PageCount,
    double Price
);
