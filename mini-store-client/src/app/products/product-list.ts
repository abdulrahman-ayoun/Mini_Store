import { Component, inject, signal } from "@angular/core";
import { ProductCard } from "./product-card";
import { ProductService } from "../services/product.service";
import { CartService } from "../services/cart.service";
import { Product } from "../models/product";
@Component({
  imports: [ProductCard],
  template: ` <div class="heading">
      <h1>Products</h1>
      <span>{{ products().length }} items</span>
    </div>
    @if (error()) {
      <p role="alert">{{ error() }}</p>
    }
    @if (loading()) {
      <p>Loading products...</p>
    } @else if (!products().length && !error()) {
      <p>No products available.</p>
    }
    <div class="grid">
      @for (p of products(); track p.id) {
        <product-card [product]="p" (deletion)="remove($event)" />
      }
    </div>`,
})
export class ProductList {
  service = inject(ProductService);
  cart = inject(CartService);
  products = signal<Product[]>([]);
  loading = signal(true);
  error = signal("");
  constructor() {
    this.service.list().subscribe({
      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set("Something went wrong.");
      },
    });
  }
  remove(p: Product) {
    if (!confirm("Delete " + p.name + "?")) return;
    this.error.set("");
    this.service.remove(p.id).subscribe({
      next: () => {
        this.cart.remove(p.id);
        this.products.update((rows) => rows.filter((x) => x.id !== p.id));
      },
      error: (e) => {
        this.error.set(
          e.status === 409
            ? "This product belongs to a saved order and cannot be deleted."
            : "Something went wrong.",
        );
        window.scrollTo(0, 0);
      },
    });
  }
}
