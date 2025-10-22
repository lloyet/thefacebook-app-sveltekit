import { redirect } from "@sveltejs/kit";

export function load({ locals }) {
	const user = locals.user;

	if (user) {
		redirect(307, `/profile/${user.id}`);
	}
}
