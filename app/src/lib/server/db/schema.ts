import { index, int, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const scores = sqliteTable(
	'scores',
	{
		id: int().primaryKey({ autoIncrement: true }),
		score: int().notNull()
	},
	(t) => [index('highscore').on(t.score)]
);

export const profiles = sqliteTable('profiles', {
	name: text({ enum: ['github'] }).primaryKey(),
	followers: text().notNull(),
	following: text().notNull()
});
