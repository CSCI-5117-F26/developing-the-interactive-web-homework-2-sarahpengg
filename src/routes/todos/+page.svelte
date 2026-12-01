<script>
	// @ts-nocheck

	import { enhance } from '$app/forms';
	let { data } = $props();
</script>

<form action="?/add" method="post">
	<input type="text" name="todotxt" />
	<button type="submit"> add todo</button>
</form>

<h1>Tasks</h1>
{#each data.todos as todo (todo.id)}
	<a href="/todo/{todo.id.$oid}">{todo.todo}</a>
{/each}
