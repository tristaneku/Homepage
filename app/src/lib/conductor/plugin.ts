import type { Plugin } from 'vite';
import { startConductor } from './service.ts';
import type { Server } from 'node:http';

export const conductor: Plugin = {
	name: 'conductor',
	configureServer({ httpServer }) {
		if (httpServer) startConductor(httpServer as Server);
	}
};
