<script>
	let { data } = $props();
</script>

<h1>Finished Tasks</h1>

{#each data.todos as todo (todo.todo)}
		<p>{todo.todo}</p>
{/each}
