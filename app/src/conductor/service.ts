import type { ConductorState } from './models.js';
import type { Server as HttpServer } from 'node:http';
import { Server } from 'socket.io';
import { PlayerSchema, PlayerTokenSchema } from './schema.js';

const state: ConductorState = {
	players: {}
};

function getBodies() {
	return Object.values(state.players).map((player) => player.body);
}

function cleanPlayers() {
	for (const [token, { joined }] of Object.entries(state.players)) {
		if (Date.now() - joined > 2000) {
			delete state.players[token];
		}
	}
}

export function startConductor(server: HttpServer) {
	const io = new Server(server);

	io.on('connection', (socket) => {
		socket.on('move', (json) => {
			const { success, data } = PlayerSchema.safeParse(json);
			if (!success) return;

			const { body, token } = data;

			state.players[token] = {
				joined: Date.now(),
				body
			};

			io.emit('bodies', getBodies());
		});

		socket.on('disapear', (json) => {
			const { success, data: token } = PlayerTokenSchema.safeParse(json);
			if (!success) return;

			delete state.players[token];

			io.emit('bodies', getBodies());
		});
	});

	setInterval(() => {
		cleanPlayers();

		io.emit('bodies', getBodies());
	}, 2000);
}
