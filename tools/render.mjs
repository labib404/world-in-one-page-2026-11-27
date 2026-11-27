// Draws design/board.html into entry.png, 1024 × 1024, with headless Chrome driven over the DevTools protocol
// (Node's own fetch and WebSocket; nothing to install). Prints the page size, any text that spills out of its box,
// and the PNG's size against the gate's 1 MiB limit.
//
//   node tools/render.mjs [chrome.exe]

import { spawn } from 'node:child_process';
import { rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const chromePath = process.argv[2] || process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9361;
const side = 1024;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const profileDir = join(tmpdir(), `day-in-full-${process.pid}`);
const chrome = spawn(chromePath, ['--headless=new', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  '--force-color-profile=srgb', `--remote-debugging-port=${port}`, `--user-data-dir=${profileDir}`, 'about:blank'], { stdio: 'ignore' });

async function devtools() {
  for (let attempt = 0; attempt < 80; attempt++) {
    try { return await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); } catch { await sleep(250); }
  }
  throw new Error('headless Chrome did not answer');
}

try {
  const { webSocketDebuggerUrl } = await devtools();
  const socket = new WebSocket(webSocketDebuggerUrl);
  await new Promise((open, fail) => { socket.onopen = open; socket.onerror = fail; });
  const pending = new Map();
  let nextId = 0;
  socket.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    const settle = pending.get(msg.id);
    if (settle) { pending.delete(msg.id); settle(msg); }
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, fail) => {
    const id = ++nextId;
    pending.set(id, (msg) => (msg.error ? fail(new Error(`${method}: ${msg.error.message}`)) : ok(msg.result)));
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Emulation.setDeviceMetricsOverride', { width: side, height: side, deviceScaleFactor: 1, mobile: false }, sessionId);
  await send('Page.navigate', { url: pathToFileURL(join(root, 'design', 'board.html')).href }, sessionId);
  await sleep(1800);

  const probe = `JSON.stringify({
    page: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
    spill: [...document.querySelectorAll('h1,h2,h3,p,section,article')]
      .filter((el) => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)
      .map((el) => el.tagName + ' ' + (el.textContent || '').trim().slice(0, 40))
  })`;
  const { result } = await send('Runtime.evaluate', { expression: probe, returnByValue: true }, sessionId);
  console.log('layout:', result.value);

  const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: side, height: side, scale: 1 } }, sessionId);
  const out = join(root, 'entry.png');
  writeFileSync(out, Buffer.from(data, 'base64'));
  console.log(`entry.png: ${statSync(out).size} bytes of 1048576 allowed`);
  socket.close();
} finally {
  chrome.kill();
  await sleep(500);
  rmSync(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
