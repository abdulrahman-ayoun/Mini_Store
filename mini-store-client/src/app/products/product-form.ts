import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators as V,
} from "@angular/forms";
import { ProductService } from "../services/product.service";
import { CartService } from "../services/cart.service";
@Component({
  imports: [ReactiveFormsModule, RouterLink],
  template: ` <section class="narrow">
    <a routerLink="/products">← Products</a>
    <h1>{{ editing ? "Edit" : "Add" }} product</h1>
    @if (error()) {
      <p role="alert">Something went wrong.</p>
    }
    @if (ready()) {
      <form [formGroup]="form" (ngSubmit)="save()">
        @for (f of fields; track f.key) {
          <label
            >{{ f.label }}
            @if (f.key === "description") {
              <textarea rows="3" formControlName="description"></textarea>
            } @else {
              <input
                [type]="f.key === 'price' ? 'number' : 'text'"
                step="0.01"
                [formControlName]="f.key"
              />
            }
            @if (form.controls[f.key].touched && form.controls[f.key].invalid) {
              <small>{{ f.message }}</small>
            }
          </label>
        }
        <button [disabled]="busy()">Save product</button>
      </form>
    }
  </section>`,
})
export class ProductForm {
  route = inject(ActivatedRoute).snapshot;
  editing = this.route.paramMap.has("id");
  id = Number(this.route.paramMap.get("id"));
  router = inject(Router);
  service = inject(ProductService);
  cart = inject(CartService);
  ready = signal(!this.editing);
  error = signal(false);
  busy = signal(false);
  fields = [
    {
      key: "name",
      label: "Name",
      message: "Enter a name up to 100 characters.",
    },
    {
      key: "description",
      label: "Description",
      message: "Enter a description up to 500 characters.",
    },
    {
      key: "price",
      label: "Price (JD)",
      message: "Enter a positive price with up to two decimal places.",
    },
    {
      key: "imageUrl",
      label: "Image URL (optional)",
      message: "Use an HTTP or HTTPS link or a local path.",
    },
  ] as const;
  form = inject(FormBuilder).nonNullable.group({
    name: ["", [V.required, V.pattern(/\S/), V.maxLength(100)]],
    description: ["", [V.required, V.pattern(/\S/), V.maxLength(500)]],
    price: [
      0,
      [
        V.required,
        V.min(0.01),
        V.max(9999999.99),
        V.pattern(/^\d+(\.\d{1,2})?$/),
      ],
    ],
    imageUrl: ["", [V.maxLength(2048), V.pattern(/^(https?:\/\/|\/)\S+$/i)]],
  });
  constructor() {
    if (this.editing)
      this.service.get(this.id).subscribe({
        next: (p) => {
          this.form.patchValue(p);
          this.ready.set(true);
        },
        error: () => this.error.set(true),
      });
  }
  save() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.busy()) return;
    const data = this.form.getRawValue();
    this.busy.set(true);
    (this.editing
      ? this.service.update(this.id, data)
      : this.service.create(data)
    ).subscribe({
      next: (p) => {
        this.cart.refresh(p);
        this.router.navigateByUrl("/products");
      },
      error: () => {
        this.busy.set(false);
        this.error.set(true);
      },
    });
  }
}
