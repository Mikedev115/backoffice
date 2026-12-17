<script lang="ts">
	import '@fontsource/ibm-plex-sans-thai/400.css';
	import '@fontsource/ibm-plex-sans-thai/500.css';
	import '@fontsource/ibm-plex-sans-thai/600.css';
	import '@fontsource/ibm-plex-sans-thai/700.css';
	import '@fontsource/noto-serif-thai/700.css';
	import '../app.css';
	import type { LayoutProps } from './$types';
	import { site } from '#lib/content/site.js';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';

	let { data, children }: LayoutProps = $props();
</script>

<a class="skip-link" href="#main">{site.skip}</a>
<SiteHeader />
<main id="main" tabindex="-1">
	{@render children()}
</main>
<SiteFooter version={data.release.version} />

<style>
	main:focus {
		outline: none;
	}
</style>
