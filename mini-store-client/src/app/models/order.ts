export interface Order {
  customerName: string;
  phone: string;
  address: string;
  items: { productId: number; quantity: number }[];
}
export interface Receipt {
  id: number;
  orderDate: string;
  totalAmount: number;
}
