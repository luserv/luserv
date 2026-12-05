// Browser checks over the Chrome DevTools Protocol. Needs Chromium and a running build:
//   node scripts/verify-browser.mjs <baseUrl> <emptyProfileDir>   (CHROMIUM overrides the binary)
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

const [base, profile] = process.argv.slice(2);
if (!base || !profile) throw new Error('usage: node scripts/verify-browser.mjs <baseUrl> <emptyProfileDir>');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn(process.env.CHROMIUM ?? 'chromium', [
  '--headless=new', '--remote-debugging-port=9338', `--user-data-dir=${profile}`,
  // Keep test visits out of analytics.
  '--host-resolver-rules=MAP www.googletagmanager.com 127.0.0.1:9', 'about:blank'
], { stdio: 'ignore' });

const failures = [];
try {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(300);
    target = await fetch('http://localhost:9338/json').then((r) => r.json()).then((l) => l.find((t) => t.type === 'page')).catch(() => null);
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); };
  const send = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.result.value;
  const open = async (path, width) => {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 740, deviceScaleFactor: 1, mobile: width < 500 });
    await send('Page.navigate', { url: base + path });
    await sleep(2000);
  };
  const check = (name, fn) => { try { fn(); } catch (e) { failures.push(`${name}: ${e.message.split('\n').slice(0, 5).join(' ')}`); } };

  // The page being left must keep its own language while the next one loads.
  await open('/es/negocios', 360);
  const leaving = await evaluate(`(async () => {
    addEventListener('click', (e) => e.preventDefault(), true);
    document.querySelector('a.lang-option[hreflang=en]').click();
    await new Promise((r) => setTimeout(r, 300));
    return { h1: document.querySelector('h1').textContent.trim(), text: document.body.innerText, cookie: document.cookie };
  })()`);
  check('language switch keeps current page', () => {
    assert.equal(leaving.h1, 'Tu negocio en internet, con pedidos por WhatsApp');
    assert.doesNotMatch(leaving.text, /clients\./i);
    assert.match(leaving.cookie, /locale=en-US/);
  });

  for (const path of ['/es', '/es/instituciones', '/es/negocios', '/en']) {
    for (const width of [320, 360, 768, 1440]) {
      await open(path, width);
      const r = await evaluate(`(() => {
        const button = document.querySelector('#contact .cta-button');
        const range = document.createRange();
        range.selectNodeContents(button.querySelector('.text'));
        const box = button.getBoundingClientRect();
        const arrow = button.querySelector('.arrow-wrapper').getBoundingClientRect();
        const rects = [...range.getClientRects()];
        return {
          underArrow: innerWidth < 1280 && rects.some((t) => t.left < arrow.right && t.right > arrow.left && t.top < arrow.bottom && t.bottom > arrow.top),
          outside: rects.some((t) => t.left < box.left - 0.5 || t.right > box.right + 0.5)
        };
      })()`);
      check(`submit label ${path} at ${width}px`, () => assert.deepEqual(r, { underArrow: false, outside: false }));
    }
  }
  ws.close();
} finally {
  chrome.kill();
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('browser ok');
process.exit(0);
