import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";

export async function handle({ event, resolve }) {
    console.log("Request:", event.request.method, event.url.pathname);

    try {
        const session = await auth.api.getSession({
            headers: event.request.headers
        });

        console.log("Session exists:", !!session);

        if (session) {
            event.locals.session = session.session;
            event.locals.user = session.user;
        }

        return await svelteKitHandler({
            event,
            resolve,
            auth,
            building
        });

    } catch (error) {
        console.error("HOOK ERROR:", error);
        throw error;
    }
}