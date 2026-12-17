<script lang="ts">
	import { page } from '$app/state';
	import { docsNav } from '#lib/content/site.js';
	import { link } from '#lib/url.js';

	const current = $derived.by(() => {
		const raw = page.url.pathname.replace(/^\/backoffice(?=\/|$)/, '') || '/';
		return raw.endsWith('/') ? raw : raw + '/';
	});

	function isCurrent(href: string): boolean {
		return current === href;
	}
</script>

<aside class="docs-side">
	<nav aria-label={docsNav.aria}>
		<p class="side-title">{docsNav.title}</p>
		<ul>
			{#each docsNav.items as item (item.href)}
				<li>
					<a
						href={link(item.href)}
						class:current={isCurrent(item.href)}
						aria-current={isCurrent(item.href) ? 'page' : undefined}
					>
						{item.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</aside>

<style>
	.docs-side nav {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.side-title {
		color: var(--ink-3);
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.05em;
	}

	ul {
		display: flex;
		flex-direction: column;
		gap: 2px;
		list-style: none;
	}

	a {
		display: flex;
		align-items: center;
		min-height: 44px;
		padding: 8px 12px;
		border-left: 2px solid transparent;
		border-radius: 0 8px 8px 0;
		color: var(--ink-2);
		font-size: 15px;
		font-weight: 500;
		text-decoration: none;
		transition:
			background-color 0.15s ease,
			color 0.15s ease;
	}

	a:hover {
		background: var(--paper-3);
		color: var(--ink);
	}

	a.current {
		border-left-color: var(--blue);
		background: var(--sky);
		color: var(--ink);
		font-weight: 600;
	}

	@media (max-width: 860px) {
		.docs-side {
			padding-bottom: 10px;
			border-bottom: 1px solid var(--line);
		}

		.side-title {
			display: none;
		}

		ul {
			flex-direction: row;
			flex-wrap: wrap;
			gap: 6px;
		}

		a {
			min-height: 44px;
			padding: 6px 12px;
			border: 1px solid var(--line);
			border-radius: 999px;
			background: var(--paper-2);
			font-size: 14.5px;
		}

		a.current {
			border-color: var(--blue);
			background: var(--sky);
			box-shadow: none;
		}
	}
</style>
