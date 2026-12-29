import * as cheerio from 'cheerio';
import { db } from '../../db/service';
import { profiles } from '../../db/schema';

const github = 'https://github.com/tristaneku';

export async function scrapeGithubProfile() {
	const $ = await cheerio.fromURL(github);

	const followers = $(`[href="${github}?tab=followers"]`).find('span').text();
	const following = $(`[href="${github}?tab=following"]`).find('span').text();

	await db
		.insert(profiles)
		.values({ name: 'github', followers, following })
		.onConflictDoUpdate({ target: profiles.name, set: { followers, following } });
}
