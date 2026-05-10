import { Inbox } from 'lucide-react';
import { StorybookButton } from '../atoms';

export interface EmptyStateProps {
	headline: string;
	subtext: string;
	ctaLabel?: string;
	onCtaClick?: () => void;
}

/**
 * EmptyState fills a page or panel when a billing workflow has no data yet.
 * Pair it with one clear next action, such as creating a plan or inviting a customer.
 */
export function EmptyState({ headline, subtext, ctaLabel, onCtaClick }: EmptyStateProps) {
	return (
		<section className='flex min-h-[320px] flex-col items-center justify-center rounded-[8px] border border-dashed border-border bg-white px-6 py-10 text-center shadow-sm'>
			<div className='mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted'>
				<Inbox className='h-6 w-6 text-muted-foreground' aria-hidden='true' />
			</div>
			<h2 className='text-balance text-lg font-semibold'>{headline}</h2>
			<p className='mt-2 max-w-md text-balance text-sm text-muted-foreground'>{subtext}</p>
			{ctaLabel ? (
				<StorybookButton className='mt-6 min-w-32' onClick={onCtaClick}>
					{ctaLabel}
				</StorybookButton>
			) : null}
		</section>
	);
}
