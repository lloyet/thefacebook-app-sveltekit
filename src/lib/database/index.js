import fs from "fs";

import { DB_PATH } from "$lib/env/private";

/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} name
 * @property {string} password
 * @property {string} picture
 * @property {string} member_since
 * @property {string} last_update
 * @property {string} school
 * @property {string} status
 * @property {string} sex
 * @property {string} residence
 * @property {string} birthday
 * @property {string} home_town
 * @property {string} high_school
 * @property {string} email
 * @property {string} screenname
 * @property {string} mobile
 * @property {string} looking_for
 * @property {Array<string>} interested_in
 * @property {string} relationship_status
 * @property {string} political_views
 * @property {Array<string>} interests
 * @property {Array<string>} favorite_music
 * @property {Array<string>} favorite_movies
 * @property {string} about_me
 */

/**
 * @type {{ users: Array<User> }}
 */
let db = { users: [] };

export function openDatabase() {
	db = JSON.parse(fs.readFileSync(DB_PATH, { encoding: "utf-8" }));
}

/**
 *
 * @param {string} search
 * @returns {Array<User>}
 */
export function getUsersBySearch(search) {
	const searchLower = search.toLowerCase();

	return db.users.filter((user) => user.name.toLowerCase().includes(searchLower));
}

/**
 *
 * @param {number} id
 * @returns
 */
export function getUserById(id) {
	return db.users.find((user) => user.id === id);
}

/**
 *
 * @param {string} email
 * @returns
 */
export function getUserByEmail(email) {
	return db.users.find((user) => user.email === email);
}

/**
 *
 * @param {string} email
 * @param {string} password
 * @returns
 */
export function authenticateUser(email, password) {
	const user = getUserByEmail(email);

	if (!user || user.password !== password) throw new Error(`Wrong credentials or bad email`);

	return user;
}

/**
 *
 * @param {{ name: string, password: string, email: string, status: string }} user
 * @returns {User}
 */
export function createUser({ name, password, email, status }) {
	const lastUserId = db.users[db.users.length - 1].id;
	const user = {
		id: lastUserId + 1,
		name,
		password,
		picture: "",
		member_since: "",
		last_update: "",
		school: "",
		email,
		status,
		sex: "",
		residence: "",
		birthday: "",
		home_town: "",
		high_school: "",
		screenname: "",
		mobile: "",
		looking_for: "",
		interested_in: [],
		relationship_status: "",
		political_views: "",
		interests: [],
		favorite_music: [],
		favorite_movies: [],
		about_me: ""
	};

	fs.writeFileSync(DB_PATH, JSON.stringify(db));

	db.users.push(user);

	return user;
}
