const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const TOKEN = 'local-impact-token-1234567890';

async function launch(dbPath) {
  const child = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: { ...process.env, PORT: '0', STEM_PATH_DB: dbPath, CHAT_ENABLED: 'false', IMPACT_STATS_TOKEN: TOKEN },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const base = await new Promise((resolve, reject) => {
    let output = '';
    const timeout = setTimeout(() => reject(new Error('Server did not start')), 5000);
    child.stdout.on('data', chunk => {
      output += chunk;
      const match = output.match(/http:\/\/127\.0\.0\.1:(\d+)/);
      if (match) { clearTimeout(timeout); resolve(match[0]); }
    });
    child.once('exit', code => { clearTimeout(timeout); reject(new Error(`Server exited: ${code}`)); });
  });
  return { child, base };
}
async function stop(child) { if (child.exitCode === null) { child.kill(); await once(child, 'exit'); } }

test('local impact counts persist in SQLite across restart and the summary needs the token', async () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'stem-impact-'));
  const dbPath = path.join(temp, 'impact.sqlite');
  let server;
  try {
    server = await launch(dbPath);
    const send = (event, lang) => fetch(`${server.base}/api/impact`, {
      method: 'POST', headers: { 'content-type': 'application/json', origin: server.base }, body: JSON.stringify({ event, lang }),
    });
    assert.equal((await send('finder_completed', 'en')).status, 204);
    assert.equal((await send('finder_completed', 'es')).status, 204);
    assert.equal((await send('official_portal_opened', 'es')).status, 204);
    assert.equal((await send('page_view', 'en')).status, 400);
    assert.equal((await fetch(`${server.base}/api/impact`)).status, 401);
    await stop(server.child);

    server = await launch(dbPath);
    const response = await fetch(`${server.base}/api/impact?days=2`, { headers: { authorization: `Bearer ${TOKEN}` } });
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.deepEqual(body.events.finder_completed, { total: 2, en: 1, es: 1 });
    assert.deepEqual(body.events.official_portal_opened, { total: 1, en: 0, es: 1 });
    assert.equal(body.daily.length, 2);
  } finally {
    if (server) await stop(server.child);
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
