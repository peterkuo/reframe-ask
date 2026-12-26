import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { fixedHTML } from './history.mjs';
import { offlineHTML } from './offline.mjs';
import { isAllowedPreviewFile } from './preview.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const req = createRequire(import.meta.url);
const { messages, detectLanguage } = req('../locales.js');
const { REFRAME_PROMPTS } = req('../prompts.js');
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('reframe-ask dataset has >= 1000 unique sharp questions across 10 balanced categories', () => {
  assert.ok(Array.isArray(REFRAME_PROMPTS) && REFRAME_PROMPTS.length === 1000);
  const ids = new Set();
  const zhPrompts = new Set();
  const enPrompts = new Set();
  const framesZh = new Set();
  const counts = {
    detachment: 0, decision: 0, boundary: 0, creative: 0, time: 0,
    anxiety: 0, priority: 0, body: 0, money: 0, regret: 0
  };
  const forbiddenSimplified = /[个换这说为还时学发经开观见让给对没门问进应种实关现从长线图题网脑气无义动总处区专与东两乐习书买乱争亏亚亲亿仅仓价众优伙伟传伤伦伪]/;
  const forbiddenTerms = /舍不得|接触|脱掉|怎么|小数|烦人|让你|钱里|相信自己|一切都會好|你已經很棒|最好的安排|做最好的自己|擁抱不確定|愛自己|活在當下就好|你值得被愛/;
  for (const p of REFRAME_PROMPTS) {
    assert.match(p.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(p.id), 'Duplicate id: ' + p.id);
    assert.ok(!zhPrompts.has(p.prompt.zh), 'Duplicate zh prompt: ' + p.id);
    assert.ok(!enPrompts.has(p.prompt.en.toLowerCase()), 'Duplicate en prompt: ' + p.id);
    assert.ok(!framesZh.has(p.frame.zh), 'Duplicate zh frame: ' + p.id + ' (' + p.frame.zh + ')');
    ids.add(p.id);
    zhPrompts.add(p.prompt.zh);
    enPrompts.add(p.prompt.en.toLowerCase());
    framesZh.add(p.frame.zh);
    assert.ok(Object.hasOwn(counts, p.category), 'Invalid category: ' + p.id);
    counts[p.category]++;
    assert.ok(p.prompt?.zh?.trim() && p.prompt?.en?.trim(), p.id + ' prompt');
    assert.ok(p.frame?.zh?.trim() && p.frame?.en?.trim(), p.id + ' frame');
    assert.ok(p.source?.zh?.trim() && p.source?.en?.trim(), p.id + ' source');
    assert.ok(p.query?.trim(), p.id + ' query');
    const zhBlob = p.prompt.zh + p.frame.zh + p.source.zh;
    assert.ok(!forbiddenSimplified.test(zhBlob), 'Simplified char leaked in ' + p.id);
    assert.ok(!forbiddenTerms.test(zhBlob), 'Forbidden term/cliche in ' + p.id);
  }
  for (const [cat, n] of Object.entries(counts)) {
    assert.equal(n, 100, `Expected 100 prompts in ${cat}, got ${n}`);
  }
  const legacyAnchors = [
    [0, 'friend-advice'],
    [21, 'outsider-memo'],
    [22, 'ten-ten-ten'],
    [44, 'whose-task'],
    [66, 'ugly-draft'],
    [88, 'five-year-echo'],
    [109, 'ten-year-anchor']
  ];
  for (const [idx, expectedId] of legacyAnchors) {
    assert.equal(REFRAME_PROMPTS[idx].id, expectedId, `Legacy index ${idx} shifted`);
  }
  for (const required of ['ten-ten-ten', 'courtroom-evidence', 'inversion-guarantee', 'pre-mortem', 'whose-task']) {
    assert.ok(ids.has(required), 'Missing required prompt: ' + required);
  }
});

test('manual update instructions require a visible update control', () => {
  const page = read('index.html');
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p[^>]*data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p[^>]*data-text="downloadHelp"/);
  assert.doesNotMatch(read('offline.html'), /data-text="(?:updates|browserUpdates|downloadHelp)"/);
});

test('18 languages, complete labels and primary language fallback', () => {
  assert.equal(Object.keys(messages).length, 18);
  for (const [lang, t] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const field of Object.keys(messages.en)) assert.ok(t[field]?.trim(), lang + ' ' + field);
    for (const [, field] of read('index.html').matchAll(/data-text="([^"]+)"/g)) assert.ok(t[field], field);
  }
  assert.equal(detectLanguage(['pl-PL', 'pt-BR']), 'en');
  assert.equal(detectLanguage(['zh-Hant-CN']), 'zh-TW');
  assert.equal(detectLanguage(['zh-Hans-HK']), 'zh-CN');
  assert.equal(detectLanguage([], 'fr-CA'), 'fr');
});

test('one portable file with same version and full license', () => {
  const html = read('offline.html');
  assert.equal(html, offlineHTML(), 'Rebuild with node tools/offline.mjs');
  assert.ok(html.includes(read('LICENSE').trimEnd()));
  assert.match(read('version.js').trim(), /^const RELEASE = 'v(?:\d{3}|[1-9]\d{3,})';$/);
  assert.ok(html.includes(read('version.js').trim()));
  const stripped = html
    .replace(/<a id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?[^"]*" target="_blank" rel="noopener noreferrer" data-text="feedback">[^<]*<\/a>/g, '')
    .replace(/<a id="otherApps" href="https:\/\/peterkuo\.github\.io\/webApps\/" target="_blank" rel="noopener noreferrer" data-text="otherApps">[^<]*<\/a>/g, '')
    .replace(/<a id="searchBtn" class="btn btn-secondary" href="#search" target="_blank" rel="noopener noreferrer">/g, '<a id="searchBtn" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">');
  assert.doesNotMatch(stripped, /(?:href|src)\s*=|goatcounter|google-site-verification/i);
  assert.match(html, /id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?app=reframe-ask&amp;v=v\d+&amp;lang=en"/);
  assert.match(html, /id="otherApps" href="https:\/\/peterkuo\.github\.io\/webApps\/"/);
  assert.doesNotMatch(read('style.css'), /@import\b|url\(/i);
  assert.match(read('index.html'), /href="\.\/offline\.html" download="reframe-ask\.html"/);
});

test('keyboard shortcuts trigger the download link', () => {
  let keydown, calls = 0;
  runInNewContext(read('download.js'), { document: {
    addEventListener(type, fn) { if (type === 'keydown') keydown = fn; },
    getElementById(id) { assert.equal(id, 'offline'); return { click() { calls++; } }; }
  } });
  for (const [ctrlKey, metaKey] of [[false, true], [true, false], [false, false]]) {
    keydown({ ctrlKey, metaKey, key: 's', cancelable: true, preventDefault() {} });
  }
  assert.equal(calls, 2);
});

test('cache and home screen assets are local', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/reframe-ask/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'v003' });
  for (const f of files) assert.ok(f.startsWith('./') && existsSync(f), f);
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) assert.ok(files.has(url), url);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.scope, './');
  assert.equal(manifest.start_url, './');
  for (const icon of manifest.icons) assert.ok(files.has(icon.src), icon.src);
});

test('Help distinguishes browser and installed updates from fixed offline files', () => {
  const page = read('index.html');
  const file = read('offline.html');
  assert.match(page, /id="update".*data-text="checkUpdate"/);
  assert.match(page, /id="update"[\s\S]*?data-text="browserUpdates"[\s\S]*?id="offline"[\s\S]*?data-text="downloadHelp"/);
  assert.match(file, /data-text="fixedVersion"/);
  assert.doesNotMatch(file, /data-text="updates"|serviceWorker|location\.reload|id="offline"|id="update"|\bfetch\(/);
  for (const t of Object.values(messages)) {
    for (const key of ['checking', 'latest', 'updated', 'updateFailed', 'checkUpdate']) assert.ok(t[key]?.trim());
    assert.ok(t.updates.includes(t.checkUpdate) && t.downloadHelp.includes('HTML'));
    assert.ok(t.updates && t.browserUpdates && t.updates !== t.browserUpdates && t.fixedVersion.includes('HTML'));
  }
  assert.equal(messages['zh-TW'].checkUpdate, '檢查更新並安裝');
  assert.match(page, /<dialog\b(?:(?!<\/dialog>)[\s\S])*id="update"/);
  assert.match(messages['zh-TW'].fixedVersion, /即使連網也不會自動更新/);
});

test('a download keeps the blank HTML for the displayed release', async () => {
  const file = read('offline.html');
  for (const match of [true, false]) {
    const link = { href: './offline.html' };
    const urls = [];
    runInNewContext(read('version.js') + '\n' + read('download.js'), {
      document: { getElementById: () => link, addEventListener() {} },
      installedMode: true, window: { caches: {} }, navigator: { serviceWorker: { ready: Promise.resolve({ scope: 'https://example.org/app/' }) } },
      caches: { match: async (url, options) => {
        assert.equal(options.cacheName, 'webapp:https://example.org/app/:manual');
        return new Response(match ? file : file.replace(read('version.js').trim(), "const RELEASE = 'other';"));
      } },
      URL: { createObjectURL(blob) { urls.push(blob); return 'blob:snapshot'; } }
    });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(link.href, match ? 'blob:snapshot' : './offline.html');
    if (match) assert.equal(await urls[0].text(), file);
  }
});

test('reserve extra space below the top inset', () => {
  assert.match(read('index.html'), /viewport-fit=cover/);
  const css = read('style.css');
  assert.match(css, /calc\(env\(safe-area-inset-top,\s*0px\) \+ var\(--top-gap\)\)/);
  assert.match(css, /--top-gap:\s*[1-9]\d*px/);
});

test('localized public directory names', () => {
  const names = JSON.parse(read('tools/directory-names.json'));
  assert.deepEqual(Object.keys(names).sort(), Object.keys(messages).sort());
  validateDirectoryNames(names, 'reframe-ask');
});

test('one public GoatCounter visit, isolated from private URLs and offline use', () => {
  const entry = 'https://peterkuo.github.io/reframe-ask/';
  const code = read('site.js').split('// Count public page visits only.')[1].split('// End page count.')[0];
  function simulate(url, online = true, frame = false) {
    const hits = [], handlers = new Set();
    const document = {
      visibilityState: 'hidden', title: 'private',
      addEventListener: (_, fn) => handlers.add(fn),
      removeEventListener: (_, fn) => handlers.delete(fn)
    };
    const self = {};
    runInNewContext(code.slice(code.indexOf('\n')), {
      location: new URL(url), navigator: { onLine: online }, window: { self, top: frame ? {} : self },
      document, fetch: (u, options) => { hits.push([new URL(u), options]); return Promise.reject(Error('blocked')); }
    });
    assert.equal(hits.length, 0);
    document.visibilityState = 'visible';
    for (let i = 0; i < 2; i++) for (const fn of handlers) fn();
    return hits;
  }
  for (const suffix of ['?lang=ja#ten-ten-ten', 'index.html']) {
    const hits = simulate(entry + suffix);
    assert.equal(hits.length, 1);
    const [[u, options]] = hits;
    assert.equal(u.origin + u.pathname, 'https://taione.goatcounter.com/count');
    assert.deepEqual([...u.searchParams.keys()], ['p', 't', 'rnd']);
    assert.equal(u.searchParams.get('p'), '/reframe-ask/');
    assert.equal(u.searchParams.get('t'), 'reframe-ask');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.referrerPolicy, 'origin');
  }
  for (const addr of ['file:///reframe-ask/index.html', 'http://localhost/reframe-ask/',
    'https://example.org/reframe-ask/', entry + 'other.html', entry + 'offline.html']) {
    assert.equal(simulate(addr).length, 0);
  }
  assert.equal(simulate(entry, false).length, 0);
  assert.equal(simulate(entry, true, true).length, 0);
});

test('history stays on demand, separate from offline files and automatic upgrades', () => {
  const page = read('index.html'), worker = read('sw.js');
  assert.match(page, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="versions"[\s\S]*?<\/dialog>/);
  assert.match(page, /src="\.\/versions\.js"/);
  assert.ok(worker.includes("'./versions.js'"));
  assert.doesNotMatch(worker, /\.\/history\//);
  assert.doesNotMatch(read('offline.html'), /id="versions"|\.\/history\/|src="\.\/versions\.js"/);
});

test('archive index is valid and builder refuses networked or unlicensed copies', () => {
  const rows = JSON.parse(read('history/index.json'));
  assert.ok(Array.isArray(rows));
  assert.deepEqual(readdirSync('history').sort(), ['index.json', ...rows.map(r => r.version + '.html')].sort());
  const html = read('offline.html'), license = read('LICENSE');
  const version = html.match(/const RELEASE = '(v\d+)';/)[1];
  assert.match(fixedHTML(html, version, license), /Content-Security-Policy/);
  assert.throws(() => fixedHTML(html + 'fetch(url)', version, license));
  assert.throws(() => fixedHTML(html, version, ''));
  assert.throws(() => fixedHTML(html + 'localStorage.clear()', version, license));
});

test('preview server allows every local asset referenced by index.html and sw.js', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/reframe-ask/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'v003' });
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) files.add(url);
  for (const f of files) {
    if (f === './') continue;
    const rel = f.replace(/^\.\//, '');
    assert.ok(isAllowedPreviewFile(rel), 'preview.mjs must allow ' + rel);
  }
});

test('interactive controls with ids in index.html are wired in scripts', () => {
  const html = read('index.html');
  const scripts = readdirSync('.').filter(f => f.endsWith('.js') && f !== 'sw.js').map(read).join('\n');
  const dialogFormCloseIds = new Set(
    [...html.matchAll(/<form[^>]*method="dialog"[^>]*>[\s\S]*?<\/form>/gi)]
      .flatMap(m => [...m[0].matchAll(/<button\b[^>]*\bid="([^"]+)"/gi)].map(b => b[1]))
  );
  for (const [, tag, id] of html.matchAll(/<(button|select|input)\b[^>]*\bid="([^"]+)"/gi)) {
    if (dialogFormCloseIds.has(id)) continue;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wired = new RegExp(`(['"\`#])${escaped}\\b`).test(scripts);
    assert.ok(wired, `Orphan <${tag} id="${id}"> in index.html is never referenced by any script`);
  }
});

test('v003 card deck polish: prev history, clickable category pill, bilingual frame, share quote', () => {
  const html = read('index.html');
  const app = read('app.js');
  assert.match(html, /<button id="prevBtn"[^>]*class="card-prev-btn"/);
  assert.match(html, /<button id="cardTag"[^>]*class="card-tag"/);
  assert.doesNotMatch(html, /10-10-10 Rule/);
  assert.ok(html.indexOf('data-text="prefsTitle"') < html.indexOf('data-text="bookmarkTitle"'),
    'Preferences should appear above Saved questions inside Help dialog');
  assert.match(app, /function drawPrev\(/);
  assert.match(app, /historyStack/);
  assert.match(app, /ArrowLeft/);
  assert.match(app, /frame-name-alt/);
  assert.match(app, /clipboardText/);
});
