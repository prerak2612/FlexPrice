import * as React from 'react';
import { create } from 'zustand';

export type FilterPrimitive = string | number | boolean | null;
export type FilterValue = FilterPrimitive | FilterPrimitive[] | { [key: string]: FilterValue };
export type FilterRecord = Record<string, FilterValue>;

const EMPTY_FILTERS: FilterRecord = {};

interface FilterStoreState {
	pages: Record<string, FilterRecord>;
	setPageFilters: (routeKey: string, filters: FilterRecord) => void;
}

const useFilterStoreInternal = create<FilterStoreState>((set) => ({
	pages: {},
	setPageFilters: (routeKey, filters) =>
		set((state) => ({
			pages: {
				...state.pages,
				[routeKey]: filters,
			},
		})),
}));

function normalizeRouteKey(routeKey: string) {
	return routeKey.replace(/^\/+/, '').replace(/\/+$/, '') || 'root';
}

export function getFilterStorageKey(routeKey: string) {
	return `filters:${normalizeRouteKey(routeKey)}`;
}

export function createFilterFingerprint(filters: FilterRecord) {
	const activeEntries = Object.entries(filters).filter(([, value]) => {
		if (Array.isArray(value)) return value.length > 0;
		return value !== '' && value !== null && value !== undefined;
	});
	const json = JSON.stringify(activeEntries);
	let hash = 0;

	for (let index = 0; index < json.length; index += 1) {
		hash = (hash << 5) - hash + json.charCodeAt(index);
		hash |= 0;
	}

	return `${activeEntries.length}-${Math.abs(hash).toString(36)}`;
}

function syncFingerprintToUrl(filters: FilterRecord) {
	if (typeof window === 'undefined') return;
	const url = new URL(window.location.href);
	const fingerprint = createFilterFingerprint(filters);

	if (fingerprint.startsWith('0-')) {
		url.searchParams.delete('ff');
	} else {
		url.searchParams.set('ff', fingerprint);
	}

	window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
}

export interface UseFilterStoreApi {
	filters: FilterRecord;
	setFilter: (key: string, value: FilterValue) => void;
	resetFilters: () => void;
	getFilters: () => FilterRecord;
	fingerprint: string;
}

/**
 * useFilterStore persists table/list filters per route in sessionStorage while
 * syncing only a compact fingerprint to the URL. This keeps shareable routes
 * lightweight even when a page has many active filters.
 */
export function useFilterStore(routeKey: string): UseFilterStoreApi {
	const key = normalizeRouteKey(routeKey);
	const filters = useFilterStoreInternal((state) => state.pages[key] ?? EMPTY_FILTERS);
	const setPageFilters = useFilterStoreInternal((state) => state.setPageFilters);
	const fingerprint = React.useMemo(() => createFilterFingerprint(filters), [filters]);

	React.useEffect(() => {
		if (typeof window === 'undefined') return;
		const stored = window.sessionStorage.getItem(getFilterStorageKey(key));
		if (!stored) return;

		try {
			setPageFilters(key, JSON.parse(stored) as FilterRecord);
		} catch {
			window.sessionStorage.removeItem(getFilterStorageKey(key));
		}
	}, [key, setPageFilters]);

	const persist = React.useCallback(
		(nextFilters: FilterRecord) => {
			setPageFilters(key, nextFilters);
			if (typeof window !== 'undefined') {
				window.sessionStorage.setItem(getFilterStorageKey(key), JSON.stringify(nextFilters));
			}
			syncFingerprintToUrl(nextFilters);
		},
		[key, setPageFilters],
	);

	const setFilter = React.useCallback(
		(filterKey: string, value: FilterValue) => {
			persist({ ...filters, [filterKey]: value });
		},
		[filters, persist],
	);

	const resetFilters = React.useCallback(() => {
		persist({});
		if (typeof window !== 'undefined') {
			window.sessionStorage.removeItem(getFilterStorageKey(key));
		}
	}, [key, persist]);

	const getFilters = React.useCallback(() => filters, [filters]);

	return { filters, setFilter, resetFilters, getFilters, fingerprint };
}
