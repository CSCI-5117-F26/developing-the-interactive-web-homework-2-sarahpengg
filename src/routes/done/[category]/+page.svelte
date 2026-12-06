<script>
// @ts-nocheck

	let { data } = $props();
</script>

<section class="section">
	<div class="container">
		<h1 class="title">
			{data.category} : Finished Tasks
		</h1>

		{#each data.todos as todo (todo.id.$oid)}
			<div class="box is-flex is-align-items-center">
				<a class="ml-3" href="/todo/{todo.id.$oid}">
					{#if todo.todo.length > 50}
						{todo.todo.slice(0, 50)}...
					{:else}
						{todo.todo}
					{/if}
				</a>
			</div>
		{:else}
			<p>No complete tasks</p>
		{/each}

		<a class="button is-light mt-4" href="/todos/{encodeURIComponent(data.category)}">
			{data.category}
		</a>
	</div>
</section>
