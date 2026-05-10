import * as React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type StorybookButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type StorybookButtonSize = 'sm' | 'md' | 'lg';

export interface StorybookButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: StorybookButtonVariant;
	size?: StorybookButtonSize;
	loading?: boolean;
	icon?: React.ReactNode;
}

const variantClasses: Record<StorybookButtonVariant, string> = {
	primary: 'bg-[#092E44] text-white shadow-sm hover:bg-[#0D3C58]',
	secondary: 'border border-border bg-white text-foreground shadow-sm hover:bg-muted',
	ghost: 'bg-transparent text-foreground hover:bg-muted',
	danger: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
};

const sizeClasses: Record<StorybookButtonSize, string> = {
	sm: 'h-8 px-3 text-xs',
	md: 'h-9 px-4 text-sm',
	lg: 'h-10 px-5 text-sm',
};

/**
 * Button is the primary command surface for the FlexPrice Storybook library.
 * It supports product-aligned variants, sizes, disabled state, optional leading
 * icons, and a loading state that preserves the button width while work is in progress.
 */
export const StorybookButton = React.forwardRef<HTMLButtonElement, StorybookButtonProps>(
	({ className, variant = 'primary', size = 'md', loading = false, icon, children, disabled, ...props }, ref) => (
		<button
			ref={ref}
			className={cn(
				'inline-flex items-center justify-center gap-2 rounded-[6px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
				variantClasses[variant],
				sizeClasses[size],
				className,
			)}
			disabled={disabled || loading}
			aria-busy={loading || undefined}
			{...props}>
			{loading ? <Loader2 className='h-4 w-4 animate-spin' aria-hidden='true' /> : icon}
			{children}
		</button>
	),
);

StorybookButton.displayName = 'StorybookButton';
