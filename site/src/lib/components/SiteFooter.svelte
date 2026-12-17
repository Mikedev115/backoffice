<script lang="ts">
	import { fallbackVersion, site } from '#lib/content/site.js';
	import { img, link } from '#lib/url.js';

	let { version = fallbackVersion }: { version?: string } = $props();
</script>

<footer class="site-footer on-navy">
	<div class="wrap">
		<div class="footer-grid">
			<div class="footer-brand">
				<div class="brand-row">
					<span class="mark-tile">
						<img src={img('/logo-mark.svg')} alt="" width="32" height="32" aria-hidden="true" />
					</span>
					<span class="brand-name">{site.name}</span>
				</div>
				<p class="blurb">{site.footer.blurb}</p>
				<p class="version">รุ่น v{version}</p>
			</div>

			{#each site.footer.groups as group (group.title)}
				<div class="footer-col">
					<h2 class="col-title">{group.title}</h2>
					<ul>
						{#each group.links as item (item.href + item.label)}
							<li>
								{#if /^https?:/.test(item.href)}
									<a href={item.href} target="_blank" rel="noopener">
										{item.label}<span class="sr-only"> (เปิดในแท็บใหม่)</span>
									</a>
								{:else}
									<a href={link(item.href)}>{item.label}</a>
								{/if}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div class="footer-legal">
			<p><strong>{site.footer.licenseTitle}</strong> — {site.footer.license}</p>
			<p>{site.footer.sourceNote}</p>
			<p>{site.footer.copyright}</p>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		padding-block: clamp(40px, 5vw, 60px) 26px;
		border-top: 4px solid var(--blue);
	}

	.footer-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.5fr) repeat(3, minmax(0, 0.8fr));
		gap: clamp(24px, 4vw, 48px);
	}

	.brand-row {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 12px;
	}

	.mark-tile {
		display: inline-flex;
		padding: 4px;
		border-radius: 10px;
		background: var(--paper-2);
	}

	.brand-name {
		font-family: var(--font-serif);
		font-size: 1.45rem;
		font-weight: 700;
		color: var(--on-navy);
		line-height: 1.3;
	}

	.blurb {
		max-width: 42ch;
		color: var(--on-navy-soft);
		font-size: 15px;
		line-height: 1.75;
	}

	.version {
		margin-top: 10px;
		color: #93c5fd;
		font-size: 14px;
		font-weight: 600;
	}

	.col-title {
		margin-bottom: 6px;
		color: #93c5fd;
		font-family: var(--font-sans);
		font-size: 13.5px;
		font-weight: 600;
		letter-spacing: 0.04em;
	}

	.footer-col ul {
		list-style: none;
	}

	.footer-col a {
		display: inline-flex;
		align-items: center;
		min-height: 40px;
		color: var(--on-navy);
		font-size: 15px;
		text-decoration: none;
		text-underline-offset: 3px;
	}

	.footer-col a:hover {
		color: #93c5fd;
		text-decoration: underline;
	}

	.footer-legal {
		display: grid;
		gap: 4px;
		margin-top: 34px;
		padding-top: 18px;
		border-top: 1px solid rgba(250, 247, 239, 0.16);
		color: var(--on-navy-soft);
		font-size: 13.5px;
		line-height: 1.7;
	}

	.footer-legal strong {
		color: var(--on-navy);
	}

	@media (max-width: 900px) {
		.footer-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.footer-brand {
			grid-column: 1 / -1;
		}
	}

	@media (max-width: 520px) {
		.footer-grid {
			grid-template-columns: 1fr;
			gap: 18px;
		}

		.footer-col a {
			min-height: 44px;
		}
	}
</style>
