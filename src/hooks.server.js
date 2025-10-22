import { openDatabase, getUserById } from "$lib/database";

openDatabase();

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
	const userId = event.cookies.get("userid");

	if (!userId) {
		delete event.locals.user;
	} else {
		if (!event.locals.user) {
			const user = getUserById(parseInt(userId));

			if (user) {
				event.locals.user = {
					id: user.id,
					email: user.email,
					name: user.name,
					status: user.status
				};
			}
		}
	}

	const response = await resolve(event);

	return response;
}
