<script lang="ts">
	import { ui } from '#lib/content/site.js';
	import { img } from '#lib/url.js';

	interface Props {
		src: string;
		alt: string;
		caption: string;
		url?: string;
		eager?: boolean;
	}

	let { src, alt, caption, url, eager = false }: Props = $props();
</script>

<figure class="shot">
	<div class="frame">
		<div class="bar" aria-hidden="true">
			<span class="dot"></span>
			<span class="dot"></span>
			<span class="dot"></span>
			{#if url}
				<span class="addr">{url}</span>
			{/if}
		</div>
		<img
			src={img(src)}
			{alt}
			width="1440"
			height="900"
			loading={eager ? 'eager' : 'lazy'}
			decoding="async"
		/>
	</div>
	<figcaption>{ui.shotAltPrefix}{caption}</figcaption>
</figure>

<style>
	.shot {
		margin: 0;
		min-width: 0;
	}

	.frame {
		overflow: hidden;
		border: 1px solid var(--shot-border, var(--line));
		border-radius: var(--radius);
		background: var(--paper-2);
		box-shadow: var(--shot-shadow, var(--shadow-paper));
	}

	.bar {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 9px 12px;
		border-bottom: 1px solid var(--shot-border, var(--line));
		background: var(--shot-bar, var(--paper-3));
	}

	.dot {
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--line-strong);
		opacity: 0.7;
	}

	.addr {
		flex: 1;
		min-width: 0;
		margin-left: 6px;
		padding: 3px 12px;
		overflow: hidden;
		border: 1px solid var(--shot-border, var(--line));
		border-radius: 999px;
		background: var(--shot-addr, var(--paper-2));
		color: var(--shot-caption, var(--ink-3));
		font-size: 12.5px;
		line-height: 1.6;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	img {
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 10;
		object-fit: cover;
		object-position: top center;
		background: var(--paper-3);
	}

	figcaption {
		margin-top: 10px;
		color: var(--shot-caption, var(--ink-3));
		font-size: 15px;
		line-height: 1.6;
	}
</style>
