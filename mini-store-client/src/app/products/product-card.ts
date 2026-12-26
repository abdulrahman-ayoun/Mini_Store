import { Component, inject, input, output } from "@angular/core";
import { RouterLink } from "@angular/router";
import { DecimalPipe } from "@angular/common";
import { Product } from "../models/product";
import { CartService } from "../services/cart.service";
@Component({
  selector: "product-card",
  imports: [RouterLink, DecimalPipe],
  template: ` @let p = product();
    <article>
      <img
        [src]="p.imageUrl || '/box.svg'"
        [alt]="p.name"
        (error)="fallback($event)"
      />
      <div class="pad">
        <div class="line">
          <h2>{{ p.name }}</h2>
          <strong>{{ p.price | number: "1.2-2" }} JD</strong>
        </div>
        <p>{{ p.description }}</p>
        <div class="line controls">
          <button (click)="cart.add(p)">+ Add to cart</button>
          <a [routerLink]="['/products', p.id, 'edit']">Edit</a
          ><button class="text" (click)="deletion.emit(p)">Delete</button>
        </div>
      </div>
    </article>`,
})
export class ProductCard {
  product = input.required<Product>();
  deletion = output<Product>();
  cart = inject(CartService);
  fallback(e: Event) {
    const img = e.target as HTMLImageElement;
    if (!img.src.endsWith("/box.svg")) img.src = "/box.svg";
  }
}
