import type { ProfileName } from '#lib/server/profile/models.js';
import { getProfile } from '#lib/server/profile/service.ts';
import { error } from '@sveltejs/kit';

export async function GET({ url }) {
	const name = url.searchParams.get('name') as ProfileName;

	if (!name) return error(400, 'Name is missing.');

	const profile = await getProfile(name);

	return Response.json(profile);
}
