import assert from 'node:assert/strict';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { createApp } from './app.mjs';

describe('the server', () => {
  let server;
  let base;

  before(async () => {
    const root = await mkdtemp(join(tmpdir(), 'workshop-'));
    await writeFile(join(root, 'index.html'), '<app-root></app-root>');
    await writeFile(join(root, 'main.js'), 'console.log("app")');
    server = createApp(root).listen(0);
    base = `http://localhost:${server.address().port}`;
  });

  after(() => server.close());

  it('serves the built files', async () => {
    const response = await fetch(`${base}/main.js`);

    assert.equal(response.status, 200);
    assert.equal(await response.text(), 'console.log("app")');
  });

  it('serves index.html for a path the router owns', async () => {
    const response = await fetch(`${base}/children/3`);

    assert.equal(response.status, 200);
    assert.equal(await response.text(), '<app-root></app-root>');
  });

  it('does not answer a POST with the application', async () => {
    const response = await fetch(`${base}/children`, { method: 'POST' });

    assert.equal(response.status, 404);
  });
});
