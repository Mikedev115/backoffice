<script lang="ts">
	import type { PageProps } from './$types';
	import { docsInstall, docsNav, download, installSteps, site, ui } from '#lib/content/site.js';
	import { link } from '#lib/url.js';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import DocSidebar from '#lib/components/DocSidebar.svelte';

	let { data }: PageProps = $props();

	const version = $derived(data.release.version);
	const steps = $derived(installSteps(version));
	const verifyBlocks = $derived(download.verify(version));
</script>

<svelte:head>
	<title>{site.meta.install.title}</title>
	<meta name="description" content={site.meta.install.description} />
</svelte:head>

<PageIntro eyebrow={docsInstall.eyebrow} title={docsInstall.title} lead={docsInstall.lead}>
	{#snippet extra()}
		<p class="version-chip">{docsInstall.metaPrefix} v{version}</p>
	{/snippet}
</PageIntro>

<div class="docs-shell wrap">
	<DocSidebar />
	<article class="docs-main doc-article">
		<section id="steps">
			<h2>{docsInstall.headings.steps}</h2>
			<div class="methods">
				{#each steps as method (method.id)}
					<div class="method card" id={method.id}>
						<p class="method-label">{method.label}</p>
						<h3>{method.title}</h3>
						<ol class="prose-list">
							{#each method.steps as line (line)}
								<li>{line}</li>
							{/each}
						</ol>
					</div>
				{/each}
			</div>

			<div class="first-run" id="first-run">
				<h3>{docsInstall.tipTitle}</h3>
				<ul class="prose-list">
					{#each docsInstall.tips as tip (tip)}
						<li>{tip}</li>
					{/each}
				</ul>
			</div>

			<div class="verify" id="verify">
				<h3>{docsInstall.headings.verify}</h3>
				<div class="verify-grid">
					{#each verifyBlocks as block (block.label)}
						<div>
							<p class="code-label">{block.label}</p>
							<pre class="code-block"><code>{block.code}</code></pre>
						</div>
					{/each}
				</div>
			</div>
		</section>

		<section id="requirements">
			<h2>{docsInstall.headings.requirements}</h2>
			<ul class="prose-list">
				{#each download.requirements as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</section>

		<section id="data">
			<h2>{docsInstall.headings.data}</h2>
			<ul class="prose-list">
				{#each download.dataPoints as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
			<p class="field-note">{download.licenseNote}</p>
		</section>

		<section id="update">
			<h2>{docsInstall.headings.update}</h2>
			<p>{download.updateText}</p>
			<p class="more-link">
				<a href={link('/download/')}>{download.updateLink.label}</a>
			</p>
		</section>

		<section id="uninstall">
			<h2>{docsInstall.headings.uninstall}</h2>
			<ul class="prose-list">
				{#each download.uninstall as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</section>

		<div class="related">
			<h2>{docsInstall.relatedTitle}</h2>
			<ul class="related-links">
				{#each docsInstall.related as item (item.href)}
					<li>
						<a href={link(item.href)}>{item.label}<span aria-hidden="true"> →</span></a>
					</li>
				{/each}
			</ul>
			<p><a class="back-link" href={link('/docs/')}>{docsNav.backLabel}</a></p>
		</div>
	</article>
</div>

<style>
	.version-chip {
		display: inline-flex;
		align-items: center;
		padding: 4px 13px;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: var(--paper-2);
		color: var(--ink-2);
		font-size: 14px;
		font-weight: 500;
	}

	.methods {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.method {
		scroll-margin-top: 124px;
	}

	.method-label {
		color: var(--blue) !important;
		font-size: 13px !important;
		font-weight: 600;
		letter-spacing: 0.03em;
	}

	.first-run,
	.verify {
		margin-top: 18px;
		padding-top: 16px;
		border-top: 1px solid var(--line);
	}

	.verify-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
		margin-top: 10px;
	}

	.more-link {
		margin-top: 10px;
		font-weight: 600;
	}

	.related {
		padding-top: 20px;
		border-top: 1px solid var(--line);
	}

	.related-links {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin: 12px 0 4px;
		list-style: none;
	}

	.related-links a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 6px 14px;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: var(--paper-2);
		color: var(--ink-2);
		font-size: 16px;
		text-decoration: none;
	}

	.related-links a:hover {
		border-color: var(--blue);
		background: var(--sky);
		color: var(--ink);
	}

	@media (max-width: 620px) {
		.verify-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
