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
			if (todo.done === false && todo.category === category) {
				activeTodos.push(todo);
			}
		}
	}
	activeTodos = activeTodos.toReversed();
	// console.log(activeTodos);
	return {
		//@ts-ignore

		name: locals.user.name,
		todos: EJSON.serialize(activeTodos),
		categories: categories,
		category: category
	};
};

export const actions = {
	//@ts-ignore
	add: async ({ request, locals, params }) => {
		//@ts-ignore

		if (!locals.user) {
			redirect(303, '/');
		}
		const data = await request.formData();
		const todotxt = data.get('todotxt');
		const category = params.category;
		console.log('this' + category);
		const addTodo = {
			id: new ObjectId(),
			//@ts-ignore
			todo: todotxt.trim(),
			done: false,
			category: category,
			time: new Date()
		};
		await dbtodos.updateOne(
			//@ts-ignore
			{ userId: locals.user.id },
			{
				//@ts-ignore
				$push: {
					todos: addTodo
				}
			},
			{ upsert: true }
		);
	},
	//@ts-ignore
	complete: async ({ request, locals }) => {
		//@ts-ignore
		if (!locals.user) {
			redirect(303, '/');
		}
		const data = await request.formData();
		const id = data.get('id');

		console.log(data);
		await dbtodos.updateOne(
			{
				//@ts-ignore
				userId: locals.user.id,
				todos: {
					$elemMatch: {
						id: new ObjectId(id),
						category: params.category
					}
				}
			},
			{
				$set: {
					'todos.$.done': true
				}
			}
		);
	}
};
