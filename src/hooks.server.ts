// @ts-nocheck

import { auth } from '#lib/auth.server.js';

export async function handle({ event, resolve }) {
	if (event.url.pathname.startsWith('/api/auth/')) {
		console.log('Call Auth ');

		const response = await auth.handler(event.request);

		console.log('Auth status', response.status);

		return response;
	}

	const session = await auth.api.getSession({
		headers: event.request.headers
	});

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	return resolve(event);
}
