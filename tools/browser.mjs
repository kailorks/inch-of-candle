// Opens the game in headless Chrome over the DevTools protocol, for the audit and the play-test.
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';

const root = resolve(new URL('../game', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && existsSync(p));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function openGame(query = '', { width = 1280, height = 800 } = {}) {
  const requests = [];
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = join(root, path === '/' ? 'index.html' : path);
    requests.push(path);
    if (!file.startsWith(root) || !existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' }).end(readFileSync(file));
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const profile = mkdtempSync(join(tmpdir(), 'candle-'));
  const port = 9900 + Math.floor(Math.random() * 90);
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, `--window-size=${width},${height}`, '--mute-audio', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  let url;
  for (let i = 0; i < 80 && !url; i++) {
    await sleep(150);
    const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).catch(() => []);
    url = list.find((t) => t.type === 'page')?.webSocketDebuggerUrl;
  }
  const ws = new WebSocket(url);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const waiting = new Map();
  const errors = [];
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    waiting.get(m.id)?.(m);
    waiting.delete(m.id);
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  const send = (method, params = {}) => new Promise((ok) => {
    waiting.set(++id, ok);
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const { result } = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  const mouse = (type, x, y, button = 'left') => send('Input.dispatchMouseEvent', { type, x, y, button, clickCount: 1 });
  const click = async (x, y) => {
    await mouse('mouseMoved', x, y, 'none');
    await mouse('mousePressed', x, y);
    await mouse('mouseReleased', x, y);
    await sleep(60);
  };
  const key = async (code, k, hold = 50) => {
    const vk = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Space: 32 }[code] || k.toUpperCase().charCodeAt(0);
    await send('Input.dispatchKeyEvent', { type: 'keyDown', code, key: k, windowsVirtualKeyCode: vk });
    await sleep(hold);
    await send('Input.dispatchKeyEvent', { type: 'keyUp', code, key: k, windowsVirtualKeyCode: vk });
    await sleep(40);
  };
  const shoot = async (file) => {
    const { result } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 85 });
    writeFileSync(file, Buffer.from(result.data, 'base64'));
  };
  const close = async () => {
    ws.close();
    chrome.kill();
    server.close();
    await sleep(400);
    try { rmSync(profile, { recursive: true, force: true }); } catch {}
  };
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/${query}` });
  for (let i = 0; i < 60; i++) {
    await sleep(100);
    if (await evaluate('!!window.inchOfCandle').catch(() => false)) break;
  }
  return { send, evaluate, click, mouse, key, shoot, close, errors, requests };
}
