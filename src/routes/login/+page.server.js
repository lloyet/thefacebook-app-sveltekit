import { fail, redirect } from "@sveltejs/kit";

import { getUserByEmail } from "$lib/database/index";

export function load({ locals }) {
	const user = locals.user;

	if (user) {
		redirect(307, `/profile/${user.id}`);
	}
}

/** @satisfies {import('./$types').Actions} */
export const actions = {
	default: async ({ cookies, request, locals }) => {
		const data = await request.formData();

		const email = data.get("email")?.toString();
		const password = data.get("password")?.toString();

		if (!email || !password) {
			return fail(400, {
				email,
				missing: true
			});
		}

		const user = getUserByEmail(email);

		if (!user || user.password !== password)
			return fail(400, {
				email,
				badCredentials: true
			});

		cookies.set("userid", `${user.id}`, { path: "/" });
		locals.user = {
			id: user.id,
			name: user.name,
			status: user.status,
			email: user.email
		};

		redirect(303, `/profile/${user.id}`);
	}
};
