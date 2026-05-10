import * as React from 'react';
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { cn } from '@/lib/utils';
import { LoadingState, StorybookButton } from '../atoms';

export interface DataTableColumn<TData> {
	id: string;
	header: string;
	accessor: (row: TData) => React.ReactNode;
	sortValue?: (row: TData) => string | number;
	width?: string;
}

export interface DataTableProps<TData> {
	columns: DataTableColumn<TData>[];
	data: TData[];
	rowKey: (row: TData, index: number) => string;
	loading?: boolean;
	emptyMessage?: string;
	pageSize?: number;
	enablePagination?: boolean;
	virtualized?: boolean;
	height?: number;
	estimateRowHeight?: number;
	overscan?: number;
}

type SortState = {
	columnId: string;
	direction: 'asc' | 'desc';
} | null;

function compareValues(left: string | number, right: string | number) {
	if (typeof left === 'number' && typeof right === 'number') {
		return left - right;
	}

	return String(left).localeCompare(String(right));
}

/**
 * DataTable renders sortable, paginated, loading, empty, and optionally virtualized
 * tabular data. Virtualized mode uses @tanstack/react-virtual with row estimation,
 * overscan, and dynamic measurement for large invoice/customer lists.
 */
export function DataTable<TData>({
	columns,
	data,
	rowKey,
	loading = false,
	emptyMessage = 'No records found',
	pageSize = 8,
	enablePagination = true,
	virtualized = false,
	height = 420,
	estimateRowHeight = 56,
	overscan = 8,
}: DataTableProps<TData>) {
	const [sort, setSort] = React.useState<SortState>(null);
	const [page, setPage] = React.useState(0);
	const parentRef = React.useRef<HTMLDivElement>(null);

	const sortedData = React.useMemo(() => {
		if (!sort) return data;
		const column = columns.find((item) => item.id === sort.columnId);
		if (!column?.sortValue) return data;

		return [...data].sort((left, right) => {
			const result = compareValues(column.sortValue?.(left) ?? '', column.sortValue?.(right) ?? '');
			return sort.direction === 'asc' ? result : -result;
		});
	}, [columns, data, sort]);

	const pageCount = Math.max(Math.ceil(sortedData.length / pageSize), 1);
	const currentPage = Math.min(page, pageCount - 1);
	const pagedData =
		enablePagination && !virtualized ? sortedData.slice(currentPage * pageSize, currentPage * pageSize + pageSize) : sortedData;
	const virtualizer = useVirtualizer({
		count: pagedData.length,
		getScrollElement: () => parentRef.current,
		estimateSize: () => estimateRowHeight,
		overscan,
	});
	const visibleRows = virtualized ? virtualizer.getVirtualItems() : [];

	React.useEffect(() => {
		setPage(0);
	}, [data.length, pageSize]);

	const handleSort = (column: DataTableColumn<TData>) => {
		if (!column.sortValue) return;
		setSort((current) => {
			if (current?.columnId !== column.id) return { columnId: column.id, direction: 'asc' };
			if (current.direction === 'asc') return { columnId: column.id, direction: 'desc' };
			return null;
		});
	};

	const renderCells = (row: TData) =>
		columns.map((column) => (
			<div key={column.id} className='min-w-0 px-4 py-3 text-sm' style={{ width: column.width }}>
				{column.accessor(row)}
			</div>
		));

	return (
		<div className='overflow-x-auto rounded-[8px] border border-border bg-white shadow-sm'>
			<div className='min-w-[720px]'>
				<div
					className='grid border-b border-border bg-muted/40'
					style={{ gridTemplateColumns: columns.map((column) => column.width ?? '1fr').join(' ') }}>
					{columns.map((column) => {
						const active = sort?.columnId === column.id;
						const SortIcon = !active ? ChevronsUpDown : sort.direction === 'asc' ? ArrowUp : ArrowDown;
						return (
							<button
								key={column.id}
								type='button'
								className={cn(
									'flex h-10 items-center gap-2 px-4 text-left text-xs font-semibold uppercase tracking-normal text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-inset',
									column.sortValue && 'hover:text-foreground',
								)}
								onClick={() => handleSort(column)}
								disabled={!column.sortValue}
								aria-label={column.sortValue ? `${column.header} sort ${active ? sort.direction : 'inactive'}` : column.header}>
								{column.header}
								{column.sortValue ? <SortIcon className='h-3.5 w-3.5' aria-hidden='true' /> : null}
							</button>
						);
					})}
				</div>
				{loading ? (
					<LoadingState label='Loading rows' centered />
				) : pagedData.length === 0 ? (
					<div className='py-10 text-center text-sm text-muted-foreground'>{emptyMessage}</div>
				) : virtualized ? (
					<div ref={parentRef} className='overflow-auto scroll-smooth' style={{ height }}>
						<div className='relative w-full' style={{ height: virtualizer.getTotalSize() }}>
							{visibleRows.map((virtualRow) => {
								const row = pagedData[virtualRow.index];
								return (
									<div
										key={rowKey(row, virtualRow.index)}
										ref={virtualizer.measureElement}
										data-index={virtualRow.index}
										className='absolute left-0 grid w-full border-b border-border transition-colors hover:bg-muted/20 last:border-b-0'
										style={{
											gridTemplateColumns: columns.map((column) => column.width ?? '1fr').join(' '),
											transform: `translateY(${virtualRow.start}px)`,
										}}>
										{renderCells(row)}
									</div>
								);
							})}
						</div>
					</div>
				) : (
					<div>
						{pagedData.map((row, index) => (
							<div
								key={rowKey(row, index)}
								className='grid border-b border-border transition-colors hover:bg-muted/20 last:border-b-0'
								style={{ gridTemplateColumns: columns.map((column) => column.width ?? '1fr').join(' ') }}>
								{renderCells(row)}
							</div>
						))}
					</div>
				)}
				{enablePagination && !virtualized ? (
					<div className='flex items-center justify-between border-t border-border px-4 py-3 text-sm text-muted-foreground'>
						<span>
							Page {currentPage + 1} of {pageCount}
						</span>
						<div className='flex gap-2'>
							<StorybookButton
								variant='secondary'
								size='sm'
								disabled={currentPage === 0}
								onClick={() => setPage((value) => Math.max(value - 1, 0))}>
								Previous
							</StorybookButton>
							<StorybookButton
								variant='secondary'
								size='sm'
								disabled={currentPage >= pageCount - 1}
								onClick={() => setPage((value) => Math.min(value + 1, pageCount - 1))}>
								Next
							</StorybookButton>
						</div>
					</div>
				) : null}
			</div>
		</div>
	);
}
