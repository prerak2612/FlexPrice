import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { DateRangePicker } from '../../molecules';

const meta = {
	title: 'FlexPrice/Molecules/DateRangePicker',
	component: DateRangePicker,
	args: {
		label: 'Invoice date',
		value: { from: '2026-05-01', to: '2026-05-10' },
		onChange: fn(),
	},
	argTypes: {
		label: { control: 'text' },
		value: { control: 'object' },
	},
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.clear(canvas.getByLabelText(/from/i));
		await userEvent.type(canvas.getByLabelText(/from/i), '2026-05-03');
		await expect(args.onChange).toHaveBeenCalled();
	},
};

export const Variants: Story = {
	render: (args) => (
		<div className='grid max-w-xl gap-4'>
			<DateRangePicker {...args} />
			<DateRangePicker {...args} label='Usage period' value={{}} />
		</div>
	),
};
