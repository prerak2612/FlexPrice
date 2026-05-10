import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { EmptyState } from '../../organisms';

const meta = {
	title: 'FlexPrice/Organisms/EmptyState',
	component: EmptyState,
	args: {
		headline: 'No pricing plans yet',
		subtext: 'Create your first usage-based pricing plan to start billing customers.',
		ctaLabel: 'Create plan',
		onCtaClick: fn(),
	},
	argTypes: {
		headline: { control: 'text' },
		subtext: { control: 'text' },
		ctaLabel: { control: 'text' },
	},
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('button', { name: /create plan/i }));
		await expect(args.onCtaClick).toHaveBeenCalled();
	},
};

export const Variants: Story = {
	render: (args) => (
		<div className='grid gap-6'>
			<EmptyState {...args} />
			<EmptyState
				{...args}
				headline='No invoices match these filters'
				subtext='Clear filters or broaden the date range to find more invoices.'
				ctaLabel='Reset filters'
			/>
		</div>
	),
};
