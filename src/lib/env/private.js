import { env } from "$env/dynamic/private";

export const DB_PATH = env.DB_PATH ?? "db.json";
