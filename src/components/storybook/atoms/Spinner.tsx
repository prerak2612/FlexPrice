import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface LoadingStateProps {
	label?: string;
	size?: 'sm' | 'md' | 'lg';
	centered?: boolean;
}

const spinnerSizes = {
	sm: 'h-4 w-4',
	md: 'h-5 w-5',
	lg: 'h-7 w-7',
};

/**
 * LoadingState combines an accessible spinner with optional status text. Use it
 * for table refreshes, form submissions, and compact loading placeholders.
 */
export function LoadingState({ label = 'Loading', size = 'md', centered = false }: LoadingStateProps) {
	return (
		<div
			className={cn('flex items-center gap-2 text-sm text-muted-foreground', centered && 'justify-center py-8')}
			role='status'
			aria-live='polite'>
			<Loader2 className={cn('animate-spin', spinnerSizes[size])} aria-hidden='true' />
			<span>{label}</span>
		</div>
	);
}
