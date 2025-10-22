import { fail, redirect } from "@sveltejs/kit";

import { getUserByEmail, createUser } from "$lib/database";

/** @type {import('./$types').PageServerLoad} */
export function load({ locals }) {
	const user = locals.user;

	if (user) {
		redirect(307, `/profile/${user.id}`);
	}
}

/** @satisfies {import('./$types').Actions} */
export const actions = {
	default: async ({ request, locals, cookies }) => {
		const data = await request.formData();
		const name = data.get("name")?.toString() ?? "";
		const email = data.get("email")?.toString() ?? "";
		const password = data.get("password")?.toString() ?? "";
		const status = data.get("state")?.toString() ?? "";

		if (!email) return fail(400, { email, missing: true });
		if (!password) return fail(400, { password, missing: true });
		if (!name) return fail(400, { name, missing: true });
		if (!status) return fail(400, { status, missing: true });

		const userFound = getUserByEmail(email);

		if (userFound) return fail(400, { email, exists: true });

		const user = createUser({ name, email, password, status });

		cookies.set("userid", `${user.id}`, { path: "/" });
		locals.user = { id: user.id, email: user.email, name: user.name, status: user.status };

		redirect(303, `/profile/${user.id}`);
	}
};
