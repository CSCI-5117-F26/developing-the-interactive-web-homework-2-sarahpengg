import type { PageServerLoad, Actions } from './$types';
import { redirect, error, fail } from '@sveltejs/kit';
import { db, EJSON } from '#lib/mongo.js';
import { ObjectId } from 'mongodb';

const dbtodos = db.collection('todos');

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) {
		redirect(303, '/404');
	}

	const doc = await dbtodos.findOne(
		{
			userId: locals.user.id,
			'todos.id': new ObjectId(params.id)
		},
		{
			projection: {
				'todos.$': 1,
				_id: 0
			}
		}
	);

	if (!doc) {
		error(404, 'Todo not found');
	}

	const item = doc.todos[0];

	return {
		todo: EJSON.serialize(item)
	};
};

export const actions = {
	edit: async ({ request, params, locals }) => {
		if (!locals.user) {
			redirect(303, '/404');
		}

		if (!ObjectId.isValid(params.id)) {
			error(404, 'Todo not found');
		}

		const data = await request.formData();
		const todotxt = data.get('todotxt');


		const result = await dbtodos.updateOne(
			{
				userId: locals.user.id,
				'todos.id': new ObjectId(params.id)
			},
			{
				$set: {
					'todos.$.todo': todotxt.trim()
				}
			}
		);

		if (result.matchedCount === 0) {
			error(404, 'Todo not found');
		}

		return { success: true };
	},

	complete: async ({ request, locals }) => {
		//@ts-ignore
		if (!locals.user) {
			redirect(303, '/404');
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
	}
};
