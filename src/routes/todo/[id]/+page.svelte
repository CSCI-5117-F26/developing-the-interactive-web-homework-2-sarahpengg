<script>
	import { enhance } from '$app/forms';

	let { data, form } = $props();
</script>

<h1>Task</h1>

<form method="POST" action="?/edit" use:enhance>
	<textarea name="todotxt" rows="8" required>{data.todo.todo}</textarea>

	<button type="submit">update task</button>
</form>

{#if form?.success}
	<p>changes saved!</p>
{/if}

{#if data.todo.done}
	<p>Completed</p>
{:else}
	<form method="POST" action="?/complete" use:enhance>
		<button type="submit">Mark as done</button>
	</form>
{/if}
