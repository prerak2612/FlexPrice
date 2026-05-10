import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { Plus } from 'lucide-react';
import { StorybookButton } from '../../atoms';

const meta = {
	title: 'FlexPrice/Atoms/Button',
	component: StorybookButton,
	args: {
		children: 'Create plan',
		variant: 'primary',
		size: 'md',
		loading: false,
		disabled: false,
		onClick: fn(),
	},
	argTypes: {
		variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
		size: { control: 'select', options: ['sm', 'md', 'lg'] },
		loading: { control: 'boolean' },
		disabled: { control: 'boolean' },
	},
} satisfies Meta<typeof StorybookButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ args, canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('button', { name: /create plan/i }));
		await expect(args.onClick).toHaveBeenCalled();
	},
};

export const Variants: Story = {
	render: (args) => (
		<div className='flex flex-wrap gap-3'>
			<StorybookButton {...args} variant='primary' icon={<Plus className='h-4 w-4' />}>
				Primary
			</StorybookButton>
			<StorybookButton {...args} variant='secondary'>
				Secondary
			</StorybookButton>
			<StorybookButton {...args} variant='ghost'>
				Ghost
			</StorybookButton>
			<StorybookButton {...args} variant='danger'>
				Danger
			</StorybookButton>
			<StorybookButton {...args} loading>
				Loading
			</StorybookButton>
		</div>
	),
};
