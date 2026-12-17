<script lang="ts">
	import { home } from '#lib/content/site.js';
	import { countUp } from '#lib/motion.js';

	const s = home.story;
</script>

<section class="section story" aria-labelledby="story-title">
	<div class="wrap">
		<div class="section-head">
			<p class="eyebrow">{s.eyebrow}</p>
			<h2 id="story-title">{s.title}</h2>
			<p class="lead">{s.lead}</p>
			<p class="steps-note">{s.stepsNote}</p>
		</div>

		<ol class="story-list">
			{#each s.steps as step, i (step.n)}
				<li class="story-step" class:flip={i % 2 === 1}>
					<div class="copy reveal">
						<span class="n" aria-hidden="true">{step.n}</span>
						<p class="eyebrow">{step.kicker}</p>
						<h3>{step.title}</h3>
						<p class="body">{step.body}</p>
					</div>

					<div class="doc-col reveal-sheet">
						<article class="doc sheet" aria-label={`${step.kind} ${step.number} — ${step.tag}`}>
							<div class="doc-head">
								<div>
									<p class="doc-kind">{step.kind}</p>
									{#if step.number}
										<p class="doc-num tnum">{step.number}</p>
									{/if}
								</div>
								<span class="tag-example">{step.tag}</span>
							</div>

							{#if step.lines.length}
								<ul class="doc-lines">
									{#each step.lines as line (line.description)}
										<li class="doc-line">
											<div>
												<p class="dl-desc">{line.description}</p>
												<p class="dl-meta tnum">{line.meta}</p>
											</div>
											<span class="dl-amount tnum">{line.amount}</span>
										</li>
									{/each}
								</ul>
							{/if}

							<div class="doc-foot">
								{#if step.stamp}
									<span class="stamp stamp-anim">{step.stamp}</span>
								{/if}
								<div class="totals">
									{#each step.totals as row (row.label)}
										<div class="total" class:strong={row.strong}>
											<span>{row.label}</span>
											{#if row.strong && step.countTo}
												<span
													class="tnum"
													aria-hidden="true"
													use:countUp={{ to: step.countTo }}
												>{row.value}</span>
												<span class="sr-only tnum">{row.value} บาท</span>
											{:else}
												<span class="tnum">{row.value}</span>
											{/if}
										</div>
									{/each}
								</div>
							</div>

							{#if step.words}
								<div class="words">
									<span>{step.words.label}</span>
									<strong>{step.words.value}</strong>
								</div>
							{/if}
						</article>
					</div>
				</li>
			{/each}
		</ol>

		<div class="report card reveal">
			<div class="report-copy">
				<div class="report-head">
					<p class="eyebrow">{s.report.kicker}</p>
					<span class="tag-example">{s.report.tag}</span>
				</div>
				<h3>{s.report.title}</h3>
				<p>{s.report.body}</p>
				<p class="report-note">{s.report.note}</p>
			</div>
			<ul class="report-rows">
				{#each s.report.rows as row (row.label)}
					<li>
						<span>{row.label}</span>
						<strong class="tnum">{row.value}</strong>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.story {
		overflow: clip;
	}

	.steps-note {
		color: var(--ink-2);
		font-size: 15px;
		line-height: 1.65;
	}

	.story-list {
		display: flex;
		flex-direction: column;
		gap: clamp(44px, 6vw, 88px);
		list-style: none;
	}

	.story-step {
		display: grid;
		grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
		gap: clamp(20px, 4.5vw, 64px);
		align-items: center;
	}

	.story-step.flip .copy {
		order: 2;
	}

	.n {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		margin-bottom: 10px;
		border-radius: 50%;
		background: var(--sky);
		color: var(--blue);
		font-family: var(--font-serif);
		font-size: 1.05rem;
		font-weight: 700;
	}

	.copy h3 {
		margin-top: 4px;
	}

	.copy .body {
		margin-top: 10px;
		color: var(--ink-2);
		line-height: 1.82;
	}

	.doc-col {
		min-width: 0;
	}

	.doc {
		padding: clamp(16px, 2.4vw, 28px);
	}

	.doc-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 10px;
		padding-bottom: 10px;
		border-bottom: 1px solid var(--line);
	}

	.doc-kind {
		color: var(--ink-3);
		font-size: 12.5px;
		font-weight: 600;
		letter-spacing: 0.03em;
	}

	.doc-num {
		margin-top: 1px;
		color: var(--ink);
		font-size: 16px;
		font-weight: 600;
		letter-spacing: 0.01em;
	}

	.doc-lines {
		list-style: none;
	}

	.doc-line {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 14px;
		padding: 9px 0;
		border-bottom: 1px dashed rgba(217, 210, 194, 0.85);
	}

	.dl-desc {
		color: var(--ink);
		font-size: 16px;
		font-weight: 500;
		line-height: 1.55;
	}

	.dl-meta {
		margin-top: 1px;
		color: var(--ink-3);
		font-size: 12.5px;
		line-height: 1.55;
	}

	.dl-amount {
		flex: 0 0 auto;
		color: var(--ink);
		font-size: 16px;
		font-weight: 600;
	}

	.doc-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 14px;
		padding-top: 10px;
	}

	.totals {
		width: min(100%, 250px);
		margin-left: auto;
	}

	.total {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		padding: 2px 0;
		color: var(--ink-2);
		font-size: 15px;
	}

	.total.strong {
		margin-top: 4px;
		padding-top: 8px;
		border-top: 2px solid var(--ink);
		color: var(--ink);
		font-size: 17px;
		font-weight: 700;
	}

	.doc-foot .stamp {
		flex: 0 0 auto;
		margin-left: 4px;
	}

	.words {
		display: flex;
		flex-direction: column;
		gap: 1px;
		margin-top: 12px;
		padding: 9px 12px;
		border-left: 3px solid var(--blue);
		border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
		background: var(--sky);
	}

	.words span {
		color: var(--ink-2);
		font-size: 12.5px;
	}

	.words strong {
		color: var(--ink);
		font-size: 16px;
		font-weight: 600;
	}

	.report {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: clamp(18px, 3.5vw, 44px);
		align-items: center;
		margin-top: clamp(40px, 6vw, 80px);
		border-left: 4px solid var(--blue);
	}

	.report-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
		margin-bottom: 4px;
	}

	.report-copy h3 {
		margin-bottom: 6px;
	}

	.report-copy p {
		color: var(--ink-2);
		font-size: 16px;
		line-height: 1.75;
	}

	.report-note {
		margin-top: 6px;
		color: var(--ink-3) !important;
		font-size: 13px !important;
	}

	.report-rows {
		list-style: none;
	}

	.report-rows li {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px;
		padding: 10px 0;
		border-bottom: 1px dashed var(--line);
		color: var(--ink-2);
		font-size: 16px;
	}

	.report-rows li:last-child {
		border-bottom: 0;
	}

	.report-rows strong {
		color: var(--ink);
		font-size: 1.12rem;
		font-weight: 700;
	}

	@media (max-width: 860px) {
		.story-step,
		.report {
			grid-template-columns: minmax(0, 1fr);
		}

		.story-step.flip .copy {
			order: 0;
		}

		.story-step {
			gap: 18px;
		}
	}

	@media (max-width: 520px) {
		.doc-foot {
			flex-wrap: wrap;
		}

		.doc-foot .stamp {
			margin-left: 2px;
		}

		.totals {
			width: 100%;
			margin-left: 0;
		}

		.dl-desc {
			font-size: 16px;
		}

		.total {
			font-size: 16px;
		}

		.total.strong {
			font-size: 16.5px;
		}
	}
</style>
