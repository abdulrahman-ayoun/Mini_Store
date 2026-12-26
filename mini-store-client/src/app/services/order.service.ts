import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { api } from "./api";
import { Order, Receipt } from "../models/order";
@Injectable({ providedIn: "root" })
export class OrderService {
  private http = inject(HttpClient);
  place(order: Order) {
    return this.http.post<Receipt>(api + "orders", order);
  }
}
