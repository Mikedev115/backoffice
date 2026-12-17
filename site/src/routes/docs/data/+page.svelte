<script lang="ts">
	import { docsData, docsNav, site } from '#lib/content/site.js';
	import { link } from '#lib/url.js';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import DocSidebar from '#lib/components/DocSidebar.svelte';
</script>

<svelte:head>
	<title>{site.meta.data.title}</title>
	<meta name="description" content={site.meta.data.description} />
</svelte:head>

<PageIntro eyebrow={docsData.eyebrow} title={docsData.title} lead={docsData.lead} />

<div class="docs-shell wrap">
	<DocSidebar />
	<article class="docs-main doc-article">
		{#each docsData.sections as section (section.id)}
			<section id={section.id}>
				<h2>{section.heading}</h2>
				{#each section.paragraphs ?? [] as paragraph (paragraph)}
					<p>{paragraph}</p>
				{/each}
				{#if section.bullets?.length}
					<ul class="prose-list">
						{#each section.bullets as bullet (bullet)}
							<li>{bullet}</li>
						{/each}
					</ul>
				{/if}
				{#if section.code}
					<div class="code-wrap">
						<p class="code-label">{section.code.label}</p>
						<pre class="code-block"><code>{section.code.lines.join('\n')}</code></pre>
					</div>
				{/if}
				{#if section.note}
					<p class="field-note">{section.note}</p>
				{/if}
			</section>
		{/each}

		<div class="related">
			<h2>{docsData.relatedTitle}</h2>
			<ul class="related-links">
				{#each docsData.related as item (item.href)}
					<li>
						<a href={link(item.href)}>{item.label}<span aria-hidden="true"> →</span></a>
					</li>
				{/each}
			</ul>
			<p><a class="back-link" href={link('/docs/')}>{docsData.backLabel}</a></p>
		</div>
	</article>
</div>

<style>
	.code-wrap {
		margin-top: 14px;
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
</style>
