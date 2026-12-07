import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const here = dirname(fileURLToPath(import.meta.url));

/** Where `ng build` puts the browser application. */
export const BROWSER_DIST = join(here, '..', 'dist', 'santas-workshop-ng', 'browser');

/**
 * The Express app that serves the built Angular application: its files, and `index.html` for any other path
 * a browser asks for, so a deep link such as /children/3 reaches the router.
 */
export function createApp(root = BROWSER_DIST) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.static(root, { index: 'index.html' }));
  app.use((request, response, next) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return next();
    }
    response.sendFile(join(root, 'index.html'));
  });
  return app;
}
