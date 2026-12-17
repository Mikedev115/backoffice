<script lang="ts">
	import { docsCli, docsNav, site } from '#lib/content/site.js';
	import { link } from '#lib/url.js';
	import PageIntro from '#lib/components/PageIntro.svelte';
	import DocSidebar from '#lib/components/DocSidebar.svelte';
</script>

<svelte:head>
	<title>{site.meta.cli.title}</title>
	<meta name="description" content={site.meta.cli.description} />
</svelte:head>

<PageIntro eyebrow={docsCli.eyebrow} title={docsCli.title} lead={docsCli.lead} />

<div class="docs-shell wrap">
	<DocSidebar />
	<article class="docs-main doc-article">
		<section id="rules">
			<h2>{docsCli.rulesTitle}</h2>
			<ul class="prose-list">
				{#each docsCli.rules as rule (rule)}
					<li>{rule}</li>
				{/each}
			</ul>
		</section>

		<section id="commands">
			<h2>{docsCli.groupsTitle}</h2>
			<div class="cmd-groups">
				{#each docsCli.groups as group (group.title)}
					<div class="cmd-group">
						<h3>{group.title}</h3>
						<div class="table-wrap">
							<table class="data-table stack-table">
								<thead>
									<tr>
										<th scope="col">{docsCli.tableHead[0]}</th>
										<th scope="col">{docsCli.tableHead[1]}</th>
									</tr>
								</thead>
								<tbody>
									{#each group.rows as row (row.command)}
										<tr>
											<td data-label={docsCli.tableHead[0]}>
												<code class="cmd tnum">{row.command}</code>
											</td>
											<td data-label={docsCli.tableHead[1]}>{row.text}</td>
										</tr>
									{/each}
								</tbody>
							</table>
						</div>
					</div>
				{/each}
			</div>
		</section>

		<section id="examples">
			<h2>{docsCli.examplesTitle}</h2>
			<div class="examples">
				{#each docsCli.examples as example (example.title)}
					<div class="example">
						<p class="code-label">{example.title}</p>
						<pre class="code-block"><code>{example.code.join('\n')}</code></pre>
					</div>
				{/each}
			</div>
		</section>

		<section id="http">
			<h2>{docsCli.httpTitle}</h2>
			<p>{docsCli.httpLead}</p>
			<dl class="http-list">
				{#each docsCli.httpGroups as group (group.name)}
					<div>
						<dt>{group.name}</dt>
						<dd><code>{group.routes}</code></dd>
					</div>
				{/each}
			</dl>
			<p class="field-note">{docsCli.httpNote}</p>
		</section>

		<div class="related">
			<h2>{docsCli.moreTitle}</h2>
			<ul class="related-links">
				{#each docsCli.more as item (item.href)}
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
	.cmd-groups {
		display: flex;
		flex-direction: column;
		gap: 22px;
		margin-top: 14px;
	}

	.cmd-group h3 {
		margin-bottom: 8px;
	}

	.cmd {
		display: inline-block;
		padding: 2px 7px;
		border: 1px solid var(--line);
		border-radius: 6px;
		background: var(--paper-3);
		color: var(--ink);
		font-size: 13px;
		line-height: 1.6;
		overflow-wrap: anywhere;
	}

	.examples {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.http-list {
		margin: 14px 0 0;
	}

	.http-list div {
		display: grid;
		grid-template-columns: minmax(120px, 190px) minmax(0, 1fr);
		gap: 12px;
		padding: 10px 0;
		border-bottom: 1px dashed var(--line);
	}

	.http-list dt {
		color: var(--ink);
		font-size: 15.5px;
		font-weight: 600;
		line-height: 1.7;
	}

	.http-list dd {
		margin: 0;
	}

	.http-list code {
		color: var(--ink-2);
		font-size: 14px;
		line-height: 1.8;
		overflow-wrap: anywhere;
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

	@media (max-width: 760px) {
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
		}

		.stack-table td[data-label]::before {
			content: attr(data-label) ': ';
			color: var(--ink-3);
			font-size: 12.5px;
			font-weight: 600;
			display: block;
		}

		.http-list div {
			grid-template-columns: minmax(0, 1fr);
			gap: 2px;
		}
	}
</style>
