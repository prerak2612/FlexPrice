import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, userEvent, within } from '@storybook/test';
import { DataTable, SearchBar, type DataTableColumn } from '../../molecules';
import { InvoiceStatusBadge } from '../../molecules/InvoiceStatusBadge';
import { StorybookButton } from '../../atoms';
import { formatCurrency } from '../../utils';
import { useFilterStore } from '@/hooks/useFilterStore';

interface InvoiceRow {
	id: string;
	customer: string;
	status: 'paid' | 'draft' | 'overdue' | 'void';
	amount: number;
	usage: number;
}

const rows: InvoiceRow[] = [
	{ id: 'INV-1001', customer: 'Acme Inc.', status: 'paid', amount: 1240, usage: 18400 },
	{ id: 'INV-1002', customer: 'Globex', status: 'draft', amount: 860, usage: 9200 },
	{ id: 'INV-1003', customer: 'Northstar Labs', status: 'overdue', amount: 3420, usage: 48600 },
	{ id: 'INV-1004', customer: 'Orbit Systems', status: 'paid', amount: 2190, usage: 30220 },
	{ id: 'INV-1005', customer: 'Vertex AI', status: 'void', amount: 510, usage: 4100 },
	{ id: 'INV-1006', customer: 'Cedar Cloud', status: 'paid', amount: 7600, usage: 90200 },
	{ id: 'INV-1007', customer: 'BrightLayer', status: 'draft', amount: 1320, usage: 11800 },
	{ id: 'INV-1008', customer: 'Nimbus Works', status: 'paid', amount: 980, usage: 10200 },
	{ id: 'INV-1009', customer: 'QuantaPay', status: 'overdue', amount: 4310, usage: 55000 },
];

const columns: DataTableColumn<InvoiceRow>[] = [
	{ id: 'id', header: 'Invoice', accessor: (row) => row.id, sortValue: (row) => row.id, width: '140px' },
	{ id: 'customer', header: 'Customer', accessor: (row) => row.customer, sortValue: (row) => row.customer },
	{
		id: 'status',
		header: 'Status',
		accessor: (row) => <InvoiceStatusBadge status={row.status} />,
		sortValue: (row) => row.status,
		width: '160px',
	},
	{ id: 'usage', header: 'Usage', accessor: (row) => row.usage.toLocaleString(), sortValue: (row) => row.usage, width: '120px' },
	{ id: 'amount', header: 'Amount', accessor: (row) => formatCurrency(row.amount), sortValue: (row) => row.amount, width: '130px' },
];

const meta = {
	title: 'FlexPrice/Molecules/DataTable',
	component: DataTable<InvoiceRow>,
	args: {
		columns,
		data: rows,
		rowKey: (row: InvoiceRow) => row.id,
		loading: false,
		emptyMessage: 'No invoices found',
		pageSize: 5,
		enablePagination: true,
		virtualized: false,
		height: 420,
		estimateRowHeight: 56,
		overscan: 8,
	},
	argTypes: {
		loading: { control: 'boolean' },
		emptyMessage: { control: 'text' },
		pageSize: { control: 'number' },
		enablePagination: { control: 'boolean' },
		virtualized: { control: 'boolean' },
		height: { control: 'number' },
		estimateRowHeight: { control: 'number' },
		overscan: { control: 'number' },
	},
} satisfies Meta<typeof DataTable<InvoiceRow>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('button', { name: /amount/i }));
		await expect(canvas.getByText('INV-1005')).toBeInTheDocument();
		await userEvent.click(canvas.getByRole('button', { name: /next/i }));
		await expect(canvas.getByText('INV-1007')).toBeInTheDocument();
	},
};

export const Variants: Story = {
	render: (args) => (
		<div className='grid gap-6'>
			<DataTable {...args} />
			<DataTable {...args} data={[]} emptyMessage='No matching invoices' />
			<DataTable {...args} loading />
		</div>
	),
};

export const VirtualizedTenThousandRows: Story = {
	render: (args) => {
		const virtualRows: InvoiceRow[] = Array.from({ length: 10000 }, (_, index) => ({
			id: `INV-${String(index + 1).padStart(5, '0')}`,
			customer: index % 9 === 0 ? `Customer ${index + 1} with expanded usage notes and plan details` : `Customer ${index + 1}`,
			status: index % 7 === 0 ? 'overdue' : index % 5 === 0 ? 'draft' : 'paid',
			amount: 500 + index * 3,
			usage: 1000 + index * 17,
		}));
		const virtualColumns: DataTableColumn<InvoiceRow>[] = [
			{ id: 'id', header: 'Invoice', accessor: (row) => row.id, sortValue: (row) => row.id, width: '140px' },
			{
				id: 'customer',
				header: 'Customer',
				accessor: (row) => (
					<div>
						<div className='font-medium'>{row.customer}</div>
						{row.id.endsWith('0') ? <div className='mt-1 text-xs text-muted-foreground'>Dynamic row height measured at runtime</div> : null}
					</div>
				),
				sortValue: (row) => row.customer,
			},
			{
				id: 'status',
				header: 'Status',
				accessor: (row) => <InvoiceStatusBadge status={row.status} />,
				sortValue: (row) => row.status,
				width: '160px',
			},
			{ id: 'usage', header: 'Usage', accessor: (row) => row.usage.toLocaleString(), sortValue: (row) => row.usage, width: '120px' },
			{ id: 'amount', header: 'Amount', accessor: (row) => formatCurrency(row.amount), sortValue: (row) => row.amount, width: '130px' },
		];

		return (
			<DataTable
				{...args}
				columns={virtualColumns}
				data={virtualRows}
				virtualized
				enablePagination={false}
				height={520}
				estimateRowHeight={58}
			/>
		);
	},
};

function FilteredTableDemo() {
	const { filters, setFilter, resetFilters, fingerprint } = useFilterStore('invoices');
	const query = String(filters.search ?? '').toLowerCase();
	const filteredRows = React.useMemo(
		() => rows.filter((row) => row.customer.toLowerCase().includes(query) || row.id.toLowerCase().includes(query)),
		[query],
	);

	return (
		<div className='grid gap-3'>
			<div className='flex items-center gap-3'>
				<SearchBar
					placeholder='Search invoices'
					debounceMs={0}
					value={String(filters.search ?? '')}
					onSearch={(value) => setFilter('search', value)}
				/>
				<StorybookButton variant='secondary' onClick={resetFilters}>
					Reset
				</StorybookButton>
			</div>
			<div className='text-xs text-muted-foreground'>URL fingerprint: {fingerprint}</div>
			<DataTable columns={columns} data={filteredRows} rowKey={(row) => row.id} pageSize={5} emptyMessage='No persisted filter matches' />
		</div>
	);
}

export const WithPersistedFilters: Story = {
	render: () => <FilteredTableDemo />,
};
