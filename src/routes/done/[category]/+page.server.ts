// @ts-nocheck

import { db, EJSON } from '#lib/mongo.js';
import { ObjectId } from 'mongodb';
import { redirect, fail } from '@sveltejs/kit';

const dbtodos = db.collection('todos');

export const load: PageServerLoad = async ({ locals, params }) => {
	//@ts-ignore
	const category = params.category;

	const a = await db.collection('todos').findOne({
		userId: locals.user.id
	});

	if (!locals.user) {
		redirect(303, '/');
	}

	const userTodos = await db.collection('todos').findOne({
		//@ts-ignore
		userId: locals.user.id
	});

	let activeTodos = [];
	let categories = [];

	if (userTodos) {
		if (userTodos.categories) {
			categories = userTodos.categories;
		}

		for (const todo of userTodos.todos) {
			if (todo.done === true && todo.category === category) {
				activeTodos.push(todo);
			}
		}
	}
	activeTodos = activeTodos.toReversed();
	// console.log(activeTodos);
	return {
		//@ts-ignore

		todos: EJSON.serialize(activeTodos),
		category: category
	};
};
