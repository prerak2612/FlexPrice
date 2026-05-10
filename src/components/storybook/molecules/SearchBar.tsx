import * as React from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SearchBarProps {
	value?: string;
	placeholder?: string;
	debounceMs?: number;
	onSearch?: (value: string) => void;
}

/**
 * SearchBar is a debounced query input for tables and list views. It includes
 * a clear affordance and emits normalized search text after the configured delay.
 */
export function SearchBar({ value = '', placeholder = 'Search', debounceMs = 250, onSearch }: SearchBarProps) {
	const [query, setQuery] = React.useState(value);

	React.useEffect(() => {
		setQuery(value);
	}, [value]);

	React.useEffect(() => {
		const timeout = window.setTimeout(() => onSearch?.(query), debounceMs);
		return () => window.clearTimeout(timeout);
	}, [debounceMs, onSearch, query]);

	return (
		<div className='relative w-full'>
			<Search className='pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' aria-hidden='true' />
			<input
				className={cn(
					'h-9 w-full rounded-[6px] border border-input bg-white pl-9 pr-9 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-zinc-900 focus:ring-2 focus:ring-ring/10',
				)}
				value={query}
				placeholder={placeholder}
				onChange={(event) => setQuery(event.target.value)}
				aria-label={placeholder}
			/>
			{query ? (
				<button
					type='button'
					className='absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-[4px] text-muted-foreground hover:bg-muted hover:text-foreground'
					aria-label='Clear search'
					onClick={() => setQuery('')}>
					<X className='h-4 w-4' />
				</button>
			) : null}
		</div>
	);
}
