import { ScoreSchema } from '#lib/server/score/schema.js';
import { getHighscore, saveScore } from '#lib/server/score/service.ts';
import { error } from '@sveltejs/kit';

export async function GET() {
	const highscore = await getHighscore();

	return Response.json({ highscore });
}

export async function POST({ request }) {
	const json = await request.json().catch(() => error(400));

	const { success, data } = ScoreSchema.safeParse(json);

	if (!success) error(400);

	await saveScore(data.score);
	return Response.json({ ok: true });
}
