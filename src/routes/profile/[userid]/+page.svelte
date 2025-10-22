<script>
	import Card from "$lib/components/Card.svelte";
	import Button from "$lib/components/Button.svelte";

	let { data } = $props();

	const profile = data.profile;
</script>

<Card title={`${profile?.name}'s Profile`} subtitle="Puget Sound">
	<div class="profile-sections">
		<div class="profile-sections-left">
			<Card title="Picture">
				<div class="picture-wrapper">
					<img src={profile?.picture} alt="profile-picture" />
				</div>
			</Card>
			<Card>
				<div class="profile-actions">
					<Button class="blue-500-text" href="#" text>
						Send {profile?.name?.split(" ")[0]} a Message
					</Button>
					<hr class="profile-line" />
					<Button class="blue-500-text" href="#" text>
						Poke {profile?.name?.split(" ")[0]}
					</Button>
				</div>
			</Card>
			<Card title="Connection">
				<p class="text-preset-body text-center">
					You are in a relationship with{" "}
					{profile?.name?.split(" ")[0]}.
				</p>
			</Card>
			<Card title="Mutual Friends">
				<p class="text-preset-body">
					You have <span class="blue-500-text">19 friends</span> in common with {profile?.name}.
				</p>
			</Card>
			<Card title="Access">
				<p class="text-preset-body">
					{profile?.name?.split(" ")[0]} is currently logged from a non-residential location.
				</p>
			</Card>
			<Card title="Friends at Puget Sound">
				<div class="profile-sections-friends"></div>
			</Card>
		</div>
		<Card title="Information">
			<div class="profile-information-wrapper">
				<div class="profile-information">
					<h6 class="text-preset-body">Account Info:</h6>
					<div class="profile-section">
						<p class="text-preset-body">Name:</p>
						<p class="text-preset-body">
							{profile?.name}
						</p>
						<p class="text-preset-body">Member Since:</p>
						<p class="text-preset-body">
							{profile?.member_since}
						</p>
						<p class="text-preset-body">Last Update:</p>
						<p class="text-preset-body">
							{profile?.last_update}
						</p>
					</div>
				</div>
				<div class="profile-information">
					<p class="text-preset-body">Basic Info:</p>
					<div class="profile-section">
						<p class="text-preset-body">School:</p>
						<p class="text-preset-body">
							{profile?.school}
						</p>
						<p class="text-preset-body">Status:</p>
						<p class="text-preset-body">
							{profile?.status}
						</p>
						<p class="text-preset-body">Residence:</p>
						<p class="text-preset-body">
							{profile?.residence}
						</p>
						<p class="text-preset-body">Birthday:</p>
						<p class="text-preset-body">
							{profile?.birthday}
						</p>
						<p class="text-preset-body">Home Town:</p>
						<p class="text-preset-body">
							{profile?.home_town}
						</p>
						<p class="text-preset-body">High School:</p>
						<p class="text-preset-body">
							{profile?.high_school}
						</p>
					</div>
				</div>
				<div class="profile-information">
					<h6 class="text-preset-body">Contact Info:</h6>
					<div class="profile-section">
						<p class="text-preset-body">Email:</p>
						<p class="text-preset-body">
							{profile?.email}
						</p>
						<p class="text-preset-body">Screenname:</p>
						<p class="text-preset-body">
							{profile?.screenname}
						</p>
						<p class="text-preset-body">Mobile:</p>
						<p class="text-preset-body">
							{profile?.mobile}
						</p>
					</div>
				</div>
				<div class="profile-information">
					<h6 class="text-preset-body">Personal Info:</h6>
					<div class="profile-section">
						<h6 class="text-preset-body">Looking For:</h6>
						<p class="text-preset-body">
							{profile?.looking_for}
						</p>
						<h6 class="text-preset-body">Interested In:</h6>
						<p class="text-preset-body">
							{profile?.interested_in.join(", ")}
						</p>
						<h6 class="text-preset-body">Relationship Status:</h6>
						<p class="text-preset-body">
							{profile?.relationship_status}
						</p>
						<h6 class="text-preset-body">Political Views:</h6>
						<p class="text-preset-body">
							{profile?.political_views}
						</p>
						<h6 class="text-preset-body">Interests:</h6>
						<p class="text-preset-body">
							{profile?.interests.join(", ")}
						</p>
						<h6 class="text-preset-body">Favorite Music:</h6>
						<p class="text-preset-body">
							{profile?.favorite_music.join(", ")}
						</p>
						<h6 class="text-preset-body">Favorite Movies:</h6>
						<p class="text-preset-body">
							{profile?.favorite_movies.join(", ")}
						</p>
						<h6 class="text-preset-body">About Me:</h6>
						<p class="text-preset-body">
							{profile?.about_me}
						</p>
					</div>
				</div>
			</div>
		</Card>
	</div>
</Card>

<style>
	.profile-sections {
		display: grid;
		grid-template-columns: 250px 550px;
		gap: 12px;
	}

	.profile-sections .picture-wrapper {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.profile-sections .profile-sections-left {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.profile-sections .profile-sections-friends {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		gap: 12px;
	}

	.profile-actions {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.profile-line {
		width: 100%;
		border: none;
		height: 1px;
		background-color: var(--secondary-base, #3b5998);
	}

	.profile-information-wrapper {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.profile-information {
		display: flex;
		flex-direction: column;
	}

	.profile-information .profile-section {
		display: grid;
		grid-template-columns: 2fr 4fr;
		gap: 0 32px;
	}
</style>
