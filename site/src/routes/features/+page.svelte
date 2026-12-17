<script lang="ts">
	import { features, home, site } from '#lib/content/site.js';
	import { link } from '#lib/url.js';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import BrowserShot from '#lib/components/BrowserShot.svelte';
</script>

<svelte:head>
	<title>{site.meta.features.title}</title>
	<meta name="description" content={site.meta.features.description} />
</svelte:head>

<PageIntro eyebrow={features.eyebrow} title={features.title} lead={features.lead} />

<div class="wrap feature-list">
	{#each features.groups as g, i (g.id)}
		<article id={g.id} class="feature-group" class:has-visual={!!(g.shot || g.code)}>
			<div class="feature-copy reveal" class:order-second={i % 2 === 1 && !!(g.shot || g.code)}>
				<div class="feature-head">
					<span class="n" aria-hidden="true">{g.n}</span>
					<h2>{g.title}</h2>
				</div>
				<p class="lead feature-lead">{g.lead}</p>
				<ul class="points">
					{#each g.points as point (point)}
						<li>{point}</li>
					{/each}
				</ul>
			</div>

			{#if g.shot}
				<div class="feature-visual reveal-sheet">
					<BrowserShot
						src={g.shot.src}
						alt={g.shot.alt}
						url={g.shot.url}
						caption={g.shot.caption}
					/>
					{#if g.shot2}
						<BrowserShot
							src={g.shot2.src}
							alt={g.shot2.alt}
							url={g.shot2.url}
							caption={g.shot2.caption}
						/>
					{/if}
				</div>
			{:else if g.code}
				<div class="feature-visual reveal-sheet">
					<div class="code-card">
						<p class="code-label">{g.code.label}</p>
						<pre class="code-block"><code>{g.code.lines.join('\n')}</code></pre>
					</div>
				</div>
			{/if}
		</article>
	{/each}
</div>

<section class="not-done" aria-labelledby="not-done-title">
	<div class="wrap">
		<div class="not-done-card card reveal">
			<p class="eyebrow">{features.notDone.eyebrow}</p>
			<h2 id="not-done-title">{features.notDone.title}</h2>
			<p class="lead">{features.notDone.lead}</p>

			<ul class="not-list">
				{#each features.notDone.items as item (item.title)}
					<li>
						<strong>{item.title}</strong>
						<span>{item.text}</span>
					</li>
				{/each}
			</ul>

			<p class="next">{features.notDone.next}</p>
			<p class="scope">{features.notDone.scope}</p>
		</div>
	</div>
</section>

<section class="section end-cta" aria-labelledby="features-cta-title">
	<div class="wrap">
		<div class="cta-card card">
			<h2 id="features-cta-title">{home.cta.title}</h2>
			<p class="lead">{home.cta.lead}</p>
			<div class="cta-row cta-actions">
				<a class="btn btn-primary" href={link(home.cta.primary.href)}>{home.cta.primary.label}</a>
				<a class="btn btn-ghost" href={link(home.cta.secondary.href)}>{home.cta.secondary.label}</a>
			</div>
		</div>
	</div>
</section>

<style>
	.feature-list {
		padding-bottom: clamp(12px, 2vw, 24px);
	}

	.feature-group {
		display: grid;
		grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
		gap: clamp(24px, 4.5vw, 60px);
		align-items: center;
		padding-block: clamp(34px, 5vw, 60px);
		border-bottom: 1px solid var(--line);
	}

	.feature-group:last-child {
		border-bottom: 0;
	}

	.feature-group:not(.has-visual) {
		grid-template-columns: minmax(0, 1fr);
	}

	.order-second {
		order: 2;
	}

	.feature-copy {
		min-width: 0;
	}

	.feature-head {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.n {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex: 0 0 auto;
		width: 42px;
		height: 42px;
		border: 1px solid var(--line);
		border-radius: 50%;
		background: var(--paper-3);
		color: var(--blue);
		font-family: var(--font-serif);
		font-size: 0.95rem;
		font-weight: 700;
	}

	.feature-lead {
		margin-top: 12px;
	}

	.points {
		display: flex;
		flex-direction: column;
		gap: 9px;
		margin-top: 18px;
		list-style: none;
	}

	.points li {
		position: relative;
		padding-left: 22px;
		color: var(--ink-2);
		font-size: 16px;
		line-height: 1.72;
	}

	.points li::before {
		content: '';
		position: absolute;
		left: 3px;
		top: 0.68em;
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--blue);
	}

	.feature-group:not(.has-visual) .points {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 9px 32px;
		max-width: 980px;
	}

	.feature-visual {
		display: flex;
		flex-direction: column;
		gap: 16px;
		min-width: 0;
	}

	.code-card {
		padding: clamp(16px, 2.4vw, 24px);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		background: var(--paper-2);
		box-shadow: var(--shadow-soft);
	}

	.code-label {
		margin-bottom: 10px;
		color: var(--ink-3);
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.03em;
	}

	.not-done {
		padding-block: clamp(20px, 3vw, 36px) clamp(40px, 5vw, 64px);
	}

	.not-done-card {
		border-left: 4px solid var(--red);
	}

	.not-done-card h2 {
		margin-top: 6px;
	}

	.not-done-card .lead {
		margin-top: 10px;
	}

	.not-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px 28px;
		margin-top: 22px;
		list-style: none;
	}

	.not-list li {
		display: flex;
		flex-direction: column;
		gap: 2px;
		padding-left: 14px;
		border-left: 2px solid rgba(179, 38, 30, 0.35);
	}

	.not-list strong {
		color: var(--ink);
		font-size: 16px;
		font-weight: 600;
	}

	.not-list span {
		color: var(--ink-2);
		font-size: 15.5px;
		line-height: 1.7;
	}

	.next {
		margin-top: 22px;
		padding: 12px 14px;
		border-left: 3px solid var(--blue);
		border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
		background: var(--sky);
		color: var(--ink);
		font-size: 16px;
		line-height: 1.72;
	}

	.scope {
		margin-top: 10px;
		color: var(--ink-2);
		font-size: 14.5px;
		line-height: 1.65;
	}

	.end-cta {
		padding-top: clamp(24px, 4vw, 48px);
		padding-bottom: clamp(48px, 6vw, 84px);
	}

	.cta-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		padding: clamp(28px, 5vw, 52px);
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

	@media (max-width: 900px) {
		.feature-group {
			grid-template-columns: minmax(0, 1fr);
			gap: 22px;
		}

		.order-second {
			order: 0;
		}

		.feature-group:not(.has-visual) .points,
		.not-list {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
