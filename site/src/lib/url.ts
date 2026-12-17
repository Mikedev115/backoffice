import { asset, resolve } from '$app/paths';

// SvelteKit 3 types resolve()/asset() against the generated route/asset literal unions.
// Content keeps plain strings so all copy lives in one file; the runtime value is the same.
const resolvePath = resolve as unknown as (pathname: string) => string;
const assetPath = asset as unknown as (file: string) => string;

/** Link an internal content path (e.g. "/features/") under the configured base (/backoffice). */
export function link(path: string): string {
	if (/^(https?:|mailto:|#)/.test(path)) return path;
	return resolvePath(path.replace(/^\/+/, ''));
}

/** Link a file from site/static/ under the configured base (/backoffice). */
export function img(file: string): string {
	return assetPath(file.replace(/^\/+/, ''));
}
