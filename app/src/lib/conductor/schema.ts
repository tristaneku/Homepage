import * as z from 'zod';

export const PlayerSchema = z.object({
	token: z.uuidv4(),
	body: z.array(z.tuple([z.number(), z.number()]))
});

export const BodiesSchema = z.array(PlayerSchema.shape.body);

export const PlayerTokenSchema = PlayerSchema.shape.token;
