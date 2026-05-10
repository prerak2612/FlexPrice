import * as SelectPrimitive from '@radix-ui/react-select';
import * as React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SelectOption {
	label: string;
	value: string;
	disabled?: boolean;
}

export interface SelectDropdownProps {
	label?: string;
	placeholder?: string;
	value?: string;
	options: SelectOption[];
	disabled?: boolean;
	searchable?: boolean;
	onValueChange?: (value: string) => void;
}

/**
 * SelectDropdown wraps Radix Select with FlexPrice spacing, border radius, and
 * focus states. Use it for single-choice filters and form fields, with optional
 * in-menu search for longer status, customer, plan, or pricing option lists.
 */
export function SelectDropdown({
	label,
	placeholder = 'Select option',
	value,
	options,
	disabled,
	searchable = false,
	onValueChange,
}: SelectDropdownProps) {
	const [search, setSearch] = React.useState('');
	const visibleOptions = React.useMemo(() => {
		if (!searchable || !search.trim()) return options;
		const normalizedSearch = search.trim().toLowerCase();
		return options.filter((option) => option.label.toLowerCase().includes(normalizedSearch));
	}, [options, search, searchable]);

	return (
		<label className='flex w-full flex-col gap-1'>
			{label ? <span className='text-sm font-medium'>{label}</span> : null}
			<SelectPrimitive.Root
				value={value}
				disabled={disabled}
				onOpenChange={(open) => {
					if (!open) setSearch('');
				}}
				onValueChange={onValueChange}>
				<SelectPrimitive.Trigger className='flex h-9 w-full items-center justify-between rounded-[6px] border border-input bg-white px-3 text-sm shadow-sm outline-none transition-colors focus:ring-2 focus:ring-ring/10 disabled:cursor-not-allowed disabled:opacity-50'>
					<SelectPrimitive.Value placeholder={placeholder} />
					<SelectPrimitive.Icon>
						<ChevronDown className='h-4 w-4 text-muted-foreground' />
					</SelectPrimitive.Icon>
				</SelectPrimitive.Trigger>
				<SelectPrimitive.Portal>
					<SelectPrimitive.Content className='z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[6px] border border-border bg-white p-1 shadow-lg'>
						<SelectPrimitive.Viewport>
							{searchable ? (
								<div className='p-1'>
									<input
										value={search}
										onChange={(event) => setSearch(event.target.value)}
										onKeyDown={(event) => event.stopPropagation()}
										placeholder='Search options'
										aria-label='Search options'
										className='h-8 w-full rounded-[4px] border border-input px-2 text-sm outline-none focus:border-zinc-900'
									/>
								</div>
							) : null}
							{visibleOptions.map((option) => (
								<SelectPrimitive.Item
									key={option.value}
									value={option.value}
									disabled={option.disabled}
									className={cn(
										'flex cursor-default select-none items-center justify-between rounded-[4px] px-2 py-1.5 text-sm outline-none',
										'focus:bg-muted data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
									)}>
									<SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
									<SelectPrimitive.ItemIndicator>
										<Check className='h-4 w-4' />
									</SelectPrimitive.ItemIndicator>
								</SelectPrimitive.Item>
							))}
							{visibleOptions.length === 0 ? <div className='px-2 py-2 text-sm text-muted-foreground'>No options found</div> : null}
						</SelectPrimitive.Viewport>
					</SelectPrimitive.Content>
				</SelectPrimitive.Portal>
			</SelectPrimitive.Root>
		</label>
	);
}
