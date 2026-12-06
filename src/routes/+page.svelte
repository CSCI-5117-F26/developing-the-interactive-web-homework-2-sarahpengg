<script>
	import { authClient } from '#lib/auth.client';

	async function signIn() {
		console.log('Starting Vercel sign-in');
		try {
			const result = await authClient.signIn.social({
				provider: 'vercel',
				callbackURL: '/todos'
			});
			console.log('Sign-in result:', result);
		} catch (err) {
			console.error('Sign-in failed:', err);
		}
	}
</script>

<div class="hero is-fullheight has-background-light">
	<div class="hero-body">
		<div class="container has-text-centered">
			<h1 class="title is-1 has-text-dark mb-5">Hi, Please do things i am begging you</h1>

			<button onclick={signIn} class="button is-primary is-large is-outlined is-rounded">
				Sign In
			</button>
		</div>
	</div>
</div>
