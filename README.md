# Reframe Ask (`reframe-ask`)

**Live site:** https://peterkuo.github.io/reframe-ask/
**Public directory:** https://peterkuo.github.io/webApps/
**Status:** `v001 · Beta`

No answers. No lectures. Just **110 sharp, non-preachy questions** on one quiet index card — crafted to interrupt rumination and pivot a stuck mind across five themes: self-detachment, decision anxiety, relationship boundaries, creative block, and time perspective.

Each prompt names the verifiable psychology, philosophy, or decision-making framework behind it (such as the *10-10-10 Rule*, *Socratic Questioning*, *Inversion*, *Pre-Mortem*, and *Separation of Tasks*), paired with a one-tap **Explore on Google ↗** link to dig deeper into the method itself.

## Features

- **Minimal index card:** Monospace card counter (`001 / 110`), subtle category pill, sharp question, hairline divider, framework name, and concise source attribution.
- **One-hand bottom action dock:**
  - **Next question** — full-deck Fisher-Yates shuffle without repeats until every prompt in the current deck has appeared, with a subtle optional cardstock flick sound.
  - **Explore on Google ↗** — opens a curated search query for the underlying psychology or decision framework in a new tab.
  - **Share prompt** — locks a `#prompt-id` URL hash so anyone opening the link lands directly on the exact same question.
- **Local bookmarks & category focus inside `?`:** Save favorites from the card corner, jump back to them anytime, remove them with Undo, and optionally focus the deck on a single category (`All`, `Self-detachment`, `Decision anxiety`, `Boundaries`, `Creative block`, `Time perspective`). Opening a `#id` link automatically switches back to `All` if needed so shared links always resolve.
- **Preferences inside `?`:** Toggle the synthesized cardstock tap sound and switch between single-language and bilingual `EN + 繁中` question display.
- **Languages:** Prompts and framework notes are curated in Traditional Chinese (`zh-TW`) and English (`en`); interface controls, Help, sharing, and install guidance are localized in **18 languages** (including RTL Arabic).
- **Offline & portable:** Service Worker caching with separate browser/installed update modes, plus a single-file portable `offline.html` download (`Ctrl+S` / `⌘S`).

## Keyboard Shortcuts

- `Space` / `→` / `N` — Next question
- `B` — Toggle bookmark
- `S` — Share current question
- `?` — Open / close Help, Bookmarks & Deck Focus
- `Esc` — Close Help dialog
- `Ctrl+S` / `⌘+S` — Download offline single-file HTML

## Add to Home Screen

- **iPhone / iPad (Safari):** Open the site, tap **Share** → **Add to Home Screen** → **Add**.
- **Android (Chrome):** Open the site, tap **⋮** → **Install** or **Add to Home screen**, and follow the prompts.

Installed apps update only when you open `?` and choose **Check for updates and install**. The standalone `offline.html` file never updates itself, even when online.

## Privacy

- All bookmarks, shuffle order, category focus, language selection, and preferences stay strictly in your browser's local storage.
- No login, no backend, no tracking of which questions you read or save, and no external runtime fonts/scripts/CDNs.
- The live GitHub Pages site counts anonymous online page views via [GoatCounter](https://www.goatcounter.com/help/privacy) at the fixed path `/reframe-ask/` (excluding URL parameters, `#id` fragments, offline files, and local previews).

## Development & Verification

```bash
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Using the sibling `webapp-kit`:

```bash
node ../webapp-kit/tools/stability-lint.mjs reframe-ask
node ../webapp-kit/tools/stability-smoke.mjs reframe-ask
```

## License & Author

Licensed under the [MIT License](LICENSE).
Created by **TaiOne** — TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.
