import { describe, expect, it } from 'vitest';
import { getPrice, cartTotals, validateSlabs } from './pricing';
import { products } from '../mocks/data';
const product = { ...products[0], moq: 1, stock: 150 };
describe('wholesale pricing', () => {
  it('applies every slab boundary', () => {
    expect(getPrice(product, 1).unitPrice).toBe(product.price);
    expect(getPrice(product, 10).unitPrice).toBe(Math.round(product.price * 0.95));
    expect(getPrice(product, 25).unitPrice).toBe(Math.round(product.price * 0.92));
    expect(getPrice(product, 50).unitPrice).toBe(Math.round(product.price * 0.88));
    expect(getPrice(product, 100).unitPrice).toBe(Math.round(product.price * 0.85));
  });
  it('reports the next tier and savings', () => {
    const result = getPrice(product, 8);
    expect(result.unitsToNext).toBe(2);
    expect(result.discount).toBe(0);
    expect(getPrice(product, 50).discount).toBeGreaterThan(0);
  });
  it('rejects invalid quantities and overlapping slabs', () => {
    expect(() => getPrice(product, product.moq - 1)).toThrow(/minimum/i);
    expect(
      validateSlabs([
        { minQuantity: 1, maxQuantity: 20, type: 'percentage', value: 0 },
        { minQuantity: 15, type: 'percentage', value: 5 },
      ]),
    ).toBe(false);
  });
  it('calculates card surcharge after transport', () => {
    const totals = cartTotals([{ product, quantity: 10 }], 2000, true);
    expect(totals.surcharge).toBe(Math.round((totals.merchandise + 2000) * 0.035));
    expect(totals.total).toBe(totals.merchandise + 2000 + totals.surcharge);
  });
  it('supports customer-specific base pricing', () => {
    expect(getPrice(product, 1, 10000).unitPrice).toBe(10000);
  });
});
