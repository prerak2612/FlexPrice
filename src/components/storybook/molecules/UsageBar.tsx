import { cn } from '@/lib/utils';

export interface UsageBarProps {
	label: string;
	used: number;
	limit: number;
	unit?: string;
	variant?: 'default' | 'warning' | 'danger';
}

const barClasses = {
	default: 'bg-[#3293D9]',
	warning: 'bg-amber-500',
	danger: 'bg-red-500',
};

/**
 * UsageBar visualizes metered consumption against an entitlement. It includes
 * numeric context for customers reviewing usage-based billing limits.
 */
export function UsageBar({ label, used, limit, unit = 'units', variant = 'default' }: UsageBarProps) {
	const percentage = limit > 0 ? Math.min((used / limit) * 100, 100) : 0;

	return (
		<div className='w-full space-y-2'>
			<div className='flex items-center justify-between gap-3 text-sm'>
				<span className='font-medium'>{label}</span>
				<span className='text-muted-foreground'>
					{used.toLocaleString()} / {limit.toLocaleString()} {unit}
				</span>
			</div>
			<div className='h-2 overflow-hidden rounded-full bg-muted'>
				<div className={cn('h-full rounded-full transition-all', barClasses[variant])} style={{ width: `${percentage}%` }} />
			</div>
		</div>
	);
}
