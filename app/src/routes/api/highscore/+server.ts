import { ScoreSchema } from '#lib/server/score/schema.js';
import { getHighscore, saveScore } from '#lib/server/score/service.ts';

export async function GET() {
	const highscore = await getHighscore();

	return Response.json({ highscore });
}

export async function POST({ request }) {
	const data = await request.json();

	const { score } = ScoreSchema.parse(data);

	await saveScore(score);
	return Response.json({ ok: true });
}
