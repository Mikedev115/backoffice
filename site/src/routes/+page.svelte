<script lang="ts">
	import type { PageProps } from './$types';
	import { home, site, ui } from '#lib/content/site.js';
	import { link } from '#lib/url.js';
	import QuotationHero from '#lib/components/QuotationHero.svelte';
	import StorySection from '#lib/components/StorySection.svelte';
	import BrowserShot from '#lib/components/BrowserShot.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{site.meta.home.title}</title>
	<meta name="description" content={site.meta.home.description} />
</svelte:head>

<section class="hero">
	<div class="wrap hero-grid">
		<div class="hero-copy">
			<p class="eyebrow">{home.hero.eyebrow}</p>
			<h1>{home.hero.titleBefore}<span class="hl">{home.hero.titleAfter}</span></h1>
			<p class="lead hero-lead">{home.hero.lead}</p>

			<div class="cta-row hero-cta">
				<a class="btn btn-primary" href={link(home.hero.cta.href)}>{home.hero.cta.label}</a>
				<a class="btn btn-ghost" href={link(home.hero.secondary.href)}>{home.hero.secondary.label}</a>
			</div>

			<div class="hero-links">
				<a href={home.hero.github.href} target="_blank" rel="noopener">
					{home.hero.github.label}<span class="sr-only"> ({ui.opensExternal})</span>
				</a>
				<span class="version-pill">{home.hero.versionPrefix} v{data.release.version}</span>
			</div>

			<ul class="facts">
				{#each home.hero.facts as fact (fact)}
					<li>{fact}</li>
				{/each}
			</ul>
		</div>

		<QuotationHero />
	</div>
</section>

<StorySection />

<section class="stats-band" aria-label={home.statsAria}>
	<div class="wrap stats-grid">
		{#each home.stats as stat (stat.label)}
			<div class="stat">
				<span class="stat-value tnum">{stat.value}</span>
				<span class="stat-unit">{stat.unit}</span>
				<span class="stat-label">{stat.label}</span>
				<span class="stat-note">{stat.note}</span>
			</div>
		{/each}
	</div>
</section>

<section class="section on-navy data-section" aria-labelledby="data-title">
	<div class="wrap split-grid">
		<div class="split-copy">
			<p class="eyebrow">{home.data.eyebrow}</p>
			<h2 id="data-title">{home.data.title}</h2>
			<p class="lead">{home.data.lead}</p>
			<ul class="point-list">
				{#each home.data.points as point (point.title)}
					<li>
						<strong>{point.title}</strong>
						<span>{point.text}</span>
					</li>
				{/each}
			</ul>
		</div>
		<div class="split-media">
			<BrowserShot
				src={home.data.shot.src}
				alt={home.data.shot.alt}
				url={home.data.shot.url}
				caption={home.data.shot.caption}
			/>
		</div>
	</div>
</section>

<section class="section ai-section" aria-labelledby="ai-title">
	<div class="wrap split-grid split-reverse">
		<div class="split-copy">
			<p class="eyebrow">{home.ai.eyebrow}</p>
			<h2 id="ai-title">{home.ai.title}</h2>
			<p class="lead">{home.ai.lead}</p>
			<ul class="bullets">
				{#each home.ai.points as point (point)}
					<li>{point}</li>
				{/each}
			</ul>
			<p class="privacy-note">{home.ai.note}</p>
		</div>
		<div class="split-media">
			<BrowserShot
				src={home.ai.shot.src}
				alt={home.ai.shot.alt}
				url={home.ai.shot.url}
				caption={home.ai.shot.caption}
			/>
		</div>
	</div>
</section>

<section class="section cta-final" aria-labelledby="cta-title">
	<div class="wrap">
		<div class="cta-card card reveal">
			<h2 id="cta-title">{home.cta.title}</h2>
			<p class="lead">{home.cta.lead}</p>
			<div class="cta-row cta-actions">
				<a class="btn btn-primary" href={link(home.cta.primary.href)}>{home.cta.primary.label}</a>
				<a class="btn btn-ghost" href={link(home.cta.secondary.href)}>{home.cta.secondary.label}</a>
			</div>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		overflow: clip;
		padding-block: clamp(30px, 5vw, 62px) clamp(36px, 6vw, 82px);
	}

	.hero::before {
		content: '';
		position: absolute;
		inset: auto -10% 10% auto;
		z-index: -1;
		width: min(620px, 70vw);
		aspect-ratio: 1;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(239, 246, 255, 0.9), rgba(239, 246, 255, 0) 68%);
		pointer-events: none;
	}

	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: clamp(24px, 4.5vw, 58px);
		align-items: center;
	}

	.hero-copy {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0;
		min-width: 0;
	}

	.hero h1 {
		margin-top: 10px;
	}

	.hl {
		background-image: linear-gradient(transparent 72%, rgba(37, 99, 235, 0.2) 72%);
		background-repeat: no-repeat;
		background-size: 100% 100%;
		padding-inline: 0.02em;
	}

	.hero-lead {
		margin-top: 16px;
	}

	.hero-cta {
		margin-top: 24px;
	}

	.hero-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px 14px;
		margin-top: 14px;
		font-size: 15px;
	}

	.hero-links a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-weight: 500;
	}

	.version-pill {
		display: inline-flex;
		align-items: center;
		padding: 3px 12px;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: var(--paper-2);
		color: var(--ink-2);
		font-size: 13.5px;
		font-weight: 500;
		line-height: 1.7;
	}

	.facts {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 18px;
		list-style: none;
	}

	.facts li {
		padding: 4px 12px;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: var(--paper-2);
		color: var(--ink-2);
		font-size: 13.5px;
		line-height: 1.6;
	}

	.stats-band {
		padding-block: clamp(26px, 4vw, 42px);
		border-block: 1px solid var(--line);
		background: var(--paper-3);
	}

	.stats-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(16px, 3vw, 36px);
	}

	.stat {
		display: grid;
		grid-template-columns: auto auto 1fr;
		align-items: baseline;
		column-gap: 8px;
		row-gap: 2px;
		padding-inline: 4px;
	}

	.stat-value {
		font-family: var(--font-serif);
		font-size: clamp(2.2rem, 4vw, 3.3rem);
		font-weight: 700;
		line-height: 1;
		color: var(--blue);
	}

	.stat-unit {
		font-family: var(--font-serif);
		font-size: 1.08rem;
		font-weight: 700;
		color: var(--ink);
	}

	.stat-label {
		grid-column: 1 / -1;
		margin-top: 4px;
		color: var(--ink);
		font-size: 1rem;
		font-weight: 600;
	}

	.stat-note {
		grid-column: 1 / -1;
		color: var(--ink-2);
		font-size: 1rem;
		line-height: 1.65;
	}

	.data-section {
		--shot-caption: var(--on-navy-soft);
		--shot-border: rgba(250, 247, 239, 0.22);
		--shot-bar: #142f55;
		--shot-addr: #0b1d36;
		--shot-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.7);
	}

	.split-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
		gap: clamp(24px, 5vw, 64px);
		align-items: center;
	}

	.split-reverse .split-copy {
		order: 2;
	}

	.split-reverse .split-media {
		order: 1;
	}

	.split-copy {
		min-width: 0;
	}

	.split-copy h2 {
		margin-top: 8px;
	}

	.split-copy .lead {
		margin-top: 12px;
	}

	.split-media {
		min-width: 0;
	}

	.point-list {
		display: flex;
		flex-direction: column;
		gap: 14px;
		margin-top: 24px;
		list-style: none;
	}

	.point-list li {
		display: flex;
		flex-direction: column;
		gap: 1px;
		padding-left: 16px;
		border-left: 2px solid rgba(147, 197, 253, 0.6);
	}

	.point-list strong {
		color: var(--on-navy);
		font-size: 1rem;
		font-weight: 600;
	}

	.point-list span {
		color: var(--on-navy-soft);
		font-size: 16px;
		line-height: 1.72;
	}

	.ai-section {
		border-block: 1px solid var(--line);
		background: linear-gradient(180deg, rgba(239, 246, 255, 0.6), rgba(239, 246, 255, 0.96));
	}

	.bullets {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 22px;
		list-style: none;
	}

	.bullets li {
		position: relative;
		padding-left: 22px;
		color: var(--ink-2);
		font-size: 16px;
		line-height: 1.75;
	}

	.bullets li::before {
		content: '';
		position: absolute;
		left: 3px;
		top: 0.68em;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--blue);
	}

	.privacy-note {
		margin-top: 20px;
		padding: 11px 14px;
		border-left: 3px solid var(--blue);
		border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
		background: rgba(255, 253, 248, 0.85);
		color: var(--ink-2);
		font-size: 15.5px;
		line-height: 1.7;
	}

	.cta-final {
		padding-top: clamp(40px, 6vw, 76px);
	}

	.cta-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		padding: clamp(28px, 5vw, 56px);
		border-top: 4px solid var(--blue);
		text-align: center;
	}

	.cta-card .lead {
		margin-inline: auto;
	}

	.cta-actions {
		justify-content: center;
		margin-top: 8px;
	}

	@media (max-width: 920px) {
		.hero-grid,
		.split-grid,
		.split-reverse {
			grid-template-columns: minmax(0, 1fr);
		}

		.hero-grid {
			gap: 30px;
		}

		.split-grid {
			gap: 28px;
		}

		.split-reverse .split-copy,
		.split-reverse .split-media {
			order: 0;
		}

		.hero :global(.stage) {
			max-width: 620px;
			margin-inline: auto;
			width: 100%;
		}
	}

	@media (max-width: 700px) {
		.stats-grid {
			grid-template-columns: minmax(0, 1fr);
			gap: 14px;
		}

		.stat {
			padding-bottom: 14px;
			border-bottom: 1px solid rgba(217, 210, 194, 0.8);
		}

		.stat:last-child {
			padding-bottom: 0;
			border-bottom: 0;
		}
	}
</style>
