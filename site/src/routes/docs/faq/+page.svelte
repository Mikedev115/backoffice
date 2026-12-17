<script lang="ts">
	import { docsFaq, site } from '#lib/content/site.js';
	import { link } from '#lib/url.js';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import DocSidebar from '#lib/components/DocSidebar.svelte';
</script>

<svelte:head>
	<title>{site.meta.faq.title}</title>
	<meta name="description" content={site.meta.faq.description} />
</svelte:head>

<PageIntro eyebrow={docsFaq.eyebrow} title={docsFaq.title} lead={docsFaq.lead} />

<div class="docs-shell wrap">
	<DocSidebar />
	<article class="docs-main doc-article faq">
		{#each docsFaq.items as item (item.id)}
			<section id={item.id} class="faq-item">
				<h2>{item.q}</h2>
				{#each item.paragraphs ?? [] as paragraph (paragraph)}
					<p>{paragraph}</p>
				{/each}
				{#if item.bullets?.length}
					<ul class="prose-list">
						{#each item.bullets as bullet (bullet)}
							<li>{bullet}</li>
						{/each}
					</ul>
				{/if}
			</section>
		{/each}

		<div class="related">
			<h2>{docsFaq.moreTitle}</h2>
			<ul class="related-links">
				{#each docsFaq.more as item (item.href)}
					<li>
						<a href={link(item.href)}>{item.label}<span aria-hidden="true"> →</span></a>
					</li>
				{/each}
			</ul>
		</div>
	</article>
</div>

<style>
	.faq {
		gap: 0;
	}

	.faq-item {
		padding-block: clamp(18px, 2.5vw, 24px);
		border-bottom: 1px solid var(--line);
	}

	.faq-item:first-child {
		padding-top: 0;
	}

	.faq-item h2 {
		font-size: clamp(1.22rem, 1.05rem + 0.65vw, 1.5rem);
	}

	.faq-item p {
		margin-top: 8px;
	}

	.faq-item .prose-list {
		margin-top: 10px;
	}

	.related {
		padding-top: clamp(20px, 3vw, 28px);
	}

	.related-links {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin: 12px 0 0;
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
