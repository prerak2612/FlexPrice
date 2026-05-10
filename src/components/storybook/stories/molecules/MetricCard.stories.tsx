import type { Meta, StoryObj } from '@storybook/react';
import { MetricCard } from '../../molecules';

const meta = {
	title: 'FlexPrice/Molecules/MetricCard',
	component: MetricCard,
	args: {
		label: 'Monthly recurring revenue',
		value: '$128,420',
		trend: '+12.4%',
		trendDirection: 'up',
		helperText: 'Compared with the previous billing period',
	},
	argTypes: {
		label: { control: 'text' },
		value: { control: 'text' },
		trend: { control: 'text' },
		trendDirection: { control: 'select', options: ['up', 'down', 'neutral'] },
		helperText: { control: 'text' },
	},
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: (args) => (
		<div className='grid gap-4 md:grid-cols-3'>
			<MetricCard {...args} />
			<MetricCard {...args} label='Failed payments' value='18' trend='-4.1%' trendDirection='down' />
			<MetricCard {...args} label='Active subscriptions' value='2,341' trend='Stable' trendDirection='neutral' />
		</div>
	),
};
