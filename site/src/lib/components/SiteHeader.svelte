<script lang="ts">
	import { page } from '$app/state';
	import { site, ui } from '#lib/content/site.js';
	import { img, link } from '#lib/url.js';

	const current = $derived.by(() => {
		const raw = page.url.pathname.replace(/^\/backoffice(?=\/|$)/, '') || '/';
		return raw.endsWith('/') ? raw : raw + '/';
	});

	function isActive(href: string): boolean {
		if (href === '/') return current === '/';
		return current === href || current.startsWith(href);
	}
</script>

<header class="site-header">
	<div class="wrap header-inner">
		<a class="brand" href={link('/')} aria-label={ui.homeAria}>
			<img src={img('/logo-wordmark.svg')} alt={ui.siteName} width="200" height="56" />
		</a>

		<nav class="main-nav" aria-label={site.navAria}>
			{#each site.nav as item (item.href)}
				<a
					href={link(item.href)}
					class:active={isActive(item.href)}
					aria-current={isActive(item.href) ? 'page' : undefined}
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="header-actions">
			<a class="ghost-link" href={site.github.href} target="_blank" rel="noopener">
				{site.github.label}<span class="sr-only"> ({ui.opensExternal})</span>
			</a>
			<a class="btn btn-primary btn-sm" href={link(site.headerCta.href)}>{site.headerCta.label}</a>
		</div>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		border-bottom: 1px solid var(--line);
		background: rgba(250, 247, 239, 0.94);
		backdrop-filter: blur(10px);
	}

	.header-inner {
		display: flex;
		align-items: center;
		gap: 18px;
		min-height: 68px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		flex: 0 0 auto;
		border-radius: 8px;
	}

	.brand img {
		width: auto;
		height: 36px;
	}

	.main-nav {
		display: flex;
		align-items: center;
		gap: 2px;
		margin-inline: auto;
	}

	.main-nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 8px 13px;
		border-radius: 10px;
		color: var(--ink-2);
		font-size: 15.5px;
		font-weight: 500;
		text-decoration: none;
		transition:
			background-color 0.15s ease,
			color 0.15s ease;
	}

	.main-nav a:hover {
		background: var(--paper-3);
		color: var(--ink);
	}

	.main-nav a.active {
		background: var(--sky);
		color: var(--ink);
		font-weight: 600;
		box-shadow: inset 0 -2px 0 var(--blue);
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: 8px;
		flex: 0 0 auto;
	}

	.ghost-link {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 10px;
		border-radius: 8px;
		color: var(--ink-2);
		font-size: 15px;
		font-weight: 500;
		text-decoration: none;
	}

	.ghost-link:hover {
		color: var(--ink);
		text-decoration: underline;
	}

	@media (max-width: 860px) {
		.header-inner {
			display: grid;
			grid-template-columns: minmax(0, 1fr) auto;
			grid-template-areas:
				'brand actions'
				'nav nav';
			align-items: center;
			gap: 0 8px;
			min-height: 0;
			padding-block: 6px 0;
		}

		.brand {
			grid-area: brand;
		}

		.brand img {
			height: 34px;
		}

		.header-actions {
			grid-area: actions;
		}

		.main-nav {
			grid-area: nav;
			width: 100%;
			margin-inline: 0;
			justify-content: space-between;
			gap: 0;
			border-top: 1px solid rgba(217, 210, 194, 0.65);
			margin-top: 4px;
		}

		.main-nav a {
			flex: 1 1 0;
			justify-content: center;
			padding: 6px 4px;
			font-size: 15px;
		}
	}

	@media (max-width: 380px) {
		.ghost-link {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.main-nav a {
			transition: none;
		}
	}
</style>
