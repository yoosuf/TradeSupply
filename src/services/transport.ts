export type TransportTier = {
  minQuantity: number;
  maxQuantity?: number;
  charge: number;
};

export const transportTiers: TransportTier[] = [
  { minQuantity: 1, maxQuantity: 9, charge: 2000 },
  { minQuantity: 10, maxQuantity: 24, charge: 2500 },
  { minQuantity: 25, maxQuantity: 49, charge: 3500 },
  { minQuantity: 50, charge: 5000 },
];

export function validateTransportTiers(tiers: TransportTier[]): boolean {
  return tiers.every(
    (tier, index) =>
      Number.isInteger(tier.minQuantity) &&
      tier.minQuantity > 0 &&
      Number.isInteger(tier.charge) &&
      tier.charge >= 0 &&
      (!tier.maxQuantity || tier.maxQuantity >= tier.minQuantity) &&
      (index === 0 || tier.minQuantity > (tiers[index - 1].maxQuantity ?? 0)),
  );
}

export function getTransportTier(quantity: number, tiers: TransportTier[] = transportTiers) {
  if (!Number.isInteger(quantity) || quantity < 1) return undefined;
  return [...tiers].reverse().find((tier) => quantity >= tier.minQuantity);
}

export function getTransportCharge(quantity: number, tiers: TransportTier[] = transportTiers) {
  return getTransportTier(quantity, tiers)?.charge ?? 0;
}
