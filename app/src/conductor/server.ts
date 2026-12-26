import { startConductor } from './service.js';
import { createServer } from 'node:http';
// @ts-ignore is bundled with build
import { handler } from './handler.js';

const server = createServer(handler);
startConductor(server);
server.listen(3000);
