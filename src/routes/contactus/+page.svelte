<script>
	import Card from "$lib/components/Card.svelte";
	import Button from "$lib/components/Button.svelte";
</script>

<Card title="Contact Us">
	<h1 class="text-preset-1 text-center">[ Contact Us ]</h1>
	<Card title="Email">
		<div class="contact-people">
			<span class="text-bold">For now:</span>
			<p class="text-body">mzuckerb@fas</p>
		</div>
	</Card>
	<div class="contact-actions">
		<Button href="/">Home</Button>
	</div>
</Card>

<style>
	.contact-people {
		display: grid;
		grid-template-columns: 1fr 4fr;
		gap: 24px;
	}

	.contact-actions {
		display: flex;
		justify-content: center;
		padding: 12px 0 0 0;
	}
</style>
