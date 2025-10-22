<script>
	let { title = "", subtitle = "", dashed = false, children } = $props();
</script>

<section class={["card", dashed && "card-dashed"]}>
	{#if !!title || !!subtitle}
		<div class="titre">
			<h2 class="text-h2">{title}</h2>
			{#if !!subtitle}
				<h2 class="text-h2">{subtitle}</h2>
			{/if}
		</div>
	{/if}
	<div class="card-content">{@render children?.()}</div>
</section>

<style>
	.card {
		display: flex;
		flex-direction: column;
		border: thin solid var(--blue-700);
		gap: 12px;
	}

	.card.card-dashed {
		border-style: dashed;
	}

	.card .titre {
		display: flex;
		justify-content: space-between;
		align-items: center;
		background-color: var(--blue-700);
		color: var(--blue-700-text);
		padding: 4px 2px;
	}

	.card .card-content {
		padding: 4px;
	}
</style>
