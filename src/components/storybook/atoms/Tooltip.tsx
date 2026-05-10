import * as TooltipPrimitive from '@radix-ui/react-tooltip';

export interface StorybookTooltipProps {
	content: string;
	children: React.ReactNode;
	delayDuration?: number;
}

/**
 * StorybookTooltip provides short contextual help using Radix Tooltip. Keep
 * copy brief and reserve it for labels or metrics that need clarification.
 */
export function StorybookTooltip({ content, children, delayDuration = 250 }: StorybookTooltipProps) {
	return (
		<TooltipPrimitive.Provider delayDuration={delayDuration}>
			<TooltipPrimitive.Root>
				<TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
				<TooltipPrimitive.Portal>
					<TooltipPrimitive.Content
						className='z-50 max-w-xs rounded-[6px] bg-zinc-950 px-2 py-1 text-xs text-white shadow-lg'
						sideOffset={6}>
						{content}
						<TooltipPrimitive.Arrow className='fill-zinc-950' />
					</TooltipPrimitive.Content>
				</TooltipPrimitive.Portal>
			</TooltipPrimitive.Root>
		</TooltipPrimitive.Provider>
	);
}
