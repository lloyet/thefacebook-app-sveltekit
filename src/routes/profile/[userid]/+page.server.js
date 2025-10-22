import { redirect } from "@sveltejs/kit";

import { getUserById } from "$lib/database";

/** @type {import('./$types').PageServerLoad} */
export function load({ locals, params }) {
	const { userid } = params;

	const profile = getUserById(parseInt(userid));

	if (!locals.user) {
		redirect(307, "/login");
	}

	return { profile };
}
