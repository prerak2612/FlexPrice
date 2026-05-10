import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { HelpCircle } from 'lucide-react';
import { StorybookTooltip } from '../../atoms';

const meta = {
	title: 'FlexPrice/Atoms/Tooltip',
	component: StorybookTooltip,
	args: {
		content: 'Metered events are aggregated before invoice finalization.',
		delayDuration: 100,
		children: (
			<button type='button' className='inline-flex items-center gap-2 rounded-[6px] border border-border px-3 py-2 text-sm'>
				Usage policy <HelpCircle className='h-4 w-4' />
			</button>
		),
	},
	argTypes: {
		content: { control: 'text' },
		delayDuration: { control: 'number' },
	},
} satisfies Meta<typeof StorybookTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.hover(canvas.getByRole('button', { name: /usage policy/i }));
		await waitFor(() => expect(within(document.body).getByText(/metered events/i)).toBeInTheDocument());
	},
};

export const Variants: Story = {
	render: (args) => (
		<div className='flex gap-3'>
			<StorybookTooltip {...args} content='Appears quickly' delayDuration={50}>
				<button className='rounded-[6px] border px-3 py-2 text-sm'>Fast tooltip</button>
			</StorybookTooltip>
			<StorybookTooltip {...args} content='Appears after a longer hover' delayDuration={500}>
				<button className='rounded-[6px] border px-3 py-2 text-sm'>Delayed tooltip</button>
			</StorybookTooltip>
		</div>
	),
};
