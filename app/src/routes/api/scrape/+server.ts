import { error } from '@sveltejs/kit';
import { CRON_SECRET } from '$app/env/private';
import { scrape } from '#lib/server/scrape/service.ts';

export async function GET({ request }) {
	if (!CRON_SECRET || request.headers.get('authorization') !== `Bearer ${CRON_SECRET}`) {
		error(401);
	}

	await scrape();

	return new Response('ok');
}
