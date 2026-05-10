import { describe, expect, it } from 'vitest';
import { calculateTierPrice, formatCurrency, getStatusPresentation } from './index';

describe('storybook utility functions', () => {
	it('formats currency with locale-aware symbols', () => {
		expect(formatCurrency(1284.5)).toBe('$1,284.5');
		expect(formatCurrency(1284.5, { currency: 'EUR', locale: 'de-DE', minimumFractionDigits: 2 })).toBe('1.284,50\u00a0€');
	});

	it('maps billing statuses to labels and variants', () => {
		expect(getStatusPresentation('paid')).toEqual({ label: 'Paid', variant: 'success' });
		expect(getStatusPresentation('overdue')).toEqual({ label: 'Overdue', variant: 'danger' });
		expect(getStatusPresentation('custom_status')).toEqual({ label: 'Custom Status', variant: 'neutral' });
	});

	it('calculates graduated and volume tier pricing', () => {
		const tiers = [
			{ upTo: 10, unitPrice: 2 },
			{ upTo: 20, unitPrice: 1 },
			{ upTo: null, unitPrice: 0.5 },
		];

		expect(calculateTierPrice(15, tiers, 'graduated')).toBe(25);
		expect(calculateTierPrice(15, tiers, 'volume')).toBe(15);
	});
});
