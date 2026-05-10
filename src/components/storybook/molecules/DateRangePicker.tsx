export interface DateRangeValue {
	from?: string;
	to?: string;
}

export interface DateRangePickerProps {
	label?: string;
	value?: DateRangeValue;
	onChange?: (value: DateRangeValue) => void;
}

/**
 * DateRangePicker captures a start and end date for analytics or invoice list
 * filters. It intentionally uses native date inputs for reliable Storybook docs.
 */
export function DateRangePicker({ label = 'Date range', value = {}, onChange }: DateRangePickerProps) {
	return (
		<fieldset className='space-y-2'>
			<legend className='text-sm font-medium'>{label}</legend>
			<div className='grid gap-2 sm:grid-cols-2'>
				<label className='flex flex-col gap-1 text-xs text-muted-foreground'>
					From
					<input
						type='date'
						className='h-9 rounded-[6px] border border-input bg-white px-3 text-sm text-foreground outline-none focus:border-zinc-900 focus:ring-2 focus:ring-ring/10'
						value={value.from ?? ''}
						onChange={(event) => onChange?.({ ...value, from: event.target.value })}
					/>
				</label>
				<label className='flex flex-col gap-1 text-xs text-muted-foreground'>
					To
					<input
						type='date'
						className='h-9 rounded-[6px] border border-input bg-white px-3 text-sm text-foreground outline-none focus:border-zinc-900 focus:ring-2 focus:ring-ring/10'
						value={value.to ?? ''}
						onChange={(event) => onChange?.({ ...value, to: event.target.value })}
					/>
				</label>
			</div>
		</fieldset>
	);
}
