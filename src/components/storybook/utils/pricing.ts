export interface PricingTier {
	upTo: number | null;
	unitPrice: number;
	flatFee?: number;
}

export type TierPricingMode = 'volume' | 'graduated';

export function calculateTierPrice(quantity: number, tiers: PricingTier[], mode: TierPricingMode = 'graduated') {
	if (quantity <= 0 || tiers.length === 0) {
		return 0;
	}

	if (mode === 'volume') {
		const tier = tiers.find((item) => item.upTo === null || quantity <= item.upTo) ?? tiers[tiers.length - 1];
		return quantity * tier.unitPrice + (tier.flatFee ?? 0);
	}

	let total = 0;
	let previousLimit = 0;

	for (const tier of tiers) {
		const tierLimit = tier.upTo ?? quantity;
		const billableUnits = Math.max(Math.min(quantity, tierLimit) - previousLimit, 0);
		total += billableUnits * tier.unitPrice + (billableUnits > 0 ? (tier.flatFee ?? 0) : 0);
		previousLimit = tierLimit;

		if (quantity <= tierLimit) {
			break;
		}
	}

	return total;
}
