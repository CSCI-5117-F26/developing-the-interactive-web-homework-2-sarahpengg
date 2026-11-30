<script lang="ts">
	let { children } = $props();
</script>

<nav>
	<a href="/todos">todo list</a>
	<a href="/done">done</a>
</nav>

{@render children()}