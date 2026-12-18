<div align="center">

<h1>GoalCheck &amp; GoalCheck Advance</h1>

<p><strong>Plan your week. Drag a task to a new day, then open Deep Focus to work on it. Your board stays in your browser; no account needed.</strong></p>

<p><strong><a href="https://avithegod2010.github.io/Goalcheck/">Try Advance in your browser</a></strong> · <a href="#choose-your-edition">Compare Base and Advance</a> · <a href="https://github.com/Avithegod2010/Goalcheck/releases/tag/android/v0.7.0">Android debug APKs (v0.7.0)</a></p>

<p><a href="docs/screenshots/advance-calendar.png"><img src="docs/screenshots/advance-calendar.png" width="780" alt="GoalCheck Advance: a sample portfolio board on a monthly calendar, with one overdue task and upcoming deadlines" /></a></p>

</div>

<a name="choose-your-edition"></a>

## 🗂️ Choose your edition

| GoalCheck Base | GoalCheck Advance |
| :---: | :---: |
| <a href="docs/screenshots/base-checklist.png"><img src="docs/screenshots/base-checklist.png" width="350" alt="Base edition checklist with goals and task progress" /></a> | <a href="https://avithegod2010.github.io/Goalcheck/"><img src="docs/screenshots/advance-checklist.png" width="350" alt="Advance edition checklist with focus timer, heatmap and habits" /></a> |
| A focused checklist, progress rings and a Pomodoro timer. | Adds calendar, Kanban, analytics and more ways to plan. |

<a name="what-is-it"></a>

<details>
<summary>Project illustration</summary>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="readme-hero.png" />
  <img src="readme-hero.gif" width="820" alt="An illustrated checklist and progress ring" />
</picture>

</details>

## ✅ What is it?

GoalCheck turns any checklist into a **multi-goal board**: boards → categories → tasks, with progress rings, priorities, notes, micro-steps, dependency locks, recurring categories, rapid-add parsing (`!high` `@today`), and a drift-free Pomodoro focus timer with a floating pill.

<details>
<summary>Full edition feature list</summary>

**GoalCheck Advance** (default build) adds the power tools: Checklist / Week / **Calendar month grid** (drag a chip to another day to reschedule) / **Roadmap timeline** / Kanban / Eisenhower Matrix / Mind Map / Analytics views, a 365-day activity heatmap, RPG gamification (XP, levels, combo, skills, auras, achievements), habits & streaks, task due dates + **smart recurrence** ("every 2nd Tuesday", weekdays-only), per-goal focus attribution, **per-task time tracking** (manual logs + stopwatch), **Markdown notes with inline checklists**, a global fuzzy search palette (`Ctrl/⌘+K`), **Deep Focus** (a fullscreen one-task overlay), a guided **Weekly Review** ritual, an annual **Year-in-Review Wrapped** card, **importers for Todoist / TickTick / Google Tasks** exports, local due-date reminders (service worker, opt-in), auto-snapshot rotation for the sync file, drag-and-drop everywhere, a demo-data generator, 11 themes, 13 particle engines, atmosphere presets, an audio studio with 7 generative ambient streams, theme JSON sharing, and a Data Doctor for storage integrity.

**GoalCheck (base)** is the calm edition: the core planner, 2 themes, completion confetti — nothing else.

</details>

## 📸 Screenshots

**Kanban view** — drag & drop across To Do / In Progress / Done

![GoalCheck Advance — Kanban](docs/screenshots/advance-kanban.png)

**[Calendar view](docs/screenshots/advance-calendar.png)** — drag a task to a new day to reschedule it, or drop it in the top pool to remove its due date.

**Deep Focus** — a fullscreen one-task overlay with its own timer and ambient streams; everything else hidden

![GoalCheck Advance — Deep Focus](docs/screenshots/advance-deep-focus.png)

**Analytics view** — completion rate, focus time per goal, category workload

![GoalCheck Advance — Analytics](docs/screenshots/advance-analytics.png)

## 📱 Install it as an app (PWA)

GoalCheck is an **installable, offline-first PWA**: a web app manifest (per-edition name + icons), a service worker that precaches the app shell, and a custom install card. Once installed it launches full-screen from your home screen / address bar — **and works with the network completely cut off** (the app is 100% client-side, so offline-first is free).

- **Desktop:** Chrome / Edge → install icon in the address bar, or the in-app **Install** card.
- **Android:** Chrome → ⋮ → *Add to Home screen* / the in-app install card.
- **iOS:** Share → *Add to Home Screen*.
- Storage lives in **IndexedDB** (schema v5) — orders of magnitude beyond the old localStorage ceiling, with the same quota-resilience guarantees: if the quota is ever hit, the largest embedded images are pruned automatically (with a warning toast + backup nudge) — your tasks, notes and streaks are never dropped. Existing users are migrated automatically; a localStorage backup copy is kept as belt-and-braces.
- **App shortcuts** (Android/desktop PWA): long-press the launcher icon for Week view, Quick-add and Start focus.

## 🌍 Languages

The UI ships in **English, हिन्दी, Español, Deutsch, Français, Português (BR), 日本語 and Русский** — switch anytime in **Settings → Language** (auto-detected from your browser on first visit). Every locale is key-complete and compile-enforced against the English source catalog (783 keys), so a missing translation can never ship. Long-form onboarding paragraphs are translated too; only content data (sample tasks, stream names) stays English.

## 🆕 v0.7.0 — real-life workflows

- **Calendar interop (`.ics`)** — export any board's dated tasks to Google/Apple/Outlook; import `.ics` files back as a board.
- **Natural-language quick add** — `milk #errands tomorrow !high ~2 every week` becomes chips (due date, priority, category, focus estimate, recurrence) before you hit Enter.
- **Voice quick add** — a mic button (where the browser supports speech recognition) dictates the same line, in your UI language.
- **Smart week planner** — rebalances overdue/overloaded/priority tasks across the next 7 days within a per-day focus capacity you control; one-tap Apply.
- **Capacity bars** — every day header in Week view shows live load vs. capacity.
- **Archive** — retire finished boards without deleting; restore anytime from the sidebar's Archived section.
- **Share links** — a board compressed into a URL hash; the recipient imports a copy, 100% server-free.
- **Task attachments** — up to 5 MB of files per task; bytes in IndexedDB, metadata in the workspace; image thumbnails inline.
- **Print / PDF week plan** — a clean A4-landscape week table straight from Week view.
- 8 languages, signed-Android-ready CI, Lighthouse + bundle-budget lanes, WebKit E2E, visual regression baselines.

## 🤖 Android app (zero permissions)

A Capacitor shell wraps the same static export into a native APK — and the template's `android.permission.INTERNET` is **removed**, so the OS enforces the no-network promise. CI builds debug APKs for both editions on every `android/v*` tag and attaches them to the release — and once the keystore secret is configured, **signed release APKs + Play-ready AABs** too (versioned from `package.json`). The [v0.7.0 Android release](https://github.com/Avithegod2010/Goalcheck/releases/tag/android/v0.7.0) contains **debug APKs** for Base and Advance, not production release builds. For everyday use, [open the browser app](https://avithegod2010.github.io/Goalcheck/).

```bash
bun run build:capacitor:advance   # static export → capacitor/www → cap sync
cd capacitor/android && ./gradlew assembleDebug
# → app/build/outputs/apk/debug/app-debug.apk  (expect ZERO permissions)
```

See [`capacitor/README.md`](capacitor/README.md) for prerequisites and [`download/ANDROID.md`](download/ANDROID.md) for the full build/sign/sideload guide.

## Privacy

> **No data collected. No analytics. No network. Everything stays on your device.**

Full policy: **[privacy.html](https://avithegod2010.github.io/Goalcheck/privacy.html)** (also at `public/privacy.html` in the repo).

- All state lives in **IndexedDB** on your machine (schema-versioned, with automatic migrations; a localStorage backup copy is kept after the v5 migration).
- The only optional file access is the **sync-file** feature (Advance): you explicitly pick a local file, and the app writes your backup there. Nothing is uploaded.
- Full JSON export/import anytime — your backup, your disk.
- A full pre-publication security audit is documented in [`download/SECURITY-AUDIT.md`](download/SECURITY-AUDIT.md).

## Two editions, one storage schema

| | GoalCheck (base) | GoalCheck Advance |
|---|---|---|
| Views | Checklist | + Week, Calendar, Roadmap, Kanban, Matrix, Mind Map, Analytics, Deep Focus |
| Themes | 2 (Nebula / Nordic) | 11 + 13 particle engines + presets |
| Extras | — | Habits, achievements, due dates + smart recurrence, time tracking, Markdown notes, weekly review, Year Wrapped, importers, reminders, auto-snapshots, palette, DnD, demo data, templates, audio studio, Data Doctor, theme sharing, `.ics` import/export, smart week planner + capacity bars, task attachments, NL quick add, voice input, share links, print week |

Both editions read the **same storage schema**, so switching between them never loses data — and Advance builds let you switch **inside the app** with the always-visible header switcher (`Normal | Advance` — or Settings → Edition) anytime.

## Run it

```bash
bun install

# Advance edition (default)
bun run dev

# Base edition
bun run dev:base
```

Production:

```bash
bun run build        # Advance
bun run build:base   # Base
bun run start

# Static export for static hosting (GitHub Pages uses this):
BUILD_TARGET=pages NEXT_PUBLIC_GC_EDITION=pro bunx next build
```

Quality gates (run in CI on every push):

```bash
bun run lint         # ESLint
bun run typecheck    # tsc --noEmit (strict)
bunx vitest run      # 214 unit tests (engine, migrations, NLP, planner, ics, share links, attachments)
bunx playwright test # E2E on Chromium + WebKit (golden path + drag-and-drop), visual baselines behind GC_VISUAL=1
```

## Project docs

- [`download/ROADMAP.md`](download/ROADMAP.md) — phase-by-phase roadmap (GitHub → PWA → Android → IzzyOnDroid/F-Droid) and the feature backlog
- [`download/REPO-STRATEGY.md`](download/REPO-STRATEGY.md) — why one monorepo hosts both editions, tag scheme & release flow
- [`download/SECURITY-AUDIT.md`](download/SECURITY-AUDIT.md) — the pre-publication security audit (Q&A format)
- [`CHANGELOG.md`](CHANGELOG.md) · [`SECURITY.md`](SECURITY.md) · [`CONTRIBUTING.md`](CONTRIBUTING.md)
- [`fastlane/`](fastlane/) — store metadata for both Android editions (IzzyOnDroid/F-Droid)
- [`upload/`](upload/) — the original single-file prototype this project was rebuilt from (kept for history, not part of the app)

## Contributing

Issues and PRs welcome. Keep the local-first guarantee: no network calls, no accounts, no trackers — PRs that add outbound traffic will be declined.

## License

[MIT](LICENSE) © 2026 Arnav Nayak (Avithegod2010)
