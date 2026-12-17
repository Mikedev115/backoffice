import { GITHUB_TOKEN } from '$app/env/private';
import { getRelease } from '#lib/release.js';

// The release lookup runs once at build time (with GITHUB_TOKEN when the workflow
// provides it), so the version is baked into the static HTML.
export async function load() {
	const release = await getRelease(GITHUB_TOKEN);
	return { release };
}
