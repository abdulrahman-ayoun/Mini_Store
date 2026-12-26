using System.ComponentModel.DataAnnotations;
namespace MiniStore.Api.DTOs;
public class CreateProductDto
{
    [Required,MaxLength(100)] public string Name { get; set; } = "";
    [Required,MaxLength(500)] public string Description { get; set; } = "";
    [Range(typeof(decimal),"0.01","9999999.99")] public decimal Price { get; set; }
    [MaxLength(2048)] public string? ImageUrl { get; set; }
}
public class UpdateProductDto : CreateProductDto { }
public record ProductResponseDto(int Id, string Name, string Description, decimal Price, string ImageUrl);
