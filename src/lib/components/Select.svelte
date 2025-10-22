<script>
	let {
		id = "",
		inline = false,
		options = [],
		defaultOption = { text: "", value: "" },
		children,
		...restProps
	} = $props();
</script>

<div class={["select-wrapper", !!inline && "select-wrapper-inline"]}>
	<label for={id}>{@render children?.()}</label>
	<select class="select" {id} {...restProps}>
		<option value={defaultOption.value}>
			{defaultOption.text}
		</option>
		{#each options as { value, text } (text)}
			<option {value}>
				{text}
			</option>
		{/each}
	</select>
</div>

<style>
	.select-wrapper {
		display: flex;
		flex-direction: column;
	}

	.select-wrapper.select-wrapper-inline {
		display: grid;
		grid-template-columns: 1fr 1fr;
	}

	.select-wrapper .select {
		background-color: var(--grey-base, #d9dfea);
		border: thin solid var(--secondary-base, #3b5998);
		width: max-content;
		color: var(--body-text, black);
	}
</style>
