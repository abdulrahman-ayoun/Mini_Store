import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { api } from "./api";
import { Product, ProductInput } from "../models/product";
@Injectable({ providedIn: "root" })
export class ProductService {
  private http = inject(HttpClient);
  private url = api + "products";
  list(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }
  get(id: number) {
    return this.http.get<Product>(this.url + "/" + id);
  }
  create(data: ProductInput) {
    return this.http.post<Product>(this.url, data);
  }
  update(id: number, data: ProductInput) {
    return this.http.put<Product>(this.url + "/" + id, data);
  }
  remove(id: number) {
    return this.http.delete<void>(this.url + "/" + id);
  }
}
