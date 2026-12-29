import { defineEnvVars } from '@sveltejs/kit/env';
import * as z from 'zod';

export const variables = defineEnvVars({
	TURSO_DATABASE_URL: { description: 'The databse url for the turso sqlite db.' },
	TURSO_AUTH_TOKEN: { description: 'The auth token for the turso sqlite db.' },
	CRON_SECRET: { description: 'The secret token for vercel, to trigger a cron job.' },
	NODE_ENV: { description: 'Whether the current instance is in production or dev environment.' },
	DB_FILE: {
		description: 'In dev environment, a local file is used as the db to test the app.',
		schema: z.string().optional()
	}
});
