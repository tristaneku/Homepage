import * as z from 'zod';

export const ScoreSchema = z.object({
	score: z.number()
});
