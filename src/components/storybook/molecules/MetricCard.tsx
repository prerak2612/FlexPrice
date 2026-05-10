import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MetricCardProps {
	label: string;
	value: string;
	trend?: string;
	trendDirection?: 'up' | 'down' | 'neutral';
	helperText?: string;
}

/**
 * MetricCard presents a single dashboard KPI with optional trend context.
 * It is intended for revenue, usage, invoice, and customer overview grids.
 */
export function MetricCard({ label, value, trend, trendDirection = 'neutral', helperText }: MetricCardProps) {
	const positive = trendDirection === 'up';
	const negative = trendDirection === 'down';
	const TrendIcon = positive ? ArrowUpRight : ArrowDownRight;

	return (
		<section className='min-h-[132px] rounded-[8px] border border-border bg-white p-4 shadow-sm transition-shadow hover:shadow-md'>
			<div className='text-sm font-medium text-muted-foreground'>{label}</div>
			<div className='mt-2 flex items-end justify-between gap-3'>
				<div className='break-words text-2xl font-semibold tracking-normal'>{value}</div>
				{trend ? (
					<div
						className={cn(
							'inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium',
							positive && 'bg-emerald-50 text-emerald-700',
							negative && 'bg-red-50 text-red-700',
							trendDirection === 'neutral' && 'bg-zinc-50 text-zinc-700',
						)}>
						{trendDirection !== 'neutral' ? <TrendIcon className='h-3.5 w-3.5' /> : null}
						{trend}
					</div>
				) : null}
			</div>
			{helperText ? <p className='mt-2 text-xs text-muted-foreground'>{helperText}</p> : null}
		</section>
	);
}
