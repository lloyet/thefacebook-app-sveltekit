<script>
	import Card from "$lib/components/Card.svelte";
	import Button from "$lib/components/Button.svelte";
	import Input from "$lib/components/Input.svelte";
	import Select from "$lib/components/Select.svelte";

	/** @type {import('./$types').PageProps} */
	let { form, data } = $props();
</script>

<Card title="Registration">
	<div class="registration">
		<p class="text-body" style="width: 60%; align-self: center">
			To register for thefacebook.com, just fill in the four fields below. You will have a chance to
			enter additional information and submit a picture once you have registered.
		</p>
		<form class="register-form" style=" margin-top: 12px;" method="POST">
			{#if form?.email && form?.exists}
				<span class="text-error">Email already exists</span>
			{/if}
			<div class="register-form-inputs">
				<Input id="name" name="name" inline>Name:</Input>
				<Select
					id="status"
					name="status"
					options={[
						{ value: "student", text: "Student" },
						{
							value: "alumnus",
							text: "Alumnus/Alumna"
						},
						{ value: "faculty", text: "Faculty" },
						{ value: "staff", text: "Staff" }
					]}
					inline
				>
					Status:
				</Select>
				<Input id="email" name="email" inline requird>Email (harvard):</Input>
				<Input id="password" name="password" inline requird>Password*:(not fas)</Input>
			</div>
			<div class="register-accept">
				<Input id="terms" name="terms" type="checkbox" required />
				<p class="text-body">
					I have read and understood the{" "}
					<span class="primary-text"> Terms of Use </span>
					, and I agree to them.
				</p>
				<span>*</span>
				<p class="text-body">
					You can choose any password. It does not have to be, and should not be, your FAS password.
				</p>
			</div>
			<div class="register-form-actions">
				<Button href="/register">Register Now!</Button>
			</div>
		</form>
	</div>
</Card>

<style>
	.registration {
		display: flex;
		flex-direction: column;
	}

	.register-form {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
	}

	.register-form .register-form-inputs {
		display: grid;
		grid-template-rows: 1fr 1fr;
		gap: 4px;
	}

	.register-form .register-form-actions {
		display: flex;
		gap: 12px;
		align-self: center;
	}

	.register-accept {
		display: grid;
		grid-template-columns: 1fr 4fr;
		grid-template-rows: auto;
		justify-items: center;
		gap: 12px;
		width: 66%;
		margin: 12px 0 0 0;
	}
</style>
