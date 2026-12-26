using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniStore.Api.Data;
using MiniStore.Api.DTOs;
using MiniStore.Api.Models;

namespace MiniStore.Api.Controllers;

[ApiController, Route("api/orders")]
public class OrdersController(MiniStoreDbContext db) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Create(CreateOrderDto input)
    {
        if(input.Items.Any(i=>i==null)) return BadRequest();
        var ids = input.Items.Select(i=>i.ProductId).Distinct().ToArray();
        if(ids.Length!=input.Items.Count) return BadRequest();
        var prices = await db.Products.Where(p=>ids.Contains(p.Id)).ToDictionaryAsync(p=>p.Id,p=>p.Price);
        if(prices.Count!=ids.Length) return BadRequest(new {message="A product is unavailable."});

        var order = new Order {
            CustomerName=input.CustomerName.Trim(), Phone=input.Phone.Trim(),
            Address=input.Address.Trim(), OrderDate=DateTime.UtcNow
        };
        // Use database prices and keep the price at checkout on each order line.
        foreach(var item in input.Items)
        {
            var price = prices[item.ProductId];
            order.Items.Add(new OrderItem {ProductId=item.ProductId,Quantity=item.Quantity,Price=price});
            order.TotalAmount += price*item.Quantity;
        }
        db.Orders.Add(order);
        try { await db.SaveChangesAsync(); }
        catch(DbUpdateException ex) when(ex.InnerException is Npgsql.PostgresException {SqlState:"23503"})
        { return Conflict(); }
        return StatusCode(201,new OrderResponseDto(order.Id,order.OrderDate,order.TotalAmount));
    }
}
