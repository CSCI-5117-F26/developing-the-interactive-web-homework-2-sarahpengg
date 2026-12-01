<script>
	// @ts-nocheck

	import { enhance } from '$app/forms';
	let { data } = $props();
</script>

<h1>Tasks</h1>
{#each data.todos as todo (todo.id)}
	<form method="post" action="?/complete" use:enhance>
		<input type="hidden" name="id" value={todo.id.$oid} />
		<label class:done={todo.done}>
			<input
				type="checkbox"
				name="done"
				checked={todo.done}
				onchange={(e) => e.currentTarget.form?.requestSubmit()}
			/>
			<a href="/todo/{todo.id.$oid}">{todo.todo}</a>
		</label>
	</form>
{/each}
