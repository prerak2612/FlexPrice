import * as React from 'react';
import { cn } from '@/lib/utils';

export interface StorybookInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
	label?: string;
	error?: string;
	description?: string;
	prefix?: string;
	size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
	sm: 'h-8 text-xs',
	md: 'h-9 text-sm',
	lg: 'h-10 text-sm',
};

/**
 * StorybookInput is a labelled form control for text, numeric, and currency entry.
 * It exposes error and helper states that mirror common FlexPrice billing forms.
 */
export const StorybookInput = React.forwardRef<HTMLInputElement, StorybookInputProps>(
	({ className, label, error, description, prefix, id, size = 'md', disabled, ...props }, ref) => {
		const generatedId = React.useId();
		const inputId = id ?? generatedId;

		return (
			<label className='flex w-full flex-col gap-1' htmlFor={inputId}>
				{label ? <span className={cn('text-sm font-medium', disabled && 'text-muted-foreground')}>{label}</span> : null}
				<span
					className={cn(
						'flex w-full items-center rounded-[6px] border bg-white px-3 transition-colors focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-ring/10',
						error ? 'border-destructive' : 'border-input',
						disabled && 'bg-muted text-muted-foreground',
						sizeClasses[size],
						className,
					)}>
					{prefix ? <span className='mr-2 text-muted-foreground'>{prefix}</span> : null}
					<input
						ref={ref}
						id={inputId}
						className='min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed'
						disabled={disabled}
						aria-invalid={Boolean(error)}
						aria-describedby={error ? `${inputId}-error` : description ? `${inputId}-description` : undefined}
						{...props}
					/>
				</span>
				{description ? (
					<span id={`${inputId}-description`} className='text-xs text-muted-foreground'>
						{description}
					</span>
				) : null}
				{error ? (
					<span id={`${inputId}-error`} className='text-xs text-destructive'>
						{error}
					</span>
				) : null}
			</label>
		);
	},
);

StorybookInput.displayName = 'StorybookInput';
