export type Role = 'customer' | 'admin';
export type AccountStatus = 'pending' | 'approved' | 'rejected';
export type PaymentMethod = 'cash' | 'bank' | 'card';
export type FulfilmentMethod = 'pickup' | 'transport';
export type OrderStatus =
  | 'Pending confirmation'
  | 'Confirmed'
  | 'Awaiting payment'
  | 'Processing'
  | 'Ready for pickup'
  | 'Out for delivery'
  | 'Completed'
  | 'Cancelled';
export type PricingSlab = {
  minQuantity: number;
  maxQuantity?: number;
  type: 'percentage' | 'fixed';
  value: number;
};
export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  image: string;
  price: number;
  stock: number;
  moq: number;
  unit: string;
  packSize: string;
  slabs: PricingSlab[];
  featured?: boolean;
};
export type CartLine = { productId: string; quantity: number };
export type Business = {
  id: string;
  contactName: string;
  businessName: string;
  brNumber: string;
  email: string;
  phone: string;
  address: string;
  status: AccountStatus;
  role: Role;
};
export type Warehouse = { id: string; name: string; address: string; hours: string };
export type Order = {
  id: string;
  reference: string;
  createdAt: string;
  items: CartLine[];
  fulfilment: FulfilmentMethod;
  warehouseId?: string;
  deliveryAddress?: string;
  deliveryDate: string;
  paymentMethod: PaymentMethod;
  subtotal: number;
  transport: number;
  surcharge: number;
  total: number;
  status: OrderStatus;
};
