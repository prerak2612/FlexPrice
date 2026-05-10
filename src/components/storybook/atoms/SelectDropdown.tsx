import * as SelectPrimitive from '@radix-ui/react-select';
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
	onValueChange?: (value: string) => void;
}

/**
 * SelectDropdown wraps Radix Select with FlexPrice spacing, border radius, and
 * focus states. Use it for single-choice filters and form fields.
 */
export function SelectDropdown({ label, placeholder = 'Select option', value, options, disabled, onValueChange }: SelectDropdownProps) {
	return (
		<label className='flex w-full flex-col gap-1'>
			{label ? <span className='text-sm font-medium'>{label}</span> : null}
			<SelectPrimitive.Root value={value} disabled={disabled} onValueChange={onValueChange}>
				<SelectPrimitive.Trigger className='flex h-9 w-full items-center justify-between rounded-[6px] border border-input bg-white px-3 text-sm shadow-sm outline-none transition-colors focus:ring-2 focus:ring-ring/10 disabled:cursor-not-allowed disabled:opacity-50'>
					<SelectPrimitive.Value placeholder={placeholder} />
					<SelectPrimitive.Icon>
						<ChevronDown className='h-4 w-4 text-muted-foreground' />
					</SelectPrimitive.Icon>
				</SelectPrimitive.Trigger>
				<SelectPrimitive.Portal>
					<SelectPrimitive.Content className='z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-[6px] border border-border bg-white p-1 shadow-lg'>
						<SelectPrimitive.Viewport>
							{options.map((option) => (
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
						</SelectPrimitive.Viewport>
					</SelectPrimitive.Content>
				</SelectPrimitive.Portal>
			</SelectPrimitive.Root>
		</label>
	);
}
