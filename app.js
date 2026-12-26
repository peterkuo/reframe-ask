'use strict';

// Reframe Ask — minimal index-card deck with full-cycle Fisher-Yates shuffle,
// optional category filter inside Help, local bookmarks, #id deep linking,
// crisp cardstock tap sound, and 18-language shell.
const STORAGE_KEY = 'reframe-ask:state:v1';
const SCHEMA_VERSION = 1;
const PROMPTS = typeof REFRAME_PROMPTS !== 'undefined' ? REFRAME_PROMPTS : [];
const PROMPT_BY_ID = new Map(PROMPTS.map(p => [p.id, p]));
const CATEGORIES = [
  'all', 'detachment', 'decision', 'boundary', 'creative', 'time',
  'anxiety', 'priority', 'body', 'money', 'regret'
];

let state = {
  schemaVersion: SCHEMA_VERSION,
  lang: '',
  sound: true,
  bilingual: false,
  category: 'all',
  deck: [],
  cursor: 0,
  bookmarks: []
};

let currentLang = 'en';
let activePromptId = '';
let historyStack = [];
const MAX_HISTORY = 200;
let audioCtx = null;
let toastTimer = null;
let turnTimer = null;
let undoAction = null;

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted private browsing failures.
  }
}

function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

function poolForCategory(cat) {
  if (!cat || cat === 'all') return PROMPTS;
  const filtered = PROMPTS.filter(p => p.category === cat);
  return filtered.length ? filtered : PROMPTS;
}

function shuffledIds(cat, avoidFirstId) {
  const arr = poolForCategory(cat).map(p => p.id);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirstId && arr.length > 1 && arr[0] === avoidFirstId) {
    const swap = 1 + Math.floor(Math.random() * (arr.length - 1));
    [arr[0], arr[swap]] = [arr[swap], arr[0]];
  }
  return arr;
}

function sanitizeDeck(deck, cat) {
  const expectedPool = poolForCategory(cat);
  if (!Array.isArray(deck) || deck.length !== expectedPool.length) return null;
  const allowed = new Set(expectedPool.map(p => p.id));
  const seen = new Set();
  for (const id of deck) {
    if (!allowed.has(id) || seen.has(id)) return null;
    seen.add(id);
  }
  return deck.slice();
}

function loadState() {
  const saved = readStorage();
  if (saved) {
    if (typeof saved.lang === 'string' && (!saved.lang || Object.hasOwn(messages, saved.lang))) {
      state.lang = saved.lang;
    }
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    if (typeof saved.bilingual === 'boolean') state.bilingual = saved.bilingual;
    if (typeof saved.category === 'string' && CATEGORIES.includes(saved.category)) {
      state.category = saved.category;
    }
    if (Array.isArray(saved.bookmarks)) {
      const unique = [];
      const seen = new Set();
      for (const id of saved.bookmarks) {
        if (typeof id === 'string' && PROMPT_BY_ID.has(id) && !seen.has(id)) {
          seen.add(id);
          unique.push(id);
        }
      }
      state.bookmarks = unique;
    }
    const cleanDeck = sanitizeDeck(saved.deck, state.category);
    if (cleanDeck) {
      state.deck = cleanDeck;
      if (Number.isInteger(saved.cursor) && saved.cursor >= 0 && saved.cursor < cleanDeck.length) {
        state.cursor = saved.cursor;
      }
    }
  }
  if (!state.deck.length && PROMPTS.length) {
    state.deck = shuffledIds(state.category);
    state.cursor = 0;
  }
}

function resolveLanguage() {
  const params = new URLSearchParams(location.search);
  const urlLang = matchLanguage(params.get('lang'));
  if (urlLang) return urlLang;
  if (state.lang && Object.hasOwn(messages, state.lang)) return state.lang;
  return detectLanguage(navigator.languages, navigator.language);
}

function glossKey(lang) {
  return lang === 'zh-TW' || lang === 'zh-CN' ? 'zh' : 'en';
}

function pad4(n) {
  return String(n).padStart(4, '0');
}

function hideToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  try {
    if (toast.matches(':popover-open')) toast.hidePopover();
  } catch {}
  toast.hidden = true;
}

function showToast(text, onUndo) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const undoBtn = document.getElementById('toastUndo');
  if (!toast || !toastText) return;
  if (toastTimer) clearTimeout(toastTimer);
  toastText.textContent = text;
  undoAction = typeof onUndo === 'function' ? onUndo : null;
  if (undoBtn) {
    undoBtn.hidden = !undoAction;
    undoBtn.textContent = messages[currentLang].bookmarkUndo;
  }
  toast.hidden = false;
  try {
    if (typeof toast.showPopover === 'function' && !toast.matches(':popover-open')) {
      toast.showPopover();
    }
  } catch {}
  toastTimer = setTimeout(() => {
    hideToast();
    undoAction = null;
  }, undoAction ? 3600 : 1900);
}

// Crisp index-card flick: short low wood tap + filtered cardstock brush (no silent keep-alive audio).
function playCardSound() {
  if (!state.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const now = audioCtx.currentTime;

    // Layer 1: subtle damped desk tap for heavier cardstock feel
    const osc = audioCtx.createOscillator();
    const tapGain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(245, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.042);
    tapGain.gain.setValueAtTime(0.001, now);
    tapGain.gain.linearRampToValueAtTime(0.095, now + 0.004);
    tapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
    osc.connect(tapGain);
    tapGain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.052);

    // Layer 2: brief crisp cardstock slide noise
    const duration = 0.052;
    const sampleRate = audioCtx.sampleRate;
    const frameCount = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = audioCtx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      const env = Math.pow(1 - i / frameCount, 1.8);
      data[i] = (Math.random() * 2 - 1) * env * 0.24;
    }
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2650;
    filter.Q.value = 1.4;

    const brushGain = audioCtx.createGain();
    brushGain.gain.setValueAtTime(0.001, now);
    brushGain.gain.linearRampToValueAtTime(0.11, now + 0.007);
    brushGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    source.connect(filter);
    filter.connect(brushGain);
    brushGain.connect(audioCtx.destination);
    source.start(now);
    source.stop(now + duration + 0.008);
  } catch {
    // Softly ignore autoplay or audio hardware errors.
  }
}

function closeAudioQuietly() {
  if (!audioCtx) return;
  try {
    if (audioCtx.state !== 'closed') audioCtx.close().catch(() => {});
  } catch {}
  audioCtx = null;
}

function updateFeedbackLink() {
  const feedback = document.getElementById('feedback');
  if (!feedback) return;
  const rel = typeof RELEASE === 'string' ? RELEASE : 'v003';
  feedback.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?app=reframe-ask&v=' +
    encodeURIComponent(rel) + '&lang=' + encodeURIComponent(currentLang));
}

function pushHistory(id) {
  if (!id || !PROMPT_BY_ID.has(id)) return;
  if (historyStack[historyStack.length - 1] === id) return;
  historyStack.push(id);
  if (historyStack.length > MAX_HISTORY) historyStack.shift();
}

function canGoPrev() {
  return historyStack.length > 0 || state.cursor > 0;
}

function ensurePromptVisibleInDeck(prompt) {
  if (!prompt) return;
  const idx = state.deck.indexOf(prompt.id);
  if (idx >= 0) {
    state.cursor = idx;
    return;
  }
  state.category = 'all';
  state.deck = shuffledIds('all');
  const newIdx = state.deck.indexOf(prompt.id);
  state.cursor = newIdx >= 0 ? newIdx : 0;
  const filterSelect = document.getElementById('deckFilter');
  if (filterSelect) filterSelect.value = 'all';
  writeStorage();
}

function renderCard(prompt, animate) {
  if (!prompt) return;
  const card = document.getElementById('card');
  const apply = () => {
    activePromptId = prompt.id;
    const t = messages[currentLang];
    const gk = glossKey(currentLang);
    const altKey = gk === 'zh' ? 'en' : 'zh';
    const deckPos = state.deck.indexOf(prompt.id);
    const idxNum = deckPos >= 0 ? deckPos + 1 : 1;

    document.getElementById('cardIndex').textContent = pad4(idxNum) + ' / ' + pad4(state.deck.length);

    const prevBtn = document.getElementById('prevBtn');
    if (prevBtn) {
      prevBtn.disabled = !canGoPrev();
      prevBtn.setAttribute('aria-label', t.prevCard || 'Previous question');
    }

    const tagEl = document.getElementById('cardTag');
    if (tagEl) {
      const catLabel = t['cat_' + prompt.category] || '';
      const isFiltered = state.category !== 'all';
      tagEl.textContent = isFiltered && t.filterActive ? catLabel + ' · ' + t.filterActive : catLabel;
      tagEl.classList.toggle('is-filtered', isFiltered);
      tagEl.setAttribute('aria-label', (t.deckLabel || 'Deck focus') + ': ' + catLabel);
    }

    document.getElementById('askText').textContent = prompt.prompt[gk];

    const altEl = document.getElementById('askTextAlt');
    if (state.bilingual) {
      altEl.textContent = prompt.prompt[altKey];
      altEl.hidden = false;
    } else {
      altEl.hidden = true;
      altEl.textContent = '';
    }

    const frameEl = document.getElementById('frameName');
    if (frameEl) {
      frameEl.replaceChildren(document.createTextNode(prompt.frame[gk]));
      if (state.bilingual && prompt.frame[altKey] && prompt.frame[altKey] !== prompt.frame[gk]) {
        const altSpan = document.createElement('span');
        altSpan.className = 'frame-name-alt';
        altSpan.textContent = ' · ' + prompt.frame[altKey];
        frameEl.append(altSpan);
      }
    }
    document.getElementById('frameSource').textContent = prompt.source[gk] || '';

    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.setAttribute('href', 'https://www.google.com/search?q=' + encodeURIComponent(prompt.query));
    }

    const isSaved = state.bookmarks.includes(prompt.id);
    const bmBtn = document.getElementById('bookmarkBtn');
    if (bmBtn) {
      bmBtn.setAttribute('aria-pressed', String(isSaved));
      bmBtn.setAttribute('aria-label', isSaved ? t.bookmarkRemove : t.bookmarkAdd);
    }
  };

  const reduceMotion = typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || !card || reduceMotion) {
    apply();
    return;
  }
  if (turnTimer) clearTimeout(turnTimer);
  card.classList.add('is-turning');
  turnTimer = setTimeout(() => {
    apply();
    card.classList.remove('is-turning');
  }, 105);
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  const empty = document.getElementById('bookmarkEmpty');
  const count = document.getElementById('bookmarkCount');
  if (!list || !empty || !count) return;

  const t = messages[currentLang];
  const gk = glossKey(currentLang);
  count.textContent = String(state.bookmarks.length);
  empty.hidden = state.bookmarks.length > 0;
  list.replaceChildren();

  for (const id of state.bookmarks) {
    const prompt = PROMPT_BY_ID.get(id);
    if (!prompt) continue;
    const li = document.createElement('li');
    li.className = 'bookmark-item';

    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'bookmark-jump';
    const title = document.createElement('strong');
    title.textContent = prompt.prompt[gk];
    const sub = document.createElement('span');
    sub.textContent = (t['cat_' + prompt.category] || '') + ' · ' + prompt.frame[gk];
    jump.append(title, sub);
    jump.addEventListener('click', () => {
      if (activePromptId && activePromptId !== id) pushHistory(activePromptId);
      ensurePromptVisibleInDeck(prompt);
      writeStorage();
      renderCard(prompt, true);
      updateHash(id);
      const dlg = document.getElementById('helpDialog');
      if (dlg?.open) dlg.close();
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'bookmark-del';
    del.textContent = '×';
    del.setAttribute('aria-label', t.bookmarkRemoveLabel + ' ' + prompt.frame[gk]);
    del.addEventListener('click', () => removeBookmark(id));

    li.append(jump, del);
    list.append(li);
  }
}

function updatePrefsUI() {
  const t = messages[currentLang];
  const soundBtn = document.getElementById('soundToggle');
  if (soundBtn) {
    soundBtn.setAttribute('aria-pressed', String(state.sound));
    soundBtn.textContent = state.sound ? t.soundOn : t.soundOff;
  }
  const biBtn = document.getElementById('bilingualToggle');
  if (biBtn) {
    biBtn.setAttribute('aria-pressed', String(state.bilingual));
    biBtn.textContent = state.bilingual ? t.bilingualBoth : t.bilingualSingle;
  }
  const filterSelect = document.getElementById('deckFilter');
  if (filterSelect) {
    filterSelect.setAttribute('aria-label', t.deckLabel);
    filterSelect.value = state.category;
  }
}

function applyLanguage(lang) {
  currentLang = Object.hasOwn(messages, lang) ? lang : 'en';
  const t = messages[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appName;

  const titleEl = document.getElementById('appTitle');
  if (titleEl) titleEl.textContent = t.appName;

  const versionEl = document.getElementById('version');
  if (versionEl && typeof RELEASE === 'string') {
    versionEl.textContent = RELEASE + ' · Beta';
  }

  for (const el of document.querySelectorAll('[data-text]')) {
    const key = el.dataset.text;
    if (key && Object.hasOwn(t, key)) {
      el.textContent = t[key];
    }
  }

  const langSelect = document.getElementById('language');
  if (langSelect) {
    langSelect.setAttribute('aria-label', t.language);
    langSelect.value = state.lang;
  }
  const helpBtn = document.getElementById('help');
  if (helpBtn) helpBtn.setAttribute('aria-label', t.help);
  const closeBtn = document.getElementById('close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.close);
  const otherApps = document.getElementById('otherApps');
  if (otherApps) otherApps.setAttribute('aria-label', t.otherAppsAria);

  updateFeedbackLink();
  updatePrefsUI();
  renderBookmarks();

  const currentPrompt = PROMPT_BY_ID.get(activePromptId) || PROMPT_BY_ID.get(state.deck[state.cursor]) || PROMPTS[0];
  renderCard(currentPrompt, false);
}

function populateLanguageSelect() {
  const select = document.getElementById('language');
  if (!select) return;
  select.replaceChildren();
  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.dataset.text = 'auto';
  autoOpt.textContent = messages[currentLang].auto;
  select.append(autoOpt);
  for (const [code, dict] of Object.entries(messages)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = dict.name;
    select.append(opt);
  }
}

function updateHash(id) {
  if (!id || !PROMPT_BY_ID.has(id)) return;
  try {
    if (location.protocol !== 'file:') {
      history.replaceState(history.state, '', '#' + encodeURIComponent(id));
    } else {
      location.hash = encodeURIComponent(id);
    }
  } catch {
    // Ignore history restrictions.
  }
}

function drawNext() {
  if (!state.deck.length) return;
  const lastId = activePromptId || state.deck[state.cursor];
  pushHistory(lastId);
  let nextCursor = state.cursor + 1;
  if (nextCursor >= state.deck.length) {
    state.deck = shuffledIds(state.category, lastId);
    nextCursor = 0;
    showToast(messages[currentLang].cycleDone);
  }
  state.cursor = nextCursor;
  const nextPrompt = PROMPT_BY_ID.get(state.deck[state.cursor]) || PROMPTS[0];
  writeStorage();
  playCardSound();
  renderCard(nextPrompt, true);
  updateHash(nextPrompt.id);
}

function drawPrev() {
  if (!canGoPrev()) return;
  let prevPrompt = null;
  while (historyStack.length > 0) {
    const prevId = historyStack.pop();
    if (prevId && prevId !== activePromptId && PROMPT_BY_ID.has(prevId)) {
      prevPrompt = PROMPT_BY_ID.get(prevId);
      break;
    }
  }
  if (prevPrompt) {
    ensurePromptVisibleInDeck(prevPrompt);
  } else if (state.cursor > 0) {
    state.cursor -= 1;
    prevPrompt = PROMPT_BY_ID.get(state.deck[state.cursor]) || null;
  }
  if (!prevPrompt) return;
  writeStorage();
  playCardSound();
  renderCard(prevPrompt, true);
  updateHash(prevPrompt.id);
}

function switchCategory(cat) {
  const nextCat = CATEGORIES.includes(cat) ? cat : 'all';
  if (nextCat === state.category && sanitizeDeck(state.deck, nextCat)) return;
  state.category = nextCat;
  state.deck = shuffledIds(nextCat, activePromptId);
  state.cursor = 0;
  historyStack = [];
  const nextPrompt = PROMPT_BY_ID.get(state.deck[0]) || PROMPTS[0];
  writeStorage();
  renderCard(nextPrompt, true);
  if (nextPrompt) updateHash(nextPrompt.id);
  const dlg = document.getElementById('helpDialog');
  if (dlg?.open) dlg.close();
  const t = messages[currentLang];
  const label = t['cat_' + nextCat] || nextCat;
  const msg = (t.switchedCategory || '{cat} ({count})')
    .replace('{cat}', label)
    .replace('{count}', String(state.deck.length));
  showToast(msg);
}

function toggleBookmark() {
  if (!activePromptId || !PROMPT_BY_ID.has(activePromptId)) return;
  const idx = state.bookmarks.indexOf(activePromptId);
  if (idx >= 0) {
    removeBookmark(activePromptId);
  } else {
    state.bookmarks.unshift(activePromptId);
    writeStorage();
    renderBookmarks();
    renderCard(PROMPT_BY_ID.get(activePromptId), false);
    showToast(messages[currentLang].savedBookmark);
  }
}

function removeBookmark(id) {
  const idx = state.bookmarks.indexOf(id);
  if (idx < 0) return;
  state.bookmarks.splice(idx, 1);
  writeStorage();
  renderBookmarks();
  if (activePromptId === id) {
    renderCard(PROMPT_BY_ID.get(activePromptId), false);
  }
  showToast(messages[currentLang].removedBookmark, () => {
    if (!state.bookmarks.includes(id) && PROMPT_BY_ID.has(id)) {
      state.bookmarks.splice(Math.min(idx, state.bookmarks.length), 0, id);
      writeStorage();
      renderBookmarks();
      if (activePromptId === id) {
        renderCard(PROMPT_BY_ID.get(activePromptId), false);
      }
    }
  });
}

function copyFallback(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildShareURL(prompt) {
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    const url = new URL(location.href);
    url.hash = encodeURIComponent(prompt.id);
    return url.href;
  }
  return 'https://peterkuo.github.io/reframe-ask/#' + encodeURIComponent(prompt.id);
}

async function shareCurrentCard() {
  const prompt = PROMPT_BY_ID.get(activePromptId);
  if (!prompt) return;
  updateHash(prompt.id);
  const url = buildShareURL(prompt);
  const gk = glossKey(currentLang);
  const text = prompt.prompt[gk] + ' — ' + prompt.frame[gk];
  const clipboardText = gk === 'zh'
    ? '「' + prompt.prompt[gk] + '」\n—— ' + prompt.frame[gk] + '\n' + url
    : '\u201C' + prompt.prompt[gk] + '\u201D\n— ' + prompt.frame[gk] + '\n' + url;

  if (navigator.share) {
    try {
      await navigator.share({ title: messages[currentLang].appName, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(clipboardText);
      showToast(messages[currentLang].copied);
      return;
    } catch {
      // Fall through to execCommand fallback.
    }
  }
  if (copyFallback(clipboardText)) {
    showToast(messages[currentLang].copied);
  } else {
    showToast(messages[currentLang].shareFailed);
  }
}

function readHashPrompt() {
  try {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    if (raw && PROMPT_BY_ID.has(raw)) return PROMPT_BY_ID.get(raw);
  } catch {
    // Ignore malformed hash.
  }
  return null;
}

function isExternalExtensionError(event) {
  const extPattern = /^(?:chrome-extension|moz-extension|safari-extension|safari-web-extension):/i;
  if (event?.filename && extPattern.test(event.filename)) return true;
  if (event?.message === 'Script error.' && !event?.filename) return true;
  const stack = event?.error?.stack || event?.reason?.stack || '';
  if (stack && extPattern.test(stack) && !stack.includes(location.origin)) return true;
  return false;
}

function showErrorEscape(event) {
  if (isExternalExtensionError(event)) return;
  const banner = document.getElementById('errorBanner');
  if (banner) banner.hidden = false;
}

function bindEvents() {
  document.getElementById('nextBtn')?.addEventListener('click', drawNext);
  document.getElementById('prevBtn')?.addEventListener('click', drawPrev);
  document.getElementById('shareBtn')?.addEventListener('click', shareCurrentCard);
  document.getElementById('bookmarkBtn')?.addEventListener('click', toggleBookmark);

  document.getElementById('cardTag')?.addEventListener('click', () => {
    renderBookmarks();
    const dlg = document.getElementById('helpDialog');
    if (dlg && !dlg.open) dlg.showModal();
    document.getElementById('deckFilter')?.focus();
  });

  document.getElementById('help')?.addEventListener('click', () => {
    renderBookmarks();
    const dlg = document.getElementById('helpDialog');
    if (dlg && !dlg.open) dlg.showModal();
  });

  document.getElementById('helpDialog')?.addEventListener('click', event => {
    const dlg = event.currentTarget;
    if (event.target === dlg) dlg.close();
  });

  document.getElementById('language')?.addEventListener('change', event => {
    const chosen = event.currentTarget.value;
    state.lang = chosen && Object.hasOwn(messages, chosen) ? chosen : '';
    writeStorage();
    applyLanguage(resolveLanguage());
  });

  document.getElementById('deckFilter')?.addEventListener('change', event => {
    switchCategory(event.currentTarget.value);
  });

  document.getElementById('soundToggle')?.addEventListener('click', () => {
    state.sound = !state.sound;
    writeStorage();
    updatePrefsUI();
    if (state.sound) playCardSound();
  });

  document.getElementById('bilingualToggle')?.addEventListener('click', () => {
    state.bilingual = !state.bilingual;
    writeStorage();
    updatePrefsUI();
    const prompt = PROMPT_BY_ID.get(activePromptId);
    if (prompt) renderCard(prompt, false);
  });

  document.getElementById('toastUndo')?.addEventListener('click', () => {
    if (typeof undoAction === 'function') {
      const fn = undoAction;
      undoAction = null;
      if (toastTimer) clearTimeout(toastTimer);
      hideToast();
      fn();
    }
  });

  document.getElementById('errorReload')?.addEventListener('click', () => location.assign(location.href));
  document.getElementById('errorReset')?.addEventListener('click', () => {
    clearStorage();
    location.assign(location.href);
  });

  window.addEventListener('hashchange', () => {
    const target = readHashPrompt();
    if (target && target.id !== activePromptId) {
      ensurePromptVisibleInDeck(target);
      writeStorage();
      renderCard(target, true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });

  window.addEventListener('pagehide', closeAudioQuietly);

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const dlg = document.getElementById('helpDialog');

    if (event.key === '?' || (event.shiftKey && event.key === '/')) {
      event.preventDefault();
      if (dlg?.open) dlg.close();
      else { renderBookmarks(); dlg?.showModal(); }
      return;
    }
    if (dlg?.open) return;

    if (event.key === 'ArrowRight' || event.key === ' ') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawNext();
    } else if (event.key === 'ArrowLeft') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawPrev();
    } else if (event.key === 'n' || event.key === 'N') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'p' || event.key === 'P') {
      event.preventDefault();
      drawPrev();
    } else if (event.key === 'b' || event.key === 'B') {
      event.preventDefault();
      toggleBookmark();
    } else if (event.key === 's' || event.key === 'S') {
      event.preventDefault();
      shareCurrentCard();
    }
  });

  window.addEventListener('error', showErrorEscape);
  window.addEventListener('unhandledrejection', showErrorEscape);
}

function init() {
  loadState();
  currentLang = resolveLanguage();
  populateLanguageSelect();

  const hashed = readHashPrompt();
  if (hashed) {
    ensurePromptVisibleInDeck(hashed);
    activePromptId = hashed.id;
  } else {
    activePromptId = state.deck[state.cursor] || PROMPTS[0]?.id || '';
  }

  applyLanguage(currentLang);
  bindEvents();
}

init();
