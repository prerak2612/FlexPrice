import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { SidebarNav } from '../../organisms';

const meta = {
	title: 'FlexPrice/Organisms/SidebarNav',
	component: SidebarNav,
	args: {
		activeHref: '/invoices',
		collapsible: true,
		defaultCollapsed: false,
	},
	argTypes: {
		activeHref: { control: 'select', options: ['/dashboard', '/plans', '/customers', '/invoices', '/credits', '/usage'] },
		collapsible: { control: 'boolean' },
		defaultCollapsed: { control: 'boolean' },
	},
} satisfies Meta<typeof SidebarNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await expect(canvas.getByRole('link', { name: /invoices/i })).toHaveAttribute('aria-current', 'page');
		await userEvent.click(canvas.getByRole('button', { name: /toggle navigation/i }));
		await expect(canvas.queryByText('FlexPrice')).not.toBeInTheDocument();
	},
};

export const Variants: Story = {
	render: (args) => (
		<div className='flex gap-6'>
			<SidebarNav {...args} />
			<SidebarNav {...args} activeHref='/customers' defaultCollapsed />
		</div>
	),
};
