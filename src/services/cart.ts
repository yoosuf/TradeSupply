import type { CartLine } from '../types';

export function mergeCartLines(current: CartLine[], additions: CartLine[]): CartLine[] {
  const quantities = new Map(current.map((line) => [line.productId, line.quantity]));

  for (const line of additions) {
    quantities.set(line.productId, (quantities.get(line.productId) ?? 0) + line.quantity);
  }

  return [...quantities.entries()].map(([productId, quantity]) => ({ productId, quantity }));
}
