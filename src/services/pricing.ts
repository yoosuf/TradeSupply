import type { PricingSlab, Product } from '../types';

export type PriceResult = {
  unitPrice: number;
  originalTotal: number;
  total: number;
  discount: number;
  slab: PricingSlab;
  nextSlab?: PricingSlab;
  unitsToNext?: number;
};
export function validateSlabs(slabs: PricingSlab[]): boolean {
  return slabs.every(
    (slab, i) =>
      (!slab.maxQuantity || slab.maxQuantity >= slab.minQuantity) &&
      (i === 0 || slab.minQuantity > (slabs[i - 1].maxQuantity ?? 0)),
  );
}
export function getPrice(product: Product, quantity: number, customerPrice?: number): PriceResult {
  if (!Number.isInteger(quantity) || quantity < product.moq)
    throw new Error(`Minimum order quantity is ${product.moq}`);
  if (quantity > product.stock) throw new Error(`Only ${product.stock} units are available`);
  const slab =
    [...product.slabs].reverse().find((item) => quantity >= item.minQuantity) ?? product.slabs[0];
  const base = customerPrice ?? product.price;
  const unitPrice = Math.round(
    slab.type === 'percentage' ? base * (1 - slab.value / 100) : Math.max(0, base - slab.value),
  );
  const originalTotal = base * quantity;
  const total = unitPrice * quantity;
  const nextSlab = product.slabs.find((item) => item.minQuantity > quantity);
  return {
    unitPrice,
    originalTotal,
    total,
    discount: originalTotal - total,
    slab,
    nextSlab,
    unitsToNext: nextSlab ? nextSlab.minQuantity - quantity : undefined,
  };
}
export function cartTotals(
  productLines: Array<{ product: Product; quantity: number }>,
  transport = 0,
  card = false,
) {
  const lines = productLines.map(({ product, quantity }) => ({
    product,
    quantity,
    pricing: getPrice(product, quantity),
  }));
  const merchandise = lines.reduce((sum, line) => sum + line.pricing.total, 0);
  const original = lines.reduce((sum, line) => sum + line.pricing.originalTotal, 0);
  const surcharge = card ? Math.round((merchandise + transport) * 0.035) : 0;
  return {
    lines,
    merchandise,
    original,
    discount: original - merchandise,
    transport,
    surcharge,
    total: merchandise + transport + surcharge,
  };
}
