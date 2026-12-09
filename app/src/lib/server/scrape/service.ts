import { scrapeGithubProfile } from './profiles/github';

export async function scrape() {
	await scrapeGithubProfile();
}
