import { Component, inject, signal } from "@angular/core";
import { DecimalPipe } from "@angular/common";
import { RouterLink } from "@angular/router";
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators as V,
} from "@angular/forms";
import { CartService } from "../services/cart.service";
import { OrderService } from "../services/order.service";
import { Receipt } from "../models/order";
@Component({
  imports: [ReactiveFormsModule, RouterLink, DecimalPipe],
  template: ` <section class="narrow">
    @if (receipt(); as r) {
      <article class="pad">
        <h2>Order created successfully.</h2>
        <p>Order #{{ r.id }} · {{ r.totalAmount | number: "1.2-2" }} JD</p>
        <a routerLink="/products">Back to products →</a>
      </article>
    } @else if (!cart.count()) {
      <p>Your cart is empty.</p>
      <a routerLink="/products">View products</a>
    } @else {
      <a routerLink="/cart">← Cart</a>
      <h1>Checkout</h1>
      <form [formGroup]="form" (ngSubmit)="submit()">
        @for (f of fields; track f.key) {
          <label
            >{{ f.label
            }}<input
              [formControlName]="f.key"
              [type]="f.key === 'phone' ? 'tel' : 'text'"
              [maxlength]="f.max"
            />
            @if (form.controls[f.key].touched && form.controls[f.key].invalid) {
              <small>{{ f.label }} is required.</small>
            }
          </label>
        }
        @for (x of cart.items(); track x.product.id) {
          <div class="line">
            {{ x.product.name }} × {{ x.quantity
            }}<strong
              >{{ x.quantity * x.product.price | number: "1.2-2" }} JD</strong
            >
          </div>
        }
        <div class="line total">
          Total <strong>{{ cart.total() | number: "1.2-2" }} JD</strong>
        </div>
        @if (error()) {
          <p role="alert">
            Something went wrong. Check your cart and try again.
          </p>
        }
        <button [disabled]="sending()">
          {{ sending() ? "Placing order…" : "Place order" }}
        </button>
      </form>
    }
  </section>`,
})
export class Checkout {
  cart = inject(CartService);
  orders = inject(OrderService);
  receipt = signal<Receipt | null>(null);
  error = signal(false);
  sending = signal(false);
  fields = [
    { key: "customerName", label: "Customer name", max: 100 },
    { key: "phone", label: "Phone", max: 40 },
    { key: "address", label: "Address", max: 500 },
  ] as const;
  rules = [V.required, V.pattern(/\S/)];
  form = inject(FormBuilder).nonNullable.group({
    customerName: ["", this.rules],
    phone: ["", this.rules],
    address: ["", this.rules],
  });
  submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.sending() || !this.cart.count()) return;
    this.error.set(false);
    this.sending.set(true);
    const items = this.cart
      .items()
      .map((x) => ({ productId: x.product.id, quantity: x.quantity }));
    this.orders.place({ ...this.form.getRawValue(), items }).subscribe({
      next: (r) => {
        this.receipt.set(r);
        this.cart.clear();
      },
      error: () => {
        this.sending.set(false);
        this.error.set(true);
      },
    });
  }
}
