import { profiles } from '../db/schema';

export type Profile = Omit<typeof profiles.$inferSelect, 'name'>;

export type ProfileName = (typeof profiles.$inferSelect)['name'];
