import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { SearchBar } from '../../molecules';

const meta = {
	title: 'FlexPrice/Molecules/SearchBar',
	component: SearchBar,
	args: {
		placeholder: 'Search customers',
		debounceMs: 0,
		onSearch: fn(),
	},
	argTypes: {
		value: { control: 'text' },
		placeholder: { control: 'text' },
		debounceMs: { control: 'number' },
	},
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.type(canvas.getByLabelText(/search customers/i), 'acme');
		await waitFor(() => expect(args.onSearch).toHaveBeenLastCalledWith('acme'));
		await userEvent.click(canvas.getByRole('button', { name: /clear search/i }));
		await waitFor(() => expect(args.onSearch).toHaveBeenLastCalledWith(''));
	},
};

export const Variants: Story = {
	render: (args) => (
		<div className='grid max-w-xl gap-4'>
			<SearchBar {...args} />
			<SearchBar {...args} value='invoice' placeholder='Search invoices' />
		</div>
	),
};
