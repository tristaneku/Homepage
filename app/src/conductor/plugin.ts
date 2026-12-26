import { build } from 'esbuild';
import { type Plugin } from 'vite';
import { startConductor } from './service.ts';
import type { Server } from 'node:http';

export const conductor: Plugin = {
	name: 'conductor',

	configureServer({ httpServer }) {
		if (httpServer) startConductor(httpServer as Server);
	},

	configurePreviewServer({ httpServer }) {
		if (httpServer) startConductor(httpServer as Server);
	},

	async writeBundle() {
		await build({
			entryPoints: ['server.ts'],
			outfile: 'server.js',
			bundle: true,
			platform: 'node',
			format: 'esm',
			packages: 'external',
			external: ['./build/*']
		});
	}
};
