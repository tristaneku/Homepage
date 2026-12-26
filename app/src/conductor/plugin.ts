import type { Plugin } from 'vite';
import { startConductor } from './service';

export const webSocketDev: Plugin = {
	name: 'web-socket-dev',
	configureServer({ httpServer }) {
		if (httpServer) startConductor(httpServer);
	}
};
