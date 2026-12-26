using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MiniStore.Api.Data;
using MiniStore.Api.DTOs;
using MiniStore.Api.Models;

namespace MiniStore.Api.Controllers;

[ApiController, Route("api/products")]
public class ProductsController(MiniStoreDbContext db) : ControllerBase
{
    static ProductResponseDto ToDto(Product p) => new(p.Id,p.Name,p.Description,p.Price,p.ImageUrl);
    static void Map(Product product, CreateProductDto input)
    {
        product.Name = input.Name.Trim();
        product.Description = input.Description.Trim();
        product.ImageUrl = input.ImageUrl?.Trim() ?? "";
        product.Price = input.Price;
    }

    [HttpGet]
    public async Task<IActionResult> All()
    {
        var products = await db.Products.AsNoTracking().OrderBy(p=>p.Id).ToListAsync();
        return Ok(products.Select(ToDto));
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> Get(int id)
    {
        var product = await db.Products.FindAsync(id);
        return product == null ? NotFound() : Ok(ToDto(product));
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateProductDto input)
    {
        if(decimal.Round(input.Price,2)!=input.Price) return BadRequest();
        var product = new Product();
        Map(product,input);
        db.Products.Add(product);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(Get),new {id=product.Id},ToDto(product));
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateProductDto input)
    {
        if(decimal.Round(input.Price,2)!=input.Price) return BadRequest();
        var product = await db.Products.FindAsync(id);
        if(product==null) return NotFound();
        Map(product,input);
        await db.SaveChangesAsync();
        return Ok(ToDto(product));
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var product = await db.Products.FindAsync(id);
        if(product==null) return NotFound();
        db.Products.Remove(product);
        try { await db.SaveChangesAsync(); }
        catch(DbUpdateException ex) when(ex.InnerException is Npgsql.PostgresException {SqlState:"23503"})
        { return Conflict(new { message="An order contains this product." }); }
        return NoContent();
    }
}
