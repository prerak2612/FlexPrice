import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

Object.assign(import.meta.env, {
	VITE_ENVIRONMENT: import.meta.env.VITE_ENVIRONMENT ?? 'self-hosted',
	VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL ?? 'http://localhost:54321',
	VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY ?? 'test-anon-key',
});

// Cleanup after each test
afterEach(() => {
	cleanup();
});
