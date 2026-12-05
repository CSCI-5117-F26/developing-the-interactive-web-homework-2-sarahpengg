<script>
// @ts-nocheck

	let { data } = $props();
</script>

<section class="section">
	<div class="container">
		<h1 class="title">Finished Tasks</h1>

		{#each data.todos as todo (todo.id.$oid)}
			<div class="box mb-3">
				<div class="is-flex is-align-items-center">
					<p class="ml-3">{todo.todo}</p>
				</div>
			</div>
		{/each}
	</div>
</section>
