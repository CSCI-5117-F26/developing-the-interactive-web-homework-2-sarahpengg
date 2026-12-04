<script>
	import { authClient } from '#lib/auth.client.ts';

	let { children } = $props();

	const session = authClient.useSession();
</script>

{#if $session.data?.user}
	<nav class="navbar-menu is-active has-background-light">
		<a class="navbar-item" href="/todos">Todo List</a>
		<a class="navbar-item" href="/done">Done</a>
	</nav>
{/if}

{@render children()}
