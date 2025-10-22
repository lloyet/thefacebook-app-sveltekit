<script>
	import "$lib/styles.css";

	import Card from "$lib/components/Card.svelte";
	import Button from "$lib/components/Button.svelte";
	import Input from "$lib/components/Input.svelte";

	import favicon from "$lib/assets/favicon.svg";
	import LogoLeft from "$lib/assets/logo-left.webp";
	import LogoRight from "$lib/assets/logo-right.webp";

	/** @type {import('./$types').LayoutProps} */
	let { data, children } = $props();

	let user = data.user;
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="root">
	<header class="header">
		<img class="header-img" src={LogoLeft} alt="logo-left" />
		<nav class="header-nav">
			<a href="/">
				<img src={LogoRight} alt="logo-right" />
			</a>
			<ul class="list">
				{#if !user}
					<li class="list-elem">
						<a href="/login">login</a>
					</li>
					<li class="list-elem">
						<a href="/register">register</a>
					</li>
					<li class="list-elem">
						<a href="/about">about</a>
					</li>
				{:else}
					<li class="list-elem">
						<a href="/">home</a>
					</li>
					<li class="list-elem">
						<a href="/search">search</a>
					</li>
					<li class="list-elem">
						<a href="/global">global</a>
					</li>
					<li class="list-elem">
						<a href="/social">social net</a>
					</li>
					<li class="list-elem">
						<a href="/invite">invite</a>
					</li>
					<li class="list-elem">
						<a href="/faq">faq</a>
					</li>
					<li class="list-elem">
						<form method="POST" action="/logout">
							<Button type="submit" text>logout</Button>
						</form>
					</li>
				{/if}
			</ul>
		</nav>
	</header>
	<main class="main">
		<aside>
			<Card dashed>
				<form class="quick-login-form">
					<Input id="quick-email" name="email" type="email" autocomplete="email" required>
						Email:
					</Input>
					<Input
						id="quick-password"
						name="password"
						type="password"
						autocomplete="current-password"
						required
					>
						Password:
					</Input>
					<div class="quick-login-actions">
						<Button type="submit">Login</Button>
						<Button href="/register" type="button">Register</Button>
					</div>
				</form>
			</Card>
		</aside>
		<aside class="aside-right">
			<div class="content">{@render children?.()}</div>
			<footer class="footer">
				<nav class="footer-nav">
					<ul class="footer-ul">
						<li>
							<Button class="blue-500-text" href="/about" text>about</Button>
						</li>
						<li>
							<Button class="blue-500-text" href="/contactus" text>contact</Button>
						</li>
						<li>
							<Button class="blue-500-text" href="/faq" text>faq</Button>
						</li>
						<li>
							<Button class="blue-500-text" href="/terms" text>terms</Button>
						</li>
						<li>
							<Button class="blue-500-text" href="/privacy" text>privacy</Button>
						</li>
					</ul>
					<p class="text-body" style="margin-left: 48px;">a Mark Zuckerberg production</p>
					<p class="text-body" style="margin-left: 82px;">Thefacebook © 2004</p>
				</nav>
			</footer>
		</aside>
	</main>
</div>

<style>
	.root {
		display: flex;
		flex-direction: column;
		border: thin solid var(--blue-700);
		max-width: 65%;
		margin: 0 auto;
	}

	.header {
		display: grid;
		grid-template-columns: 1fr 1fr;
		background-color: var(--blue-700);
		color: var(--blue-700-text);
	}

	.header .header-img {
		height: 100%;
	}

	.header .header-nav {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 12px;
	}

	.header .header-nav .list {
		display: flex;
		margin: 0;
		padding: 0 0 8px 0;
		gap: 12px;
		list-style: none;
	}

	.header-nav a,
	.header-nav a:visited {
		color: var(--blue-700-text);
		text-decoration: none;
		cursor: pointer;
	}

	.main {
		padding: 8px;
		display: grid;
		grid-template-columns: 1fr 3fr;
		gap: 0 12px;
	}

	.quick-login-form {
		display: flex;
		flex-direction: column;
	}

	.quick-login-actions {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 12px;
		align-self: center;
		margin: 4px 0 0 0;
	}

	.aside-right {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.footer {
		display: flex;
		flex-direction: column;
	}

	.footer .footer-nav {
		margin: 0 0 0 48px;
	}

	.footer .footer-ul {
		display: flex;
		flex-direction: row;
		gap: 12px;
		list-style: none;
	}
</style>
