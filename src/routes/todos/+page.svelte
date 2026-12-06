<script>
// @ts-nocheck

	import { enhance } from '$app/forms';

	let { data, form } = $props();
</script>

<section class="section">
	<div class="container">
		<div class="columns">
			<div class="column is-one-quarter">
				<aside class="menu">
					<p class="menu-label">Categories</p>

					{#each data.categories as category}
						<div class="is-flex is-align-items-center mb-3">
							<a href="/todos/{category}">
								{category}
							</a>

							<form method="POST" action="?/deleteCategory" class="ml-auto">
								<input type="hidden" name="category" value={category} />

								<button class="button is-small is-danger is-light" type="submit"> Delete </button>
							</form>
						</div>
					{/each}

					<form method="POST" action="?/createCategory" use:enhance>
						<div class="field">
							<input class="input" name="category" placeholder="New category" required />
						</div>

						<button class="button is-primary" type="submit"> Add Category </button>
					</form>
				</aside>
			</div>

			<div class="column">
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

									{#if data.categories.includes(todo.category)}
										<span class="tag is-info is-light ml-auto">
											{todo.category}
										</span>
									{/if}
								</a>
							</label>
						</div>
					</form>
				{:else}
					<p>No tasks yet.</p>
				{/each}
			</div>
		</div>
	</div>
</section>
