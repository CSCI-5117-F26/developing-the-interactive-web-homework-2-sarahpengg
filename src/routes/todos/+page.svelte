<script>
	// @ts-nocheck
	import { enhance } from '$app/forms';
	let { data } = $props();
</script>

<section class="section">
	<div class="container">
		<h1 class="title">Todo List</h1>

		<form action="?/add" method="POST">
			<div class="field has-addons">
				<div class="control is-expanded">
					<input class="input" type="text" name="todotxt" placeholder="Add Task" required />
				</div>

				<div class="control">
					<button class="button is-primary" type="submit"> Add Todo </button>
				</div>
			</div>
		</form>

		<hr />

		{#each data.todos as todo (todo.id.$oid)}
			<form method="POST" action="?/complete" use:enhance>
				<div class="box mb-3">
					<label class="checkbox is-flex is-align-items-center">
						<input type="hidden" name="id" value={todo.id.$oid} />

						<input
							type="checkbox"
							name="done"
							checked={todo.done}
							onchange={(e) => e.currentTarget.form?.requestSubmit()}
						/>

						<a class="ml-3" href="/todo/{todo.id.$oid}">
							{#if todo.todo.length > 50}
								{todo.todo.slice(0, 50)}...
							{:else}
								{todo.todo}
							{/if}
						</a>
					</label>
				</div>
			</form>
		{:else}
			<p class="has-text-grey">No Tasks</p>
		{/each}
	</div>
</section>
