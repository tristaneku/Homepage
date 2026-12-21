import { migrate } from 'drizzle-orm/libsql/migrator';
import { db } from './lib/server/db/service';
import { scrape } from '#lib/server/scrape/service.ts';
import nodeCron from 'node-cron';

await migrate(db, { migrationsFolder: './drizzle' });

scrape().catch(console.error);

nodeCron.schedule('0 0 * * *', () => {
	scrape().catch(console.error);
});
