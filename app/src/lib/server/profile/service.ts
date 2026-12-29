import { db } from '../db/service';
import { profiles } from '../db/schema';
import { eq } from 'drizzle-orm';
import type { Profile, ProfileName } from './models';

export async function getProfile(name: ProfileName): Promise<Profile> {
	const [row] = await db.select().from(profiles).where(eq(profiles.name, name));

	if (!row) return { following: '0', followers: '0' };

	return row;
}
