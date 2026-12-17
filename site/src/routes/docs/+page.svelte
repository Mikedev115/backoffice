<script lang="ts">
	import { docsIndex, site } from '#lib/content/site.js';
	import { link } from '#lib/url.js';
	import PageIntro from '#lib/components/PageIntro.svelte';
</script>

<svelte:head>
	<title>{site.meta.docs.title}</title>
	<meta name="description" content={site.meta.docs.description} />
</svelte:head>

<PageIntro eyebrow={docsIndex.eyebrow} title={docsIndex.title} lead={docsIndex.lead} />

<section class="section-tight wrap">
	<div class="doc-cards">
		{#each docsIndex.cards as card (card.href)}
			<a class="doc-card card" href={link(card.href)}>
				<span class="card-top">
					<span class="n" aria-hidden="true">{card.n}</span>
					<span class="meta">{card.meta}</span>
				</span>
				<h2>{card.title}</h2>
				<p>{card.text}</p>
				<span class="read">{docsIndex.readLabel} <span aria-hidden="true">→</span></span>
			</a>
		{/each}
	</div>

	<div class="quick">
		<h2>{docsIndex.quickLinksTitle}</h2>
		<ul>
			{#each docsIndex.quickLinks as item (item.label)}
				<li>
					<a href={link(item.href)}>{item.label}</a>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.doc-cards {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(14px, 2vw, 20px);
	}

	.doc-card {
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-height: 190px;
		color: inherit;
		text-decoration: none;
		transition:
			transform 0.16s ease,
			border-color 0.16s ease,
			box-shadow 0.16s ease;
	}

	.doc-card:hover {
		transform: translateY(-2px);
		border-color: var(--blue);
		box-shadow: 0 20px 40px -28px rgba(37, 99, 235, 0.45);
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.n {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 38px;
		height: 38px;
		border-radius: 50%;
		background: var(--sky);
		color: var(--blue);
		font-family: var(--font-serif);
		font-size: 0.9rem;
		font-weight: 700;
	}

	.meta {
		color: var(--ink-3);
		font-size: 13px;
	}

	.doc-card h2 {
		font-size: clamp(1.3rem, 1.1rem + 0.6vw, 1.55rem);
		color: var(--ink);
	}

	.doc-card p {
		color: var(--ink-2);
		font-size: 16px;
		line-height: 1.72;
	}

	.read {
		margin-top: auto;
		padding-top: 6px;
		color: var(--blue);
		font-size: 14.5px;
		font-weight: 600;
	}

	.quick {
		margin-top: clamp(28px, 4vw, 44px);
		padding-top: 22px;
		border-top: 1px solid var(--line);
	}

	.quick h2 {
		font-size: 1.15rem;
		margin-bottom: 10px;
	}

	.quick ul {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		list-style: none;
	}

	.quick a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 6px 14px;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: var(--paper-2);
		color: var(--ink-2);
		font-size: 15.5px;
		text-decoration: none;
	}

	.quick a:hover {
		border-color: var(--blue);
		background: var(--sky);
		color: var(--ink);
	}

	@media (max-width: 720px) {
		.doc-cards {
			grid-template-columns: minmax(0, 1fr);
		}

		.doc-card {
			min-height: 0;
		}
	}
</style>
