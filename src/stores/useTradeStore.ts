import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products as initialProducts, warehouses } from '../mocks/data';
import type { Business, CartLine, FulfilmentMethod, Order, PaymentMethod, Product } from '../types';
import { cartTotals } from '../services/pricing';
import { getTransportCharge } from '../services/transport';
import { mergeCartLines } from '../services/cart';

type State = {
  user: Business | null;
  products: Product[];
  cart: CartLine[];
  orders: Order[];
  fulfilment: FulfilmentMethod;
  payment: PaymentMethod;
  warehouseId: string;
  deliveryAddress: string;
  login: (user: Business) => void;
  logout: () => void;
  addToCart: (productId: string, quantity: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  reorder: (orderId: string) => void;
  updateProductPrice: (productId: string, price: number) => void;
  setFulfilment: (value: FulfilmentMethod) => void;
  setPayment: (value: PaymentMethod) => void;
  setWarehouse: (value: string) => void;
  setDeliveryAddress: (value: string) => void;
  placeOrder: () => Order | null;
  reset: () => void;
};
const empty = {
  user: null,
  products: initialProducts,
  cart: [],
  orders: [],
  fulfilment: 'pickup' as FulfilmentMethod,
  payment: 'cash' as PaymentMethod,
  warehouseId: warehouses[0].id,
  deliveryAddress: '',
};
export const useTradeStore = create<State>()(
  persist(
    (set, get) => ({
      ...empty,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      addToCart: (productId, quantity) =>
        set((s) => ({
          cart: s.cart.some((line) => line.productId === productId)
            ? s.cart.map((line) =>
                line.productId === productId
                  ? { ...line, quantity: line.quantity + quantity }
                  : line,
              )
            : [...s.cart, { productId, quantity }],
        })),
      updateQuantity: (productId, quantity) =>
        set((s) => ({
          cart: s.cart.map((line) => (line.productId === productId ? { ...line, quantity } : line)),
        })),
      removeFromCart: (productId) =>
        set((s) => ({ cart: s.cart.filter((line) => line.productId !== productId) })),
      reorder: (orderId) =>
        set((s) => {
          const order = s.orders.find((item) => item.id === orderId);
          return order ? { cart: mergeCartLines(s.cart, order.items) } : s;
        }),
      updateProductPrice: (productId, price) =>
        set((s) => ({
          products: s.products.map((p) =>
            p.id === productId ? { ...p, price: Math.max(0, Math.round(price)) } : p,
          ),
        })),
      setFulfilment: (fulfilment) => set({ fulfilment }),
      setPayment: (payment) => set({ payment }),
      setWarehouse: (warehouseId) => set({ warehouseId }),
      setDeliveryAddress: (deliveryAddress) => set({ deliveryAddress }),
      placeOrder: () => {
        const s = get();
        if (!s.cart.length) return null;
        const items = s.cart.map((line) => ({
          product: s.products.find((p) => p.id === line.productId)!,
          quantity: line.quantity,
        }));
        const transport =
          s.fulfilment === 'transport'
            ? getTransportCharge(items.reduce((sum, item) => sum + item.quantity, 0))
            : 0;
        const t = cartTotals(items, transport, s.payment === 'card');
        const order: Order = {
          id: `order-${Date.now()}`,
          reference: `TS-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`,
          createdAt: new Date().toISOString(),
          items: s.cart,
          fulfilment: s.fulfilment,
          warehouseId: s.fulfilment === 'pickup' ? s.warehouseId : undefined,
          deliveryAddress: s.fulfilment === 'transport' ? s.deliveryAddress : undefined,
          deliveryDate: '2026-12-22',
          paymentMethod: s.payment,
          subtotal: t.merchandise,
          transport: t.transport,
          surcharge: t.surcharge,
          total: t.total,
          status: s.payment === 'cash' ? 'Ready for pickup' : 'Awaiting payment',
        };
        set({ orders: [order, ...s.orders], cart: [] });
        return order;
      },
      reset: () => set(empty),
    }),
    { name: 'tradesupply-demo', version: 1 },
  ),
);
