import { createServer } from 'node:http';
// @ts-ignore It is bundled later with the handler in the build folder.
import { handler } from './handler.js';
import { startConductor } from '#lib/conductor/service.js';

const server = createServer(handler);
startConductor(server);
server.listen(3000);
