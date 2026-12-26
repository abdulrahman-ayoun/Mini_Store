import { Component, inject } from "@angular/core";
import { DecimalPipe } from "@angular/common";
import { RouterLink } from "@angular/router";
import { CartService } from "../services/cart.service";
@Component({
  imports: [RouterLink, DecimalPipe],
  template: ` <section class="basket">
    <a routerLink="/products">← Continue shopping</a>
    <h1>Cart</h1>
    @if (!cart.items().length) {
      <p>Your cart is empty.</p>
    } @else {
      <article class="pad">
        @for (line of cart.items(); track line.product.id) {
          @let p = line.product;
          <div class="line item">
            <div class="grow">
              <h2>{{ p.name }}</h2>
              <p>{{ p.price | number: "1.2-2" }} JD each</p>
            </div>
            <div class="qty">
              <button
                aria-label="Decrease quantity"
                [disabled]="line.quantity === 1"
                (click)="cart.change(p.id, -1)"
              >
                −</button
              >{{ line.quantity
              }}<button
                aria-label="Increase quantity"
                [disabled]="line.quantity === 999"
                (click)="cart.change(p.id, 1)"
              >
                +
              </button>
            </div>
            <strong>{{ p.price * line.quantity | number: "1.2-2" }} JD</strong>
            <button class="text" (click)="cart.remove(p.id)">Remove</button>
          </div>
        }
        <div class="line total">
          Total <strong>{{ cart.total() | number: "1.2-2" }} JD</strong>
        </div>
        <a class="btn" routerLink="/checkout">Checkout →</a>
      </article>
    }
  </section>`,
})
export class Cart {
  cart = inject(CartService);
}
