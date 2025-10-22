<script>
	import Button from "$lib/components/Button.svelte";
	import Input from "$lib/components/Input.svelte";
	import Card from "$lib/components/Card.svelte";

	let { form } = $props();
</script>

<Card title="Login">
	<div class="login">
		<h1 class="text-h1">[ Login ]</h1>
		<form class="login-form" method="POST">
			{#if form?.missing}
				<span class="text-error">Missing email or password</span>
			{:else if form?.badCredentials}
				<span class="text-error">Wrong credentials</span>
			{/if}
			<Input id="email" name="email" type="email" autocomplete="email" inline required>
				Email:
			</Input>

			<Input
				id="password"
				name="password"
				type="password"
				autocomplete="current-password"
				inline
				required
			>
				Password:
			</Input>
			<div class="login-form-action">
				<Button type="submit">Login</Button>
				<Button type="button">Register</Button>
			</div>
		</form>
		<p>
			If you have forgotten your password, click
			<span class="blue-500-text">here</span> to reset it.
		</p>
	</div>
</Card>

<style>
	.text-error {
		color: red;
	}

	.login {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
	}

	.login .login-form {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.login .login-form {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.login .login-form .login-form-action {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 8px;
		align-self: center;
	}
</style>
