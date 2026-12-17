<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		eyebrow: string;
		title: string;
		lead?: string;
		center?: boolean;
		extra?: Snippet;
	}

	let { eyebrow, title, lead, center = false, extra }: Props = $props();
</script>

<header class="page-intro section-tight" class:center>
	<div class="wrap">
		<div class="intro-inner">
			<p class="eyebrow">{eyebrow}</p>
			<h1>{title}</h1>
			{#if lead}
				<p class="lead">{lead}</p>
			{/if}
			{#if extra}
				{@render extra()}
			{/if}
		</div>
	</div>
</header>

<style>
	.page-intro {
		padding-top: clamp(30px, 4.5vw, 56px);
		padding-bottom: clamp(20px, 3vw, 36px);
		border-bottom: 1px solid var(--line);
		background:
			radial-gradient(900px 280px at 85% -20%, rgba(239, 246, 255, 0.95), transparent 70%),
			transparent;
	}

	.intro-inner {
		display: flex;
		flex-direction: column;
		gap: 12px;
		max-width: 840px;
	}

	.center .intro-inner {
		margin-inline: auto;
		align-items: center;
		text-align: center;
	}

	h1 {
		font-size: clamp(1.9rem, 1.3rem + 2.4vw, 3rem);
	}
</style>
