import type { Meta, StoryObj } from '@storybook/react';
import { PricingTierTable } from '../../organisms';

const tiers = [
	{ upTo: 10000, unitPrice: 0.02 },
	{ upTo: 50000, unitPrice: 0.015 },
	{ upTo: null, unitPrice: 0.01, flatFee: 99 },
];

const meta = {
	title: 'FlexPrice/Organisms/PricingTierTable',
	component: PricingTierTable,
	args: {
		tiers,
		mode: 'graduated',
		currency: 'USD',
	},
	argTypes: {
		tiers: { control: 'object' },
		mode: { control: 'select', options: ['volume', 'graduated'] },
		currency: { control: 'text' },
	},
} satisfies Meta<typeof PricingTierTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: (args) => (
		<div className='grid gap-6'>
			<PricingTierTable {...args} mode='graduated' />
			<PricingTierTable {...args} mode='volume' />
		</div>
	),
};
