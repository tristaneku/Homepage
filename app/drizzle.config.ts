import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const prod = process.env.NODE_ENV === 'production';

const url = prod ? process.env.TURSO_DATABASE_URL : process.env.DB_FILE;
const token = process.env.TURSO_AUTH_TOKEN;

if (!url || (prod && !token)) {
	throw new Error(prod ? 'Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN.' : 'Set DB_FILE.');
}

export default defineConfig({
	out: './drizzle',
	schema: './src/lib/server/db/schema.ts',
	dialect: 'turso',
	dbCredentials: { url, authToken: prod ? token : undefined }
});
