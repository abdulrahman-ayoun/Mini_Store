import { Component } from "@angular/core";
import { Routes, RouterLink } from "@angular/router";
import { ProductList } from "./products/product-list";
import { ProductForm } from "./products/product-form";
import { Cart } from "./cart/cart";
import { Checkout } from "./checkout/checkout";
@Component({
  imports: [RouterLink],
  template:
    '<h1>Page not found</h1><a routerLink="/products">View products</a>',
})
class Missing {}
export const routes: Routes = [
  { path: "", pathMatch: "full", redirectTo: "products" },
  { path: "products", component: ProductList },
  { path: "products/new", component: ProductForm },
  { path: "products/:id/edit", component: ProductForm },
  { path: "cart", component: Cart },
  { path: "checkout", component: Checkout },
  { path: "**", component: Missing },
];
