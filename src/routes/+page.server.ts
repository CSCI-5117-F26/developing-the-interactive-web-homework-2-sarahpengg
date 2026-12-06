import { db } from '#lib/mongo.js';
import { redirect } from '@sveltejs/kit';

export const load = async ({ locals }) => {
	console.log('testing MongoDB connection');

	try {
		const start = Date.now();

		const result = await db.command({ ping: 1 });

		console.log('MongoDB ping result:', result);
		console.log('Connection time:', Date.now() - start, 'ms');
	} catch (err) {
		console.error('MongoDB connection failed:', err);
	}

	if (locals.user) {
		redirect(303, '/todos');
	}

	return {};
};
