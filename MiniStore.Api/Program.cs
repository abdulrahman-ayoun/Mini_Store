using Microsoft.EntityFrameworkCore;
using MiniStore.Api.Data;
using Npgsql;

var builder = WebApplication.CreateBuilder(args);
var connection = new NpgsqlConnectionStringBuilder(builder.Configuration.GetConnectionString("Store"));
connection.Password = Environment.GetEnvironmentVariable("MINISTORE_DB_PASSWORD") ?? connection.Password;
builder.Services.AddDbContext<MiniStoreDbContext>(options => options.UseNpgsql(connection.ConnectionString));
builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.WithOrigins(builder.Configuration["AngularOrigin"]!).AllowAnyMethod().AllowAnyHeader()));
builder.Services.AddProblemDetails();
var app = builder.Build();
app.UseExceptionHandler();
app.UseCors();
app.MapOpenApi();
app.MapControllers();
app.Run();
