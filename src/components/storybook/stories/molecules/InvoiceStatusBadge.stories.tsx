import type { Meta, StoryObj } from '@storybook/react';
import { InvoiceStatusBadge } from '../../molecules';

const meta = {
	title: 'FlexPrice/Molecules/InvoiceStatusBadge',
	component: InvoiceStatusBadge,
	args: {
		status: 'paid',
	},
	argTypes: {
		status: { control: 'select', options: ['paid', 'draft', 'void', 'overdue'] },
	},
} satisfies Meta<typeof InvoiceStatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: () => (
		<div className='flex flex-wrap gap-3'>
			<InvoiceStatusBadge status='paid' />
			<InvoiceStatusBadge status='draft' />
			<InvoiceStatusBadge status='void' />
			<InvoiceStatusBadge status='overdue' />
		</div>
	),
};
