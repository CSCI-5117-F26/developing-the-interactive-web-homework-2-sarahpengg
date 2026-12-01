<script lang="ts">
	let { children } = $props();
	import { authClient } from '#lib/auth.client.ts';
	const session = authClient.useSession();
</script>

{#if $session.data}
	<nav class="navbar-menu is-active has-background-light">
		<a class="navbar-item" href="/todos">todo list</a>
		<a class="navbar-item" href="/done">done</a>
	</nav>
{/if}
{@render children()}

<style></style>
