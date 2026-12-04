<script>
	import { enhance } from '$app/forms';
	let { data } = $props();
</script>

<form action="?/add" method="post">
	<input type="text" name="todotxt" />
	<button type="submit">add todo</button>
</form>

{#each data.todos as todo (todo.todo)}
	<form method="POST" action="?/complete" use:enhance>
		<input type="hidden" name="id" value={todo.id.$oid} />
		<label class:done={todo.done}>
			<input
				type="checkbox"
				name="done"
				checked={todo.done}
				onchange={(e) => e.currentTarget.form?.requestSubmit()}
			/>
			<a href="/todo/{todo.id.$oid}">{todo.todo}</a>
			<p>{todo.done}</p>
		</label>
	</form>
{/each}
