<script lang="ts">
	let { children } = $props();
</script>

<nav class="navbar-menu is-active">
	<a href="/todos">todo list</a>
	<a href="/done">done</a>
</nav>

{@render children()}