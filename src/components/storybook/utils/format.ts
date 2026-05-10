export interface CurrencyFormatOptions {
	currency?: string;
	locale?: string;
	maximumFractionDigits?: number;
	minimumFractionDigits?: number;
}

export function formatCurrency(value: number, options: CurrencyFormatOptions = {}) {
	const { currency = 'USD', locale = 'en-US', maximumFractionDigits = 2, minimumFractionDigits = 0 } = options;

	return new Intl.NumberFormat(locale, {
		style: 'currency',
		currency,
		maximumFractionDigits,
		minimumFractionDigits,
	}).format(value);
}
