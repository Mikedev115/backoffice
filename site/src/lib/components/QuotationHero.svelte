<script lang="ts">
	import { home } from '#lib/content/site.js';
	import { pointerTilt } from '#lib/motion.js';
	import { img } from '#lib/url.js';

	const s = home.hero.sheet;
</script>

<div class="stage">
	<article class="hero-sheet sheet" use:pointerTilt aria-label={`${s.title} ${s.number} — ${s.exampleTag}`}>
		<div class="sheet-top">
			<div class="doc-brand">
				<img src={img('/logo-mark.svg')} alt="" width="26" height="26" aria-hidden="true" />
				<span>{s.sellerName}</span>
			</div>
			<span class="tag-example">{s.exampleTag}</span>
		</div>

		<div class="doc-title-row">
			<div>
				<p class="doc-kicker">{s.kindLabel}</p>
				<p class="doc-title">{s.title}</p>
			</div>
			<div class="doc-number">
				<span>{s.numberLabel}</span>
				<strong class="tnum">{s.number}</strong>
			</div>
		</div>

		<dl class="doc-meta">
			{#each s.meta as row (row.label)}
				<div>
					<dt>{row.label}</dt>
					<dd>{row.value}</dd>
				</div>
			{/each}
		</dl>

		<div class="parties">
			<div class="party">
				<p class="party-label">{s.sellerLabel}</p>
				<p class="party-name">{s.sellerName}</p>
				{#each s.sellerLines as line (line)}
					<p class="party-line">{line}</p>
				{/each}
			</div>
			<div class="party">
				<p class="party-label">{s.buyerLabel}</p>
				<p class="party-name">{s.buyerName}</p>
				{#each s.buyerLines as line (line)}
					<p class="party-line">{line}</p>
				{/each}
			</div>
		</div>

		<div class="lines">
			<div class="lines-head" aria-hidden="true">
				<span>{s.colDesc}</span>
				<span>{s.colQty}</span>
				<span>{s.colUnit}</span>
				<span>{s.colAmount}</span>
			</div>
			{#each s.lines as line (line.description)}
				<div class="line-row">
					<span class="line-desc">{line.description}</span>
					<span class="line-qty tnum" data-label={s.colQty}>{line.qty}</span>
					<span class="line-unit tnum" data-label={s.colUnit}>{line.unitPrice}</span>
					<span class="line-amount tnum">{line.amount}</span>
				</div>
			{/each}
		</div>

		<div class="totals">
			<div class="total-row">
				<span>{s.subtotalLabel}</span>
				<span class="tnum">{s.subtotal}</span>
			</div>
			<div class="total-row">
				<span>{s.vatLabel}</span>
				<span class="tnum">{s.vat}</span>
			</div>
			<div class="total-row strong">
				<span>{s.totalLabel}</span>
				<span class="tnum">{s.total}</span>
			</div>
		</div>

		<div class="words">
			<span>{s.wordsLabel}</span>
			<strong>{s.words}</strong>
		</div>

		<div class="signatures">
			<div class="sign">
				<span class="sign-box" aria-hidden="true"></span>
				<p>{s.signSeller}</p>
				<small>{s.signDate}</small>
			</div>
			<div class="sign">
				<span class="sign-box" aria-hidden="true"></span>
				<p>{s.signBuyer}</p>
				<small>{s.signDate}</small>
			</div>
		</div>

		<p class="footnote">{s.footnote}</p>
	</article>
</div>

<style>
	.stage {
		perspective: 1400px;
		min-width: 0;
	}

	.hero-sheet {
		transform-origin: center;
		transition: transform 0.2s ease-out;
		font-size: 1rem;
	}

	@media (pointer: fine) and (prefers-reduced-motion: no-preference) {
		.hero-sheet {
			transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
		}
	}

	.sheet-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
		padding-bottom: 12px;
		border-bottom: 1px solid var(--line);
	}

	.doc-brand {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-width: 0;
		color: var(--ink-2);
		font-size: 13.5px;
		font-weight: 500;
		line-height: 1.45;
	}

	.doc-brand img {
		flex: 0 0 auto;
		width: 26px;
		height: 26px;
	}

	.doc-title-row {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 12px;
		padding: 14px 0 12px;
	}

	.doc-kicker {
		color: var(--ink-3);
		font-size: 12.5px;
		font-weight: 600;
		letter-spacing: 0.04em;
	}

	.doc-title {
		margin-top: 2px;
		color: var(--ink);
		font-family: var(--font-serif);
		font-size: clamp(1.45rem, 2.4vw, 1.95rem);
		font-weight: 700;
		line-height: 1.3;
	}

	.doc-number {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		flex: 0 0 auto;
		text-align: right;
	}

	.doc-number span {
		color: var(--ink-3);
		font-size: 12.5px;
	}

	.doc-number strong {
		color: var(--ink);
		font-size: 15.5px;
		font-weight: 600;
		letter-spacing: 0.01em;
	}

	.doc-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 22px;
		margin: 0 0 12px;
		padding: 8px 12px;
		border-radius: var(--radius-sm);
		background: var(--paper-3);
	}

	.doc-meta div {
		display: flex;
		gap: 6px;
		align-items: baseline;
	}

	.doc-meta dt {
		color: var(--ink-3);
		font-size: 12.5px;
	}

	.doc-meta dd {
		margin: 0;
		color: var(--ink);
		font-size: 13.5px;
		font-weight: 500;
	}

	.parties {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
		padding: 2px 0 14px;
		border-bottom: 1px solid var(--line);
	}

	.party-label {
		color: var(--ink-3);
		font-size: 12.5px;
		font-weight: 600;
		letter-spacing: 0.03em;
	}

	.party-name {
		margin-top: 2px;
		color: var(--ink);
		font-size: 16px;
		font-weight: 600;
		line-height: 1.5;
	}

	.party-line {
		margin-top: 1px;
		color: var(--ink-2);
		font-size: 14px;
		line-height: 1.55;
		overflow-wrap: anywhere;
	}

	.lines {
		padding: 10px 0 4px;
	}

	.lines-head,
	.line-row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 34px 88px 96px;
		gap: 8px;
		align-items: baseline;
	}

	.lines-head {
		padding-bottom: 5px;
		border-bottom: 1px solid var(--line);
		color: var(--ink-3);
		font-size: 12.5px;
		font-weight: 600;
	}

	.lines-head span:nth-child(n + 2) {
		text-align: right;
	}

	.line-row {
		padding: 7px 0;
		border-bottom: 1px dashed rgba(217, 210, 194, 0.85);
		font-size: 15px;
		line-height: 1.55;
	}

	.line-desc {
		color: var(--ink);
	}

	.line-qty,
	.line-unit {
		color: var(--ink-2);
		text-align: right;
	}

	.line-amount {
		color: var(--ink);
		font-weight: 600;
		text-align: right;
	}

	.totals {
		display: flex;
		flex-direction: column;
		gap: 2px;
		width: min(100%, 280px);
		margin-left: auto;
		padding-top: 8px;
	}

	.total-row {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		padding: 2px 0;
		color: var(--ink-2);
		font-size: 15px;
	}

	.total-row.strong {
		margin-top: 4px;
		padding-top: 8px;
		border-top: 2px solid var(--ink);
		color: var(--ink);
		font-size: 16px;
		font-weight: 700;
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

	.signatures {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 20px;
		margin-top: 16px;
	}

	.sign {
		text-align: center;
	}

	.sign-box {
		display: block;
		height: 30px;
		border-bottom: 1px dashed var(--line-strong);
	}

	.sign p {
		margin-top: 5px;
		color: var(--ink-2);
		font-size: 14px;
		line-height: 1.5;
	}

	.sign small {
		display: block;
		color: var(--ink-3);
		font-size: 12px;
	}

	.footnote {
		margin-top: 14px;
		padding-top: 10px;
		border-top: 1px solid var(--line);
		color: var(--ink-3);
		font-size: 13.5px;
		line-height: 1.6;
	}

	@media (max-width: 560px) {
		.lines-head {
			display: none;
		}

		.line-row {
			font-size: 16px;
			grid-template-columns: auto auto minmax(0, 1fr);
			grid-template-areas:
				'desc desc desc'
				'qty unit amount';
			row-gap: 1px;
			padding: 8px 0;
		}

		.line-desc {
			grid-area: desc;
		}

		.line-qty {
			grid-area: qty;
			text-align: left;
		}

		.line-unit {
			grid-area: unit;
			text-align: left;
		}

		.line-amount {
			grid-area: amount;
		}

		.line-qty::before,
		.line-unit::before {
			content: attr(data-label) ' ';
			color: var(--ink-3);
			font-size: 11.5px;
			font-weight: 400;
		}

		.hero-sheet {
			padding-inline: 15px;
		}

		.parties {
			gap: 12px;
		}

		.party-name {
			font-size: 16px;
		}

		.party-line {
			font-size: 16px;
		}

		.total-row {
			font-size: 16px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-sheet {
			transform: none !important;
			transition: none;
		}
	}
</style>
