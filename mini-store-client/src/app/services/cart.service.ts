import { Injectable, computed, signal } from "@angular/core";
import { Product, CartLine } from "../models/product";
@Injectable({ providedIn: "root" })
export class CartService {
  private lines = signal<CartLine[]>([]);
  items = this.lines.asReadonly();
  count = computed(() => this.items().reduce((n, x) => n + x.quantity, 0));
  total = computed(
    () =>
      this.items().reduce(
        (n, x) => n + Math.round(x.product.price * 100) * x.quantity,
        0,
      ) / 100,
  );
  add(product: Product) {
    const line = this.items().find((x) => x.product.id === product.id);
    if (line) this.change(product.id, 1);
    else this.lines.update((rows) => [...rows, { product, quantity: 1 }]);
  }
  change(id: number, delta: number) {
    this.lines.update((rows) =>
      rows.map((x) =>
        x.product.id === id
          ? { ...x, quantity: Math.max(1, Math.min(999, x.quantity + delta)) }
          : x,
      ),
    );
  }
  refresh(product: Product) {
    this.lines.update((rows) =>
      rows.map((x) => (x.product.id === product.id ? { ...x, product } : x)),
    );
  }
  remove(id: number) {
    this.lines.update((rows) => rows.filter((x) => x.product.id !== id));
  }
  clear() {
    this.lines.set([]);
  }
}
