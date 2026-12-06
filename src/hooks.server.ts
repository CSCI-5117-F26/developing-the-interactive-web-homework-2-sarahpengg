import { auth } from '#lib/auth.server.js';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/env';
import { db } from '#lib/mongo.js';

// called everytime the server receives a request
//@ts-ignore
export async function handle({ event, resolve }) {
	console.log('HOOK: Request received', event.url.pathname);

	console.log('HOOK: Testing MongoDB');

	const result = await db.command({ ping: 1 });

	console.log('HOOK: MongoDB connected', result);
	const session = await auth.api.getSession({
		headers: event.request.headers
	});

	console.log('HOOK: Session lookup finished');
	console.log('HOOK: Session exists', !!session);

	// Make session and user available on server
	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}
	console.log('HOOK: Calling SvelteKit handler');
	console.log('Auth request:', {
		path: event.url.pathname,
		method: event.request.method,
		building: building,
		baseURL: auth.options.baseURL,
		basePath: auth.options.basePath
	});

	const response = await svelteKitHandler({
		event,
		resolve,
		auth,
		building
	});

	console.log('Response status:', response.status);

	return svelteKitHandler({ event, resolve, auth, building });
}
