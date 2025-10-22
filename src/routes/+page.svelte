<script>
	import Button from "$lib/components/Button.svelte";
	import Card from "$lib/components/Card.svelte";
</script>

<Card title="Welcome to Thefacebook!">
	<div class="home">
		<h1 class="text-h1 text-center">[ Welcome to Thefacebook ]</h1>
		<p class="text-body">
			Thefacebook is an online directory that connects people through social networks at colleges.
		</p>
		<h2 class="text-h2">
			We have opened up Thefacebook for popular consumption at
			<span class="text-bold">Harvard University</span>.
		</h2>
		<p class="text-body">You can use Thefacebook to:</p>
		<ul>
			<li class="text-body">Search for people at your school</li>
			<li class="text-body">Find out who is in your classes</li>
			<li class="text-body">Look up your friends' friends</li>
			<li class="text-body">See a visualization of your social network</li>
		</ul>
		<p>To get started, click below to register. If you have already registered, you can log in.</p>
		<div class="home-actions">
			<Button href="/register">Register</Button>
			<Button href="/login">Login</Button>
		</div>
	</div>
</Card>

<style>
	.home {
		display: flex;
		flex-direction: column;
		gap: 24px;
		padding: 0 48px;
	}

	.home .home-actions {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 12px;
	}
</style>
