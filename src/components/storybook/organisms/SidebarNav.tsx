import * as React from 'react';
import { BarChart3, CreditCard, FileText, Home, Menu, Package, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { StorybookButton } from '../atoms';

export interface SidebarNavItem {
	label: string;
	href: string;
	icon?: React.ComponentType<{ className?: string }>;
}

export interface SidebarNavProps {
	items?: SidebarNavItem[];
	activeHref?: string;
	collapsible?: boolean;
	defaultCollapsed?: boolean;
}

export const defaultSidebarItems: SidebarNavItem[] = [
	{ label: 'Dashboard', href: '/dashboard', icon: Home },
	{ label: 'Plans', href: '/plans', icon: Package },
	{ label: 'Customers', href: '/customers', icon: Users },
	{ label: 'Invoices', href: '/invoices', icon: FileText },
	{ label: 'Credits', href: '/credits', icon: CreditCard },
	{ label: 'Usage', href: '/usage', icon: BarChart3 },
];

/**
 * SidebarNav provides a collapsible product navigation shell with active-route
 * highlighting. It mirrors FlexPrice information architecture without depending
 * on app routing state.
 */
export function SidebarNav({
	items = defaultSidebarItems,
	activeHref = '/dashboard',
	collapsible = true,
	defaultCollapsed = false,
}: SidebarNavProps) {
	const [collapsed, setCollapsed] = React.useState(defaultCollapsed);

	return (
		<aside
			className={cn(
				'flex min-h-[420px] flex-col border-r border-border bg-white p-3 transition-all',
				collapsed ? 'w-[76px]' : 'w-full max-w-64',
			)}>
			<div className='mb-4 flex items-center justify-between gap-2'>
				{collapsed ? null : <div className='text-sm font-semibold'>FlexPrice</div>}
				{collapsible ? (
					<StorybookButton variant='ghost' size='sm' aria-label='Toggle navigation' onClick={() => setCollapsed((value) => !value)}>
						<Menu className='h-4 w-4' />
					</StorybookButton>
				) : null}
			</div>
			<nav className='space-y-1' aria-label='Primary'>
				{items.map((item) => {
					const Icon = item.icon ?? Home;
					const active = item.href === activeHref;
					return (
						<a
							key={item.href}
							href={item.href}
							className={cn(
								'flex h-9 items-center gap-3 rounded-[6px] px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
								active ? 'bg-[#092E44] text-white' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
								collapsed && 'justify-center px-0',
							)}
							aria-current={active ? 'page' : undefined}
							title={collapsed ? item.label : undefined}>
							<Icon className='h-4 w-4 shrink-0' />
							{collapsed ? null : <span>{item.label}</span>}
						</a>
					);
				})}
			</nav>
		</aside>
	);
}
