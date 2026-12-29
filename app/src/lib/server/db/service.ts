import { NODE_ENV, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, DB_FILE } from '$app/env/private';
import { drizzle } from 'drizzle-orm/libsql';
import 'dotenv/config';

const prod = NODE_ENV === 'production';

const url = prod ? TURSO_DATABASE_URL : DB_FILE;
const token = TURSO_AUTH_TOKEN;

if (!url || (prod && !token)) {
	throw new Error(prod ? 'Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN.' : 'Set DB_FILE.');
}

export const db = drizzle({
	connection: { url, authToken: prod ? token : undefined }
});
