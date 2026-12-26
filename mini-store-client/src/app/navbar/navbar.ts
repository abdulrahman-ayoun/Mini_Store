import { Component, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { CartService } from "../services/cart.service";
@Component({
  selector: "store-nav",
  imports: [RouterLink, RouterLinkActive],
  template: ` <header>
    <nav>
      <a class="brand" routerLink="/products"
        ><svg viewBox="0 0 40 40" width="40">
          <rect width="40" height="40" rx="12" fill="#ff623e" />
          <path
            d="M9 28V14l11 10 11-10v14M16 11h8"
            stroke="white"
            stroke-width="4"
            stroke-linejoin="round"
            fill="none"
          />
        </svg>
        Mini Store</a
      >
      <a
        routerLink="/products"
        routerLinkActive="active"
        [routerLinkActiveOptions]="{ exact: true }"
        >Products</a
      >
      <a routerLink="/products/new" routerLinkActive="active">+ Add product</a>
      <a routerLink="/cart" class="btn"
        ><svg
          viewBox="0 0 24 24"
          width="19"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
        >
          <path d="M4 8h16l1 13H3zM8 10V6a4 4 0 0 1 8 0v4" /></svg
        >Cart <b>{{ cart.count() }}</b></a
      >
    </nav>
  </header>`,
})
export class Navbar {
  cart = inject(CartService);
}
