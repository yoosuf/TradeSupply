import { describe, expect, it } from 'vitest';
import { mergeCartLines } from './cart';

describe('cart line merging', () => {
  it('adds reordered quantities to existing lines', () => {
    expect(
      mergeCartLines(
        [{ productId: 'p-1', quantity: 5 }],
        [
          { productId: 'p-1', quantity: 3 },
          { productId: 'p-2', quantity: 2 },
        ],
      ),
    ).toEqual([
      { productId: 'p-1', quantity: 8 },
      { productId: 'p-2', quantity: 2 },
    ]);
  });
});
