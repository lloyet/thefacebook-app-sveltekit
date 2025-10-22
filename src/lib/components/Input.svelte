<script>
	let { id, inline = false, children = undefined, ...restProps } = $props();
</script>

<div class={["input-wrapper", inline && "input-wrapper-inline"]}>
	<label class="input-label" for={id}>{@render children?.()}</label>
	<input {id} class="input" {...restProps} />
</div>

<style>
	.input-wrapper {
		display: grid;
		grid-template-columns: auto;
		gap: 4px;
	}

	.input-wrapper.input-wrapper-inline .input-label {
		justify-self: start;
	}

	.input-wrapper .input-label {
		justify-self: end;
	}

	.input-wrapper.input-wrapper-inline {
		grid-template-columns: 1fr 1fr;
	}

	.input-wrapper .input {
		border: thin solid var(--blue-700);
		background-color: var(--grey);
		color: var(--grey-text);
		padding: 4px;
	}

	.input-wrapper .input::placeholder {
		color: var(--grey-text);
	}
</style>
