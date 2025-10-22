import { redirect, fail } from "@sveltejs/kit";

import { getUsersBySearch } from "$lib/database";

export function load({ locals, url }) {
	const user = locals.user;

	if (!user) {
		redirect(307, "/login");
	}

	/**
	 * @type {Array<import("$lib/database").User>}
	 */
	let profiles = [];
	const searchQuery = url.searchParams.get("search");

	if (searchQuery) {
		profiles = getUsersBySearch(searchQuery);
	}

	return {
		profiles
	};
}

export const actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const search = data.get("search")?.toString() ?? "";

		if (!search) return fail(400, { search, missing: true });

		const profiles = getUsersBySearch(search);

		return { profiles };
	}
};
