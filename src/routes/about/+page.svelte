<script>
	import Card from "$lib/components/Card.svelte";
</script>

<Card title="About Thefacebook!">
	<div class="about">
		<h1 class="text-h1 text-center">[ About ]</h1>
		<Card title="The Project">
			<p class="text-body">
				Thefacebook is an online directory that connects people through social networks at colleges
				and universities.
			</p>
		</Card>
		<Card title="The People">
			<div class="about-people">
				<span class="blue-500-text"> Mark Zuckerberg </span>
				<p class="text-preset-body">Founder, Master and Commander, Enemy of the State.</p>
			</div>
			<div class="about-people">
				<span class="blue-500-text"> Eduardo Saverin </span>
				<p class="text-preset-body">Business Stuff, Corporate Stuff, Brazilian Affairs.</p>
			</div>
			<div class="about-people">
				<span class="blue-500-text"> Andrew McCollum </span>
				<p class="text-preset-body">Graphic Art, General Rockstar.</p>
			</div>
			<p class="text-preset-body blue-500-text" style="margin-top: 32px">Contact us.</p>
		</Card>
	</div>
</Card>

<style>
	.about {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}

	.about .about-people {
		display: grid;
		grid-template-columns: 1fr 4fr;
		margin: 12px 0 0 0;
	}
</style>
