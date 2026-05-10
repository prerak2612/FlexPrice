import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { StorybookInput } from '../../atoms';

const meta = {
	title: 'FlexPrice/Atoms/Input',
	component: StorybookInput,
	args: {
		label: 'Plan name',
		placeholder: 'Starter',
		size: 'md',
		disabled: false,
		onChange: fn(),
	},
	argTypes: {
		label: { control: 'text' },
		placeholder: { control: 'text' },
		prefix: { control: 'text' },
		error: { control: 'text' },
		size: { control: 'select', options: ['sm', 'md', 'lg'] },
		type: { control: 'select', options: ['text', 'number'] },
		disabled: { control: 'boolean' },
	},
} satisfies Meta<typeof StorybookInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		const input = canvas.getByLabelText(/plan name/i);
		await userEvent.type(input, ' Pro');
		await expect(input).toHaveValue(' Pro');
	},
};

export const Variants: Story = {
	render: (args) => (
		<div className='grid max-w-xl gap-4'>
			<StorybookInput {...args} label='Text input' placeholder='Starter' />
			<StorybookInput {...args} label='Currency input' type='number' prefix='$' placeholder='99' />
			<StorybookInput {...args} label='Error input' error='Plan name is required' placeholder='Starter' />
			<StorybookInput {...args} label='Disabled input' disabled value='Enterprise' />
		</div>
	),
};
