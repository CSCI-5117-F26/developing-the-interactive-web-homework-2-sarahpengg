<script>
	import { enhance } from '$app/forms';

	let { data, form } = $props();

	let todotxt = $state('');
	let selectedCategory = $state('');

	$effect(() => {
		todotxt = data.todo.todo;
		selectedCategory = data.todo.category || '';
	});
</script>

<section class="section">
	<div class="container">
		<h1 class="title">Task</h1>

		<div class="box">
			<form method="POST" action="?/edit" use:enhance>
				<div class="field">
					<label class="label" for="category">Category</label>

					<div class="select is-fullwidth">
						<select name="category" id="category">
							<option value="" selected={!data.categories.includes(data.todo.category)}>
								No Category
							</option>

							{#each data.categories as category}
								<option value={category} selected={data.todo.category === category}>
									{category}
								</option>
							{/each}
						</select>
					</div>
				</div>
				<div class="field">
					<label class="label" for="todotxt">Task Description</label>

					<textarea
						class="textarea"
						id="todotxt"
						name="todotxt"
						rows="8"
						required
						bind:value={todotxt}>{data.todo.todo}</textarea
					>
				</div>

				<button class="button is-primary" type="submit"> Update Task </button>
			</form>

			{#if form?.success}
				<p class="has-text-success mt-3">Changes saved!</p>
			{/if}

			<hr />

			{#if data.todo.done}
				<span class="tag is-success is-medium"> Completed </span>
			{:else}
				<form method="POST" action="?/complete" use:enhance>
					<input type="hidden" name="id" value={data.todo.id.$oid} />
					<button class="button is-success is-outlined" type="submit"> Mark as done </button>
				</form>
			{/if}
		</div>
	</div>
</section>
