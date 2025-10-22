<script>
	import Card from "$lib/components/Card.svelte";
	import Button from "$lib/components/Button.svelte";
	import Input from "$lib/components/Input.svelte";

	let { data, form } = $props();

	const profiles = data.profiles;
</script>

<Card title="Search Profile">
	<h1 class="text-preset-1 text-center">[ Search ]</h1>
	<p class="text-preset-body text-center" style="padding: 0 48px 12px 48px">
		Search for people and facebook them to lookup their profile and chat with.
	</p>
	<form class="search-form" method="POST">
		<Input id="search" name="search" type="text" />
		<Button type="submit">Search</Button>
	</form>
	{#if profiles.length !== 0}
		<Card title="Your search">
			<div class="search-wrapper">
				{#each profiles as profile (profile.id)}
					<div class="search-result">
						<Button class="black-text" href={`/profile/${profile.id}`} text>
							<div class="search-profile">
								<img class="profile-picture" src={profile.picture} alt="picture" />{" "}
								<p class="primary-text text-preset-body">
									{profile.name}
								</p>
							</div>
						</Button>
					</div>
				{/each}
			</div>
		</Card>
	{/if}
</Card>

<style>
	.search-form {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 24px;
		margin: 12px 0;
	}

	.search-profile {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.profile-picture {
		max-width: 100px;
	}

	.search-wrapper {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr 1fr;
		gap: 4px 8px;
	}

	.search-wrapper .search-result {
		display: flex;
		align-items: center;
		flex-direction: column;
		gap: 4px;
	}
</style>
