// Latest GitHub Release for the public repo.
// Called during the static build (with GITHUB_TOKEN when the workflow provides it) and
// never allowed to fail the build: any network/API error falls back to v0.1.0.
export interface ReleaseAsset {
	name: string;
	url: string;
	size: number;
}

export interface ReleaseInfo {
	version: string;
	tag: string;
	assets: ReleaseAsset[];
	htmlUrl: string;
}

export const REPO = 'Mikedev115/backoffice';
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const FALLBACK_VERSION = '0.1.0';

const FALLBACK_ASSETS = [
	`BackofficeSetup-${FALLBACK_VERSION}.exe`,
	`backoffice-${FALLBACK_VERSION}-windows-amd64.zip`,
	`backoffice-${FALLBACK_VERSION}-windows-arm64.zip`,
	`backoffice-${FALLBACK_VERSION}-linux-amd64.tar.gz`,
	`backoffice-${FALLBACK_VERSION}-linux-arm64.tar.gz`,
	'SHA256SUMS.txt'
];

export function latestDownloadUrl(name: string): string {
	return `${RELEASES_URL}/latest/download/${name}`;
}

export function fallbackRelease(): ReleaseInfo {
	return {
		version: FALLBACK_VERSION,
		tag: `v${FALLBACK_VERSION}`,
		assets: FALLBACK_ASSETS.map((name) => ({
			name,
			url: latestDownloadUrl(name),
			size: 0
		})),
		htmlUrl: RELEASES_URL
	};
}

export async function getRelease(token?: string): Promise<ReleaseInfo> {
	const fallback = fallbackRelease();
	try {
		const headers: Record<string, string> = {
			Accept: 'application/vnd.github+json',
			'User-Agent': 'backoffice-public-site'
		};
		if (token) headers.Authorization = `Bearer ${token}`;

		const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
			headers,
			signal: AbortSignal.timeout(8000)
		});
		if (!res.ok) throw new Error(`GitHub API ${res.status}`);

		const data = (await res.json()) as {
			tag_name?: string;
			name?: string;
			html_url?: string;
			assets?: { name?: string; browser_download_url?: string; size?: number }[];
		};
		const tag = typeof data.tag_name === 'string' && data.tag_name ? data.tag_name : fallback.tag;
		const version = tag.replace(/^v/i, '') || fallback.version;
		const assets: ReleaseAsset[] = Array.isArray(data.assets)
			? data.assets
					.filter((a) => typeof a.name === 'string' && a.name)
					.map((a) => ({
						name: a.name as string,
						url:
							typeof a.browser_download_url === 'string' && a.browser_download_url
								? a.browser_download_url
								: latestDownloadUrl(a.name as string),
						size: typeof a.size === 'number' ? a.size : 0
					}))
			: [];
		if (!assets.length) throw new Error('release has no assets');

		return {
			version,
			tag,
			assets,
			htmlUrl: typeof data.html_url === 'string' && data.html_url ? data.html_url : RELEASES_URL
		};
	} catch (err) {
		console.warn(`[release] using fallback v${FALLBACK_VERSION}:`, err instanceof Error ? err.message : err);
		return fallback;
	}
}
