import type { PageServerLoad } from './$types';
import { db, EJSON } from '#lib/mongo.js';
import { redirect } from '@sveltejs/kit';
export const load: PageServerLoad = async ({ locals }) => {
	//@ts-ignore
	// if (!locals.user) {
	// 	redirect(303, '/');
	// }

	const userTodos = await db.collection('todos').findOne({
		//@ts-ignore
		userId: locals.user.id
	});

	let activeTodos = [];

	if (userTodos) {
		for (const todo of userTodos.todos) {
			if (todo.done === false) {
				activeTodos.push(todo);
			}
		}
	}
	activeTodos = activeTodos.toReversed();
	// console.log(activeTodos);
	return {
		//@ts-ignore

		name: locals.user.name,
		todos: EJSON.serialize(activeTodos)
	};
};
