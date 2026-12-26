import * as z from 'zod';
import { PlayerSchema } from './schema.js';

export type Player = z.infer<typeof PlayerSchema>;

export type PlayerBody = Player['body'];

export interface ConductorState {
	players: Record<
		string,
		{
			body: PlayerBody;
			joined: number;
		}
	>;
}
