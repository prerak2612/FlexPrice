import { FileCheck2, FileClock, FileX2 } from 'lucide-react';
import { StatusChip } from '../atoms';
import { getStatusPresentation } from '../utils';

export interface InvoiceStatusBadgeProps {
	status: 'paid' | 'draft' | 'void' | 'overdue' | string;
}

/**
 * InvoiceStatusBadge maps raw invoice status values into readable labels,
 * color variants, and billing-specific iconography.
 */
export function InvoiceStatusBadge({ status }: InvoiceStatusBadgeProps) {
	const presentation = getStatusPresentation(status);
	const Icon = status === 'paid' ? FileCheck2 : status === 'void' ? FileX2 : FileClock;

	return (
		<span className='inline-flex items-center gap-1.5'>
			<Icon className='h-3.5 w-3.5 text-muted-foreground' aria-hidden='true' />
			<StatusChip label={presentation.label} variant={presentation.variant} withIcon={false} />
		</span>
	);
}

export function InvoiceStatusIcon({ status }: InvoiceStatusBadgeProps) {
	const Icon = status === 'paid' ? FileCheck2 : status === 'void' ? FileX2 : FileClock;
	return <Icon className='h-3.5 w-3.5' aria-hidden='true' />;
}
