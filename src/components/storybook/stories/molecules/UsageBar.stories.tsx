import type { Meta, StoryObj } from '@storybook/react';
import { UsageBar } from '../../molecules';

const meta = {
	title: 'FlexPrice/Molecules/UsageBarMeterProgress',
	component: UsageBar,
	args: {
		label: 'API calls',
		used: 74200,
		limit: 100000,
		unit: 'events',
		variant: 'default',
	},
	argTypes: {
		label: { control: 'text' },
		used: { control: 'number' },
		limit: { control: 'number' },
		unit: { control: 'text' },
		variant: { control: 'select', options: ['default', 'warning', 'danger'] },
	},
} satisfies Meta<typeof UsageBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: (args) => (
		<div className='grid max-w-2xl gap-5'>
			<UsageBar {...args} used={42000} variant='default' />
			<UsageBar {...args} label='Storage' used={820} limit={1000} unit='GB' variant='warning' />
			<UsageBar {...args} label='Credits consumed' used={1150} limit={1000} unit='credits' variant='danger' />
		</div>
	),
};
