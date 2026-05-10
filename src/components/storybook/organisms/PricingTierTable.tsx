import { formatCurrency, type PricingTier } from '../utils';

export interface PricingTierTableProps {
	tiers: PricingTier[];
	mode?: 'volume' | 'graduated';
	currency?: string;
}

/**
 * PricingTierTable documents volume and graduated billing tiers in a readable
 * customer-facing table, including open-ended final tiers and optional flat fees.
 */
export function PricingTierTable({ tiers, mode = 'graduated', currency = 'USD' }: PricingTierTableProps) {
	let previousLimit = 0;

	return (
		<div className='overflow-hidden rounded-[8px] border border-border bg-white shadow-sm'>
			<div className='border-b border-border px-4 py-3'>
				<div className='text-sm font-semibold'>{mode === 'graduated' ? 'Graduated pricing' : 'Volume pricing'}</div>
				<div className='text-xs text-muted-foreground'>Prices are shown per metered unit.</div>
			</div>
			<div className='overflow-x-auto'>
				<table className='min-w-[640px] w-full text-sm'>
					<thead className='bg-muted/40 text-left text-xs uppercase text-muted-foreground'>
						<tr>
							<th className='px-4 py-3 font-semibold'>Tier</th>
							<th className='px-4 py-3 font-semibold'>Range</th>
							<th className='px-4 py-3 text-right font-semibold'>Unit price</th>
							<th className='px-4 py-3 text-right font-semibold'>Flat fee</th>
						</tr>
					</thead>
					<tbody>
						{tiers.map((tier, index) => {
							const from = previousLimit + 1;
							const to = tier.upTo ? tier.upTo.toLocaleString() : 'and above';
							previousLimit = tier.upTo ?? previousLimit;

							return (
								<tr key={`${tier.upTo ?? 'infinity'}-${tier.unitPrice}`} className='border-t border-border odd:bg-white even:bg-muted/10'>
									<td className='px-4 py-3 font-medium'>Tier {index + 1}</td>
									<td className='px-4 py-3 text-muted-foreground'>
										{from.toLocaleString()} - {to}
									</td>
									<td className='px-4 py-3 text-right'>{formatCurrency(tier.unitPrice, { currency, minimumFractionDigits: 2 })}</td>
									<td className='px-4 py-3 text-right'>{tier.flatFee ? formatCurrency(tier.flatFee, { currency }) : '-'}</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</div>
	);
}
