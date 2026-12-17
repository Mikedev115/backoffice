<script lang="ts">
	import type { PageProps } from './$types';
	import {
		download,
		downloadAssets,
		installSteps,
		setupFileName,
		site,
		ui
	} from '#lib/content/site.js';
	import { latestDownloadUrl } from '#lib/release.js';
	import { link } from '#lib/url.js';
	import PageIntro from '#lib/components/PageIntro.svelte';

	let { data }: PageProps = $props();

	const version = $derived(data.release.version);
	const setupName = $derived(setupFileName(version));
	const assets = $derived(downloadAssets(version));
	const steps = $derived(installSteps(version));
	const verifyBlocks = $derived(download.verify(version));
</script>

<svelte:head>
	<title>{site.meta.download.title}</title>
	<meta name="description" content={site.meta.download.description} />
</svelte:head>

<PageIntro eyebrow={download.eyebrow} title={download.title} lead={download.lead}>
	{#snippet extra()}
		<p class="version-chip">{download.versionPrefix} v{version}</p>
	{/snippet}
</PageIntro>

<section class="dl-hero">
	<div class="wrap">
		<div class="primary-card card">
			<div class="primary-copy">
				<p class="eyebrow">Windows 10/11</p>
				<h2>{download.primaryLabel}</h2>
				<p class="file-name tnum">{setupName}</p>
				<p class="primary-note">{download.primaryNote}</p>
				<div class="cta-row primary-actions">
					<a
						class="btn btn-primary btn-lg"
						href={latestDownloadUrl(setupName)}
						target="_blank"
						rel="noopener"
					>
						{download.primaryLabel}<span class="sr-only"> ({ui.opensExternal})</span>
					</a>
					<a
						class="btn btn-ghost"
						href={data.release.htmlUrl}
						target="_blank"
						rel="noopener"
					>
						{download.releasesLabel}<span class="sr-only"> ({ui.opensExternal})</span>
					</a>
				</div>
				<p class="hint">{download.primaryHint}</p>
			</div>
			<div class="ticket" aria-hidden="true">
				<span class="ticket-tag">{download.primaryBadge}</span>
				<span class="ticket-kind">Setup</span>
				<strong class="ticket-ver tnum">v{version}</strong>
				<span class="ticket-os">Windows 10/11</span>
			</div>
		</div>
	</div>
</section>

<section class="section-tight wrap" id="files" aria-labelledby="files-title">
	<div class="section-head">
		<h2 id="files-title">{download.assetsTitle}</h2>
		<p class="lead">{download.assetsNote}</p>
	</div>

	<div class="table-wrap">
		<table class="data-table stack-table">
			<thead>
				<tr>
					{#each download.tableHead as head (head)}
						<th scope="col">{head}</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each assets as asset (asset.name)}
					<tr>
						<td data-label={download.tableHead[0]}>
							<span class="file-cell">
								<a
									class="file-link tnum"
									href={latestDownloadUrl(asset.name)}
									target="_blank"
									rel="noopener"
								>
									{asset.name}<span class="sr-only"> ({ui.opensExternal})</span>
								</a>
								{#if asset.primary}
									<span class="tag-example">{download.primaryBadge}</span>
								{/if}
							</span>
						</td>
						<td data-label={download.tableHead[1]}>{asset.platform}</td>
						<td data-label={download.tableHead[2]}>{asset.note}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<section class="section-tight wrap" id="steps" aria-labelledby="steps-title">
	<div class="section-head">
		<h2 id="steps-title">{download.stepsTitle}</h2>
		<p class="lead">{download.stepsNote}</p>
	</div>

	<div class="steps-grid">
		{#each steps as method (method.id)}
			<article class="step-card card" id={method.id}>
				<p class="step-label">{method.label}</p>
				<h3>{method.title}</h3>
				<ol>
					{#each method.steps as line (line)}
						<li>{line}</li>
					{/each}
				</ol>
			</article>
		{/each}
	</div>

	<div class="verify card" id="verify">
		<h3>{download.verifyTitle}</h3>
		<div class="verify-grid">
			{#each verifyBlocks as block (block.label)}
				<div>
					<p class="verify-label">{block.label}</p>
					<pre class="code-block"><code>{block.code}</code></pre>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="section-tight wrap" id="details" aria-labelledby="details-title">
	<h2 id="details-title" class="sr-only">{download.requirementsTitle}</h2>
	<div class="info-grid">
		<article class="info-card card">
			<h3>{download.requirementsTitle}</h3>
			<ul>
				{#each download.requirements as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</article>

		<article class="info-card card" id="data">
			<h3>{download.dataTitle}</h3>
			<ul>
				{#each download.dataPoints as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</article>

		<article class="info-card card" id="uninstall">
			<h3>{download.uninstallTitle}</h3>
			<ul>
				{#each download.uninstall as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</article>

		<article class="info-card card accent" id="update">
			<h3>{download.updateTitle}</h3>
			<p>{download.updateText}</p>
			<p class="more-link">
				<a href={link(download.updateLink.href)}>{download.updateLink.label}</a>
			</p>
		</article>
	</div>

	<p class="license-note">
		{download.licenseNote}
		<a href={download.licenseLink.href} target="_blank" rel="noopener">
			{download.licenseLink.label}<span class="sr-only"> ({ui.opensExternal})</span>
		</a>
	</p>
</section>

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

	.dl-hero {
		padding-block: clamp(22px, 3.5vw, 40px) clamp(8px, 1.5vw, 16px);
	}

	.primary-card {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: clamp(20px, 4vw, 48px);
		align-items: center;
		border-top: 4px solid var(--blue);
	}

	.file-name {
		margin-top: 4px;
		color: var(--ink);
		font-size: clamp(0.98rem, 0.85rem + 0.4vw, 1.12rem);
		font-weight: 600;
		overflow-wrap: anywhere;
	}

	.primary-note {
		margin-top: 6px;
		color: var(--ink-2);
		font-size: 16px;
	}

	.primary-actions {
		margin-top: 18px;
	}

	.hint {
		margin-top: 10px;
		color: var(--ink-3);
		font-size: 13.5px;
	}

	.ticket {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1px;
		min-width: 172px;
		padding: 18px 22px 16px;
		border: 1px dashed var(--line-strong);
		border-radius: var(--radius);
		background:
			repeating-linear-gradient(
				0deg,
				transparent 0,
				transparent 26px,
				rgba(217, 210, 194, 0.55) 26px,
				rgba(217, 210, 194, 0.55) 27px
			),
			var(--paper);
		text-align: center;
	}

	.ticket-tag {
		padding: 1px 10px;
		border: 1px solid rgba(179, 38, 30, 0.35);
		border-radius: 999px;
		background: var(--red-soft);
		color: var(--red);
		font-size: 12.5px;
		font-weight: 600;
	}

	.ticket-kind {
		margin-top: 8px;
		color: var(--ink-3);
		font-size: 12.5px;
		font-weight: 600;
		letter-spacing: 0.04em;
	}

	.ticket-ver {
		font-family: var(--font-serif);
		font-size: 2.2rem;
		font-weight: 700;
		line-height: 1.2;
		color: var(--ink);
	}

	.ticket-os {
		color: var(--ink-2);
		font-size: 12.5px;
	}

	.file-cell {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 8px;
	}

	.file-link {
		font-weight: 600;
		overflow-wrap: anywhere;
	}

	.steps-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
	}

	.step-card {
		scroll-margin-top: 130px;
	}

	.step-label {
		color: var(--blue);
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.03em;
	}

	.step-card h3 {
		margin-top: 2px;
		margin-bottom: 10px;
	}

	.step-card ol {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding-left: 1.35em;
		color: var(--ink-2);
		font-size: 16px;
		line-height: 1.72;
	}

	.step-card li {
		padding-left: 2px;
		overflow-wrap: anywhere;
	}

	.step-card li::marker {
		color: var(--blue);
		font-weight: 600;
	}

	.verify {
		margin-top: 16px;
	}

	.verify h3 {
		margin-bottom: 12px;
	}

	.verify-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
	}

	.verify-label {
		margin-bottom: 6px;
		color: var(--ink-3);
		font-size: 13px;
		font-weight: 600;
	}

	.info-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
	}

	.info-card {
		scroll-margin-top: 130px;
	}

	.info-card h3 {
		margin-bottom: 10px;
	}

	.info-card ul {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding-left: 1.2em;
		color: var(--ink-2);
		font-size: 16px;
		line-height: 1.72;
	}

	.info-card li::marker {
		color: var(--blue);
	}

	.info-card li {
		overflow-wrap: anywhere;
	}

	.info-card p {
		color: var(--ink-2);
		font-size: 16px;
		line-height: 1.78;
	}

	.info-card.accent {
		border-left: 4px solid var(--blue);
	}

	.more-link {
		margin-top: 10px;
		font-weight: 600;
	}

	.license-note {
		margin-top: 22px;
		color: var(--ink-3);
		font-size: 14px;
		line-height: 1.7;
	}

	@media (max-width: 900px) {
		.steps-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 760px) {
		.primary-card {
			grid-template-columns: minmax(0, 1fr);
		}

		.ticket {
			display: none;
		}

		.verify-grid,
		.info-grid {
			grid-template-columns: minmax(0, 1fr);
		}

		.stack-table thead {
			display: none;
		}

		.stack-table,
		.stack-table tbody,
		.stack-table tr,
		.stack-table td {
			display: block;
			width: 100%;
		}

		.stack-table tr {
			padding: 12px 14px;
			border-bottom: 1px solid var(--line);
		}

		.stack-table tr:last-child {
			border-bottom: 0;
		}

		.stack-table td {
			padding: 3px 0;
			border: 0;
			font-size: 16px;
			line-height: 1.65;
			overflow-wrap: anywhere;
		}

		.stack-table td[data-label]::before {
			content: attr(data-label) ': ';
			color: var(--ink-3);
			font-size: 12.5px;
			font-weight: 600;
		}
	}
</style>
