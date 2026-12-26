using System.ComponentModel.DataAnnotations;
namespace MiniStore.Api.DTOs;
public class CreateOrderDto
{
    [Required,MaxLength(100)] public string CustomerName { get; set; } = "";
    [Required,MaxLength(40)] public string Phone { get; set; } = "";
    [Required,MaxLength(500)] public string Address { get; set; } = "";
    [Required,MinLength(1)] public List<ItemDto> Items { get; set; } = [];
}
public class ItemDto
{
    [Range(1,int.MaxValue)] public int ProductId { get; set; }
    [Range(1,999)] public int Quantity { get; set; }
}
public record OrderResponseDto(int Id, DateTime OrderDate, decimal TotalAmount);
