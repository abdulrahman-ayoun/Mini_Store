using MiniStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace MiniStore.Api.Data;

public class MiniStoreDbContext(DbContextOptions<MiniStoreDbContext> options) : DbContext(options)
{
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<Product>().Property(x => x.Price).HasPrecision(12,2);
        model.Entity<OrderItem>().Property(x => x.Price).HasPrecision(12,2);
        model.Entity<Order>().HasMany(x => x.Items).WithOne().HasForeignKey(x => x.OrderId);
        model.Entity<OrderItem>().HasOne<Product>().WithMany().HasForeignKey(x => x.ProductId)
            .OnDelete(DeleteBehavior.Restrict);
        model.Entity<Product>().HasData(
            new Product { Id=1, Name="Arc Headphones", Description="Soft ear cushions and a foldable band.", Price=49, ImageUrl="/audio.svg" },
            new Product { Id=2, Name="Pebble Mouse", Description="A silent, pocket-sized wireless mouse.", Price=15, ImageUrl="/mouse.svg" },
            new Product { Id=3, Name="Tempo Watch", Description="A bright display and soft silicone strap.", Price=65, ImageUrl="/watch.svg" },
            new Product { Id=4, Name="Type 68 Keyboard", Description="Compact keys with a tactile feel.", Price=39, ImageUrl="/keys.svg" },
            new Product { Id=5, Name="Dot Speaker", Description="Portable sound with a woven grille.", Price=25, ImageUrl="/speaker.svg" },
            new Product { Id=6, Name="Air 14 Laptop", Description="A lightweight 14-inch everyday laptop.", Price=445, ImageUrl="/laptop.svg" });
    }
}
