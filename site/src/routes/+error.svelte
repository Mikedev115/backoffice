<script lang="ts">
	import { notFound, site } from '#lib/content/site.js';
	import { link } from '#lib/url.js';
</script>

<svelte:head>
	<title>{site.meta.notFound.title}</title>
	<meta name="description" content={site.meta.notFound.description} />
</svelte:head>

<section class="section wrap error-page">
	<div class="error-inner">
		<p class="eyebrow">{notFound.eyebrow}</p>
		<h1>{notFound.title}</h1>
		<p class="lead">{notFound.text}</p>
		<div class="cta-row">
			<a class="btn btn-primary" href={link(notFound.home.href)}>{notFound.home.label}</a>
			<a class="btn btn-ghost" href={link(notFound.docs.href)}>{notFound.docs.label}</a>
		</div>
	</div>
</section>

<style>
	.error-page {
		min-height: 55vh;
		display: flex;
		align-items: center;
	}

	.error-inner {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 12px;
		max-width: 640px;
	}

	.error-inner .cta-row {
		margin-top: 10px;
	}
</style>
