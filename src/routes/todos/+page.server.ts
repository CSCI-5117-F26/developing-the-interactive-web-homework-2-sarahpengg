import { redirect } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.js';
import { ObjectId } from 'mongodb';

const dbtodos = await db.collection('todos');
export const load: PageServerLoad = async ({ locals }) => {
	//@ts-ignore

	if (!locals.user) {
		redirect(303, '/');
	}
	try {
		await db.command({ ping: 1 });
		console.log('MongoDB connected successfully');
	} catch (err) {
		console.error('MongoDB connection failed:', err);
		throw err;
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
		todos: EJSON.serialize(activeTodos),
		categories: categories
	};
};
export const actions = {
	//@ts-ignore
	add: async ({ request, locals }) => {
		//@ts-ignore

		if (!locals.user) {
			redirect(303, '/');
		}
		const data = await request.formData();
		const todotxt = data.get('todotxt');
		const addTodo = {
			id: new ObjectId(),
			//@ts-ignore
			todo: todotxt.trim(),
			done: false,
			category: null,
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
				'todos.id': new ObjectId(id)
			},
			{
				$set: {
					'todos.$.done': true
				}
			}
		);
	},
	createCategory: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}
		const data = await request.formData();
		const category = data.get('category');
		const name = category.trim();
		if (typeof category !== 'string') {
			redirect(404, '/404');
		}

		console.log(data);
		await dbtodos.updateOne(
			{
				//@ts-ignore
				userId: locals.user.id
			},
			{
				$addToSet: {
					categories: name
				}
			}
		);
	},
	deleteCategory: async ({ request, locals }) => {
		if (!locals.user) {
			redirect(303, '/');
		}
		const data = await request.formData();
		const category = data.get('category');
		if (typeof category !== 'string') {
			redirect(404, '/404');
		}

		console.log(data);
		await dbtodos.updateOne(
			{
				userId: locals.user.id
			},
			{
				$pull: {
					categories: category
				},
				$set: {
					'todos.$[task].category': null
				}
			},
			{
				arrayFilters: [{ 'task.category': category }]
			}
		);
	}
};
