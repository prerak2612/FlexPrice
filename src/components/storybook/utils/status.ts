import type { StorybookStatusVariant } from '../atoms';

export type BillingStatus = 'active' | 'archived' | 'paid' | 'draft' | 'void' | 'overdue' | 'trialing' | 'canceled';

export interface StatusPresentation {
	label: string;
	variant: StorybookStatusVariant;
}

const statusMap: Record<BillingStatus, StatusPresentation> = {
	active: { label: 'Active', variant: 'success' },
	archived: { label: 'Archived', variant: 'neutral' },
	paid: { label: 'Paid', variant: 'success' },
	draft: { label: 'Draft', variant: 'warning' },
	void: { label: 'Void', variant: 'neutral' },
	overdue: { label: 'Overdue', variant: 'danger' },
	trialing: { label: 'Trialing', variant: 'info' },
	canceled: { label: 'Canceled', variant: 'danger' },
};

export function getStatusPresentation(status: BillingStatus | string): StatusPresentation {
	return statusMap[status as BillingStatus] ?? { label: humanizeStatus(status), variant: 'neutral' };
}

export function humanizeStatus(status: string) {
	return status
		.split(/[_-]/)
		.filter(Boolean)
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');
}
