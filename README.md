# FlexPrice Storybook Component Library

This fork documents a focused FlexPrice UI component library built with React, TypeScript, Vite, Storybook, Tailwind, shadcn/ui-style primitives, Radix patterns, and Vitest.

The implementation is intentionally scoped to the take-home assignment: a Storybook-ready design system layer under `src/components/storybook`, plus tests and advanced table/filter behavior. Components were built from scratch to match the existing FlexPrice visual language without copying product source files wholesale.

## Assignment Summary

The assignment asks for a hosted Storybook component library extracted from FlexPrice UI patterns. This implementation covers the required 15 components across atoms, molecules, and organisms, uses mock billing/customer/invoice data, and avoids backend requirements for Storybook rendering.

## Components Implemented

Atoms:

- Button
- Badge / StatusChip
- Input
- Select / Dropdown
- Tooltip
- Spinner / LoadingState

Molecules:

- MetricCard
- DataTable
- InvoiceStatusBadge
- UsageBar / MeterProgress
- DateRangePicker
- SearchBar

Organisms:

- SidebarNav
- PricingTierTable
- EmptyState

Every component has Storybook stories with Default and Variants coverage, args/argTypes controls, component JSDoc, and play-function interaction tests where the component is interactive.

## Advanced Challenges Completed

- Challenge A: `useFilterStore` hook using Zustand with per-route `sessionStorage` persistence and compact URL fingerprint syncing.
- Challenge B: virtualized DataTable mode using `@tanstack/react-virtual`, including a 10,000-row Storybook story with row height estimation, overscan, and dynamic measurement.

Challenge C was intentionally not implemented.

## Setup

```bash
npm install
```

## Storybook Commands

```bash
npm run storybook
npm run build-storybook
```

Local Storybook runs at:

```bash
http://localhost:6006
```

## Verification Commands

```bash
npm run test
npm run build-storybook
npm run build
```

This repository does not define separate `lint` or `typecheck` npm scripts. TypeScript checking runs as part of `npm run build`.

## Test Coverage

The assignment-specific tests cover currency formatting, billing status presentation mapping, tier price calculation, and component rendering with Testing Library.

## Storybook Deployment

Build the static Storybook site:

```bash
npm run build-storybook
```

Deploy the generated `storybook-static` directory to Vercel. In Vercel, set the build command to `npm run build-storybook` and the output directory to `storybook-static`.

## Submission Links

- GitHub repo: `https://github.com/<your-github-username>/flexprice-front`
- Vercel Storybook: `https://<your-vercel-project>.vercel.app`
