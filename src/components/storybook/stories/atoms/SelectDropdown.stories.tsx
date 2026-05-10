import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { SelectDropdown } from '../../atoms';

const options = [
	{ label: 'All statuses', value: 'all' },
	{ label: 'Active', value: 'active' },
	{ label: 'Archived', value: 'archived' },
	{ label: 'Draft', value: 'draft' },
];

const meta = {
	title: 'FlexPrice/Atoms/SelectDropdown',
	component: SelectDropdown,
	args: {
		label: 'Status',
		placeholder: 'Choose status',
		options,
		searchable: true,
		onValueChange: fn(),
	},
	argTypes: {
		label: { control: 'text' },
		placeholder: { control: 'text' },
		disabled: { control: 'boolean' },
		searchable: { control: 'boolean' },
		value: { control: 'select', options: options.map((option) => option.value) },
	},
} satisfies Meta<typeof SelectDropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('combobox'));
		const body = within(document.body);
		await userEvent.type(body.getByLabelText(/search options/i), 'act');
		await userEvent.click(body.getByText('Active'));
		await expect(args.onValueChange).toHaveBeenCalledWith('active');
	},
};

export const Variants: Story = {
	render: (args) => (
		<div className='grid max-w-sm gap-4'>
			<SelectDropdown {...args} />
			<SelectDropdown {...args} label='Searchable' searchable />
			<SelectDropdown {...args} label='Preselected' value='draft' />
			<SelectDropdown {...args} label='Disabled' disabled />
		</div>
	),
};
