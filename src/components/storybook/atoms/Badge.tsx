import { CheckCircle2, CircleDashed, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export type StorybookStatusVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface StatusChipProps {
	label: string;
	variant?: StorybookStatusVariant;
	withIcon?: boolean;
	className?: string;
}

const chipClasses: Record<StorybookStatusVariant, string> = {
	neutral: 'border-zinc-200 bg-zinc-50 text-zinc-700',
	success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
	warning: 'border-amber-200 bg-amber-50 text-amber-700',
	danger: 'border-red-200 bg-red-50 text-red-700',
	info: 'border-sky-200 bg-sky-50 text-sky-700',
};

const chipIcons: Record<StorybookStatusVariant, typeof CheckCircle2> = {
	neutral: CircleDashed,
	success: CheckCircle2,
	warning: CircleDashed,
	danger: XCircle,
	info: CircleDashed,
};

/**
 * StatusChip renders compact status metadata for billing objects such as plans,
 * invoices, and subscriptions. Use it when a table or card needs fast scanning
 * without taking over the surrounding layout.
 */
export function StatusChip({ label, variant = 'neutral', withIcon = true, className }: StatusChipProps) {
	const Icon = chipIcons[variant];

	return (
		<span
			className={cn(
				'inline-flex h-6 items-center gap-1 rounded-full border px-2 text-xs font-medium leading-none',
				chipClasses[variant],
				className,
			)}>
			{withIcon ? <Icon className='h-3.5 w-3.5' aria-hidden='true' /> : null}
			{label}
		</span>
	);
}
