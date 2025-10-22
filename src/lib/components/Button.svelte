<script>
	let { href = "", text = false, children, ...restProps } = $props();
</script>

{#if !!href}
	<a {...restProps} class={["btn", text && "btn-text", restProps.class]} {href}>
		{@render children?.()}
	</a>
{:else}
	<button {...restProps} class={["btn", text && "btn-text", restProps.class]}>
		{@render children?.()}
	</button>
{/if}

<style>
	.btn {
		padding: 2px;
		font-family: inherit;
		font-size: inherit;
		color: var(--blue-500-text);
		background-color: var(--blue-500);
		border: none;
		border-bottom: 2px solid var(--blue-700);
		border-right: 2px solid var(--blue-700);
		text-align: center;
		cursor: pointer;
		text-decoration: none;
	}

	.btn.btn-text {
		background-color: transparent;
		border: none;
		padding: 0;
	}

	.btn:visited {
		text-decoration: none;
		color: var(--blue-500-text);
	}
</style>
