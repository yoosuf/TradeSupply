import { describe, expect, it } from 'vitest';
import { getTransportCharge, validateTransportTiers } from './transport';

describe('quantity-based transport pricing', () => {
  it('applies each configured quantity boundary', () => {
    expect(getTransportCharge(1)).toBe(2000);
    expect(getTransportCharge(9)).toBe(2000);
    expect(getTransportCharge(10)).toBe(2500);
    expect(getTransportCharge(24)).toBe(2500);
    expect(getTransportCharge(25)).toBe(3500);
    expect(getTransportCharge(49)).toBe(3500);
    expect(getTransportCharge(50)).toBe(5000);
  });

  it('returns no charge for pickup or invalid quantities', () => {
    expect(getTransportCharge(0)).toBe(0);
    expect(getTransportCharge(-1)).toBe(0);
    expect(getTransportCharge(1.5)).toBe(0);
  });

  it('rejects overlapping or invalid tiers', () => {
    expect(
      validateTransportTiers([
        { minQuantity: 1, maxQuantity: 20, charge: 2000 },
        { minQuantity: 15, charge: 3000 },
      ]),
    ).toBe(false);
    expect(validateTransportTiers([{ minQuantity: 0, charge: 2000 }])).toBe(false);
  });
});
