import { build } from 'esbuild';
import { type Plugin } from 'vite';
import type { Server } from 'node:http';
import { startConductor } from '#lib/conductor/service.ts';

export const customServer: Plugin = {
	name: 'custom-server',

	configureServer({ httpServer }) {
		if (httpServer) startConductor(httpServer as Server);
	},

	buildApp: {
		order: 'post',
		async handler() {
			await build({
				entryPoints: ['./server/index.ts'],
				outfile: './build/server.js',
				bundle: true,
				platform: 'node',
				format: 'esm',
				packages: 'external',
				external: ['./handler.js']
			});
		}
	}
};
