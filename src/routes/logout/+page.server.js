import { redirect } from "@sveltejs/kit";

/** @satisfies {import('./$types').Actions} */
export const actions = {
	default: ({ locals, cookies }) => {
		cookies.delete("userid", { path: "/" });
		delete locals.user;

		redirect(303, "/login");
	}
};
