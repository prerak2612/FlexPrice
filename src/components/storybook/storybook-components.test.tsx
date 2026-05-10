import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StorybookButton } from './atoms';
import { DataTable, type DataTableColumn } from './molecules';

interface Row {
	id: string;
	name: string;
	amount: number;
}

const columns: DataTableColumn<Row>[] = [
	{ id: 'name', header: 'Name', accessor: (row) => row.name, sortValue: (row) => row.name },
	{ id: 'amount', header: 'Amount', accessor: (row) => row.amount, sortValue: (row) => row.amount },
];

describe('storybook components', () => {
	it('renders a loading button with disabled state', () => {
		render(<StorybookButton loading>Create invoice</StorybookButton>);

		expect(screen.getByRole('button', { name: /create invoice/i })).toBeDisabled();
		expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
	});

	it('renders table rows and pagination controls', () => {
		render(
			<DataTable
				columns={columns}
				data={[
					{ id: '1', name: 'Acme', amount: 100 },
					{ id: '2', name: 'Globex', amount: 200 },
				]}
				rowKey={(row) => row.id}
				pageSize={1}
			/>,
		);

		expect(screen.getByText('Acme')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: /next/i })).toBeEnabled();
	});
});
