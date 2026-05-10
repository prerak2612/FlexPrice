import type { Meta, StoryObj } from '@storybook/react';
import Input from './Input';

const meta = {
	title: 'Existing Atoms/Input',
	component: Input,
	args: {
		label: 'Email',
		placeholder: 'billing@example.com',
		type: 'email',
	},
	argTypes: {
		label: { control: 'text' },
		placeholder: { control: 'text' },
		type: { control: 'text' },
		error: { control: 'text' },
		disabled: { control: 'boolean' },
	},
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: (args) => (
		<div className='grid w-80 gap-4'>
			<Input {...args} />
			<Input {...args} label='Amount' variant='formatted-number' inputPrefix='$' value='1200' />
			<Input {...args} label='Error state' error='Email is required' />
		</div>
	),
};
