// Takes screenshots of the running app and prints simple layout checks.
// Usage: node capture.mjs <output folder> <path[::selector to click]...>
// Paths have no leading slash, because Git Bash on Windows rewrites /products to a
// file path. The home page is "home".
// BASE_URL (default http://localhost:4200) and CHROME_PATH can be set.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const WIDTHS = [360, 768, 1280];
const HEIGHTS = { 360: 740, 768: 1024, 1280: 800 };
const MAX_PAGE_HEIGHT = 6000;
const COMMAND_TIMEOUT_MS = 20_000;
const CHROME_PATHS = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];

const [folder, ...targets] = process.argv.slice(2);
if (!folder || targets.length === 0) {
  console.error('Usage: node capture.mjs <output folder> <path[::selector]...>');
  process.exit(1);
}
if (targets.some((target) => /^([a-z]:|\/)/i.test(target))) {
  console.error('Write paths without a leading slash: products, not /products.');
  process.exit(1);
}
const baseUrl = process.env.BASE_URL ?? 'http://localhost:4200';
const chromePath = CHROME_PATHS.find((path) => path && existsSync(path));
if (!chromePath) {
  console.error('Chrome not found: set CHROME_PATH.');
  process.exit(1);
}
const isRunning = await fetch(baseUrl).then(
  () => true,
  () => false,
);
if (!isRunning) {
  console.error(`Nothing answers at ${baseUrl}: start the app first.`);
  process.exit(1);
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const output = resolve(folder);
await mkdir(output, { recursive: true });

// One browser per width: tabs of one browser block each other's screenshots.
const results = await Promise.allSettled(WIDTHS.map(captureWidth));
for (const { reason } of results.filter(({ status }) => status === 'rejected')) {
  console.error(reason);
  process.exitCode = 1;
}
console.log(`Screenshots: ${output}`);

async function captureWidth(width) {
  const profile = await mkdtemp(join(tmpdir(), 'review-ui-'));
  const chrome = spawn(
    chromePath,
    ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'],
    { stdio: 'ignore' },
  );
  const hasExited = new Promise((done) => chrome.once('exit', done));
  try {
    await captureTargets(await openTab(await readPort(profile)), width);
  } finally {
    chrome.kill();
    await hasExited;
    await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
}

/** Chrome picks a free port and writes it to its profile. */
async function readPort(profile) {
  for (let attempt = 0; attempt < 50; attempt++) {
    const text = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '');
    if (text) {
      return text.split('\n')[0].trim();
    }
    await sleep(200);
  }
  throw new Error('Chrome did not start.');
}

async function captureTargets(tab, width) {
  const height = HEIGHTS[width];
  await tab.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 1024,
  });
  for (const [index, target] of targets.entries()) {
    const [path, ...selectors] = target.split('::');
    tab.errors.length = 0;
    await tab.send('Page.navigate', { url: `${baseUrl}/${path === 'home' ? '' : path}` });
    await waitUntilReady(tab);
    const missing = [];
    for (const selector of selectors) {
      const problem = await tab.evaluate(`(${clickVisible})(${JSON.stringify(selector)})`);
      if (problem) {
        missing.push(`${selector}: ${problem}`);
      }
      await sleep(1500);
    }
    const name = `${String(index + 1).padStart(2, '0')}-${toFileName(target)}-${width}`;
    await tab.screenshot(join(output, `${name}.png`));
    const checks = await tab.evaluate(`(${inspectPage})()`);
    // A dialog or drawer covers the screen: the full page adds nothing.
    if (selectors.length === 0) {
      await tab.evaluate(`(${loadLazyImages})()`);
      await tab.screenshot(join(output, `${name}-full.png`), {
        x: 0,
        y: 0,
        width,
        height: Math.min(checks.pageHeight, MAX_PAGE_HEIGHT),
        scale: 1,
      });
    }
    const errors = [...new Set(tab.errors)];
    console.log(JSON.stringify({ target, width, ...checks, missing, errors }));
  }
  tab.close();
}

/** Clicks do nothing useful before Angular has taken over the server's HTML. */
async function waitUntilReady(tab) {
  for (let attempt = 0; attempt < 75; attempt++) {
    await sleep(200);
    if (await tab.evaluate(`(${isReady})()`)) {
      await sleep(1500);
      return;
    }
  }
  tab.errors.push('The page was not ready after 15 seconds.');
}

async function openTab(port) {
  const response = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' });
  const socket = new WebSocket((await response.json()).webSocketDebuggerUrl);
  await new Promise((done, fail) => {
    socket.onopen = done;
    socket.onerror = fail;
  });
  const waiting = new Map();
  const errors = [];
  let lastId = 0;
  socket.onmessage = ({ data }) => {
    const { id, method, params, result } = JSON.parse(data);
    if (id) {
      waiting.get(id)?.(result);
      waiting.delete(id);
    } else if (method === 'Runtime.consoleAPICalled' && params.type === 'error') {
      errors.push(
        params.args
          .map((arg) => arg.value ?? arg.description)
          .join(' ')
          .slice(0, 200),
      );
    } else if (method === 'Runtime.exceptionThrown') {
      errors.push(String(params.exceptionDetails.exception?.description).slice(0, 200));
    } else if (method === 'Log.entryAdded' && params.entry.level === 'error') {
      errors.push(`${params.entry.text} ${params.entry.url ?? ''}`);
    }
  };
  const send = (method, params = {}) =>
    new Promise((done, fail) => {
      const timer = setTimeout(() => fail(new Error(`${method} timed out`)), COMMAND_TIMEOUT_MS);
      waiting.set(++lastId, (result) => {
        clearTimeout(timer);
        done(result);
      });
      socket.send(JSON.stringify({ id: lastId, method, params }));
    });
  for (const domain of ['Page', 'Runtime', 'Log']) {
    await send(`${domain}.enable`);
  }
  return {
    send,
    errors,
    close: () => socket.close(),
    evaluate: async (expression) => {
      const answer = await send('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (answer?.exceptionDetails) {
        throw new Error(answer.exceptionDetails.exception?.description);
      }
      return answer?.result.value;
    },
    screenshot: async (file, clip) => {
      const { data } = await send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: Boolean(clip),
        ...(clip && { clip }),
      });
      await writeFile(file, Buffer.from(data, 'base64'));
    },
  };
}

function toFileName(target) {
  return (
    target
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60) || 'page'
  );
}

// The functions below run in the page.

function isReady() {
  // Angular removes the ngh attributes when hydration is done.
  return (
    location.protocol !== 'about:' &&
    document.readyState === 'complete' &&
    !document.querySelector('[ngh]')
  );
}

function clickVisible(selector) {
  const element = [...document.querySelectorAll(selector)].find((item) => item.offsetParent);
  if (!element) {
    return 'not found';
  }
  element.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  const { x, y, width, height } = element.getBoundingClientRect();
  const top = document.elementFromPoint(x + width / 2, y + height / 2);
  element.click();
  // click() reaches a covered element, a mouse does not.
  return element.contains(top) ? '' : 'covered by another element';
}

function inspectPage() {
  const root = document.documentElement;
  const controls = [...document.querySelectorAll('button, select, input, [role=button]')];
  const small = controls
    .filter((item) => item.offsetParent && (item.offsetHeight < 44 || item.offsetWidth < 44))
    .map((item) => `${item.className || item.tagName} ${item.offsetWidth}x${item.offsetHeight}`);
  return {
    title: document.title,
    pageHeight: root.scrollHeight,
    hasSidewaysScroll: root.scrollWidth > innerWidth,
    smallTargets: [...new Set(small)],
  };
}

async function loadLazyImages() {
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
    scrollTo(0, y);
    await new Promise((done) => setTimeout(done, 120));
  }
  scrollTo(0, 0);
  await new Promise((done) => setTimeout(done, 400));
}
