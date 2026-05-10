import type { Meta, StoryObj } from '@storybook/react';
import { StatusChip } from '../../atoms';

const meta = {
	title: 'FlexPrice/Atoms/BadgeStatusChip',
	component: StatusChip,
	args: {
		label: 'Active',
		variant: 'success',
		withIcon: true,
	},
	argTypes: {
		label: { control: 'text' },
		variant: { control: 'select', options: ['neutral', 'success', 'warning', 'danger', 'info'] },
		withIcon: { control: 'boolean' },
	},
} satisfies Meta<typeof StatusChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: (args) => (
		<div className='flex flex-wrap gap-2'>
			<StatusChip {...args} label='Active' variant='success' />
			<StatusChip {...args} label='Draft' variant='warning' />
			<StatusChip {...args} label='Overdue' variant='danger' />
			<StatusChip {...args} label='Trialing' variant='info' />
			<StatusChip {...args} label='Archived' variant='neutral' />
		</div>
	),
};
