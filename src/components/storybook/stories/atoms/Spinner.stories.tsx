import type { Meta, StoryObj } from '@storybook/react';
import { LoadingState } from '../../atoms';

const meta = {
	title: 'FlexPrice/Atoms/SpinnerLoadingState',
	component: LoadingState,
	args: {
		label: 'Loading invoices',
		size: 'md',
		centered: false,
	},
	argTypes: {
		label: { control: 'text' },
		size: { control: 'select', options: ['sm', 'md', 'lg'] },
		centered: { control: 'boolean' },
	},
} satisfies Meta<typeof LoadingState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
	render: (args) => (
		<div className='grid gap-4'>
			<LoadingState {...args} size='sm' label='Syncing' />
			<LoadingState {...args} size='md' label='Loading invoices' />
			<LoadingState {...args} size='lg' label='Preparing preview' centered />
		</div>
	),
};
