# Exam Night — Project Handoff

Last updated: 2026-12-08

This file is the single source of truth for resuming the project in a new session or with a different model. Read it first, then continue from **Next steps**.

---

## 1. What we are building

A study platform for exam nights, covering all Level 2 / First semester subjects.

- **Content language:** English (the exams are in English).
- **UI language:** Arabic ⇄ English toggle (RTL/LTR).
- **Arabic hints:** collapsible hints for hard concepts.
- **Deployment:** PWA (online + offline).
- **Videos:** ignored completely; written content only.
- **Project location:**
  `/mnt/e53a0a0f-0a79-45e9-98ae-714e69243bd0/Study Notes/College/Level 2/First semester/exam-platform`

### Subjects — all ready

| ID | Subject | Chapters | Questions | Flashcards |
|---|---|---|---|---|
| `database` | Database Systems | 4 | 109 | 40 |
| `data-structure` | Data Structures | 8 | 368 | 50 |
| `linear-algebra` | Linear Algebra | 3 | 95 | 28 |
| `logical-programming` | Logical Programming | 3 | 379 | 26 |
| `microprocessor` | Microprocessor & Assembly | 4 | 147 | 33 |
| `qa-ac` | Quality Assurance & Control | 4 | 146 | 39 |
| `web` | Web Technology | 4 | 69 | 38 |
| **Total** | **7 subjects** | **30** | **1313** | **254** |

Every subject has: English summaries, **Arabic explanations** (English terms preserved), key terms, formulas, **worked examples (code + solved problems)**, Arabic hints, MCQs and True/False questions with explanations, and flashcards.

---

## 2. Decisions locked

1. Content (summaries, questions, answers) is **English**.
2. UI has a **language toggle** (Arabic default, English available).
3. **Arabic hints** are collapsible per chapter.
4. **PWA** target: online + offline.
5. **No videos** — written material only.
6. Design: warm paper background, vermilion primary, permanent ink sidebar, Space Grotesk (display) + Manrope (Latin body) + IBM Plex Sans Arabic + JetBrains Mono.
7. Light/dark mode.
8. No backend: progress stored in `localStorage`.
9. HashRouter + `base: './'` for static hosting anywhere.
10. Deployed as a **public GitHub Pages** site: <https://badranuxui.github.io/exam-night/>.

---

## 3. Current status

### Done

- Vite + React + TypeScript + Tailwind v4.
- Full page set: Home, Subjects, Subject, Chapter, Quiz, Flashcards, Tools, Search, Progress, 404.
- Quiz engine: practice + exam mode, timer, explanations, retry wrong answers, keyboard shortcuts.
- Flashcards: 3D flip, shuffle, known/review tracking.
- Tools: matrix determinant/inverse, number-base converter, 8086 physical address, truth tables, Pomodoro.
- Bilingual UI (AR/EN, RTL/LTR), light/dark theme, localStorage progress.
- **PWA complete**: manifest, icons (192/512/maskable/apple), service worker with precache + Google Fonts runtime caching. Offline verified with Chrome offline mode (home and chapter load with the network disabled).
- **All seven subjects written and registered** (`status: 'ready'`).
- Home quick actions (random quiz / flashcards) now pick a **random ready subject** instead of always Database.
- **Deployed on GitHub Pages:** <https://badranuxui.github.io/exam-night/> (public repo `badranuxui/exam-night`). Auto-deploys on every push to `main` via `.github/workflows/deploy.yml`.
- **Scanned Data Structures exams OCR'd and mined.** `tools/ocr.py` (RapidOCR) + `tools/ocr-scans.sh` produced `content/ocr/`. The 2023/2024 and 2025/2026 finals, the solved midterm and the Arabic midterm added **73 new questions** (Data Structures 84 → 157). Answers were taken from the marked/circled options in the scans.
- The exam countdown was **removed from the Home page** because no real exam timetable exists yet. The component (`src/components/ExamCountdown.tsx`) is kept for when the schedule arrives.
- **Bilingual explanations:** every one of the 30 chapters now has an Arabic explanation (`summaryAr`) that keeps the English technical terms. In Arabic UI the Arabic explanation is shown by default, with a per-chapter **Arabic ⇄ English** toggle. Questions stay English in both modes.
- **Full Arabic parity:** all 30 `summaryAr` blocks were rewritten to match the English explanations section for section — same headings, tables, code fences and worked examples, with **≥70% Arabic word ratio** and translated example captions/solutions. Enforced automatically by `tools/language-parity-test.mjs` (use `node tools/set-summary-ar.mjs <file> <subject/chapter> <md>` to update one chapter safely). `tools/rtl-test.mjs` additionally verifies Arabic RTL alignment, table direction, right-aligned headers and clean rendering in the browser.
- **Worked examples:** 77 examples (C++, SQL, Prolog, assembly, HTML/CSS/JS, and solved problems) live in `src/data/enrichment/` and render in a dedicated **Examples** tab with code blocks and bilingual captions/solutions.
- **Lecture-order restructure:** Data Structures now has **8 chapters** matching the eight lectures — Overview, Pointers and Arrays, Linked Lists, Stacks, Queue, Trees, Binary Search Trees, Graphs — with the existing 157 questions redistributed and renumbered. No two lectures are merged.
- **New question banks added:** the 247-question Data Structures MCQ bank, the 85-question True/False bank, and the Database question bank were parsed, deduplicated against existing questions, and merged into `src/data/extra-questions.ts`. Data Structures grew 157 → 265, Database 78 → 109. Total **545 → 684**.
- **Answer-bearing PDFs mined (2026-12-07):** `tools/import-banks.mjs` parses the solved Prolog bank (250 MCQ + 150 T/F), the 105-question Microprocessor final MCQ, the Linear Algebra comprehensive bank (30 MCQ + 20 T/F), the Data Structures review bank (145 solved MCQ + 85 T/F), and the solved QA 103-question bank. After token-similarity deduplication, **629 new questions** were generated into `src/data/bank-questions.ts` and merged in `src/data/subjects.ts`. Totals: Prolog 55 → 379, Microprocessor 68 → 147, Linear Algebra 48 → 95, Data Structures 265 → 368, QA 70 → 146. Overall **684 → 1313**, with unique IDs and no cross-subject duplicates.
- **Data Structures explanations deepened:** all 8 chapters now carry a substantial "deep dive" layer (formal definitions, counting rules, traced insert/delete/traversal/queue examples, complexity derivations and exam traps). Word counts rose from 271–710 to **961–1443** English words per chapter, with matching Arabic depth. Data Structures examples grew from 13 to **21** (memory cost, pointer arithmetic, list reversal, balanced parentheses, circular wrap-around, tree reconstruction, two-child BST deletion, topological sort).
- **Depth pass completed across all seven subjects (2026-12-08):** every non-DS chapter gained the same deep-dive layer in English *and* Arabic — Database (architecture, ER→relational mapping, normalisation walk-throughs, SQL DDL), Linear Algebra (rank/consistency, Gauss–Jordan inverse, Cramer's rule), Logical Programming (terms/unification traces, list processing, cut/findall/trace), Microprocessor (binary arithmetic, physical-address and stack traces, addressing modes, flag/jump logic), QA & Control (test design, Cp/Cpk and control charts, value stream/takt/DMAIC, quality gurus/ISO 9001), and Web Technology (HTTP/DNS/URL pipeline, tables/forms/validation, CSS specificity/box model/flex-grid, JS event loop/closures/DOM/fetch). Each chapter now has formal definitions, step-by-step worked traces, comparison tables and exam traps; Arabic mirrors the English section for section. **12 new worked examples** were added (Microprocessor 4, QA 4, Web 4), bringing the total from 65 to **77**.
- **UI redesign:** warm paper background, vermilion/orange primary, permanent ink sidebar, Space Grotesk + Manrope + IBM Plex Sans Arabic + JetBrains Mono, refreshed hero panel, subject cards, chapter header, dark mode, and code blocks.
- **Arabic RTL fix:** `.study-prose` now uses `text-align: start`, with dedicated `[dir="rtl"]` rules, an Arabic font stack, and isolated inline code so mixed Arabic/English explanations align correctly.
- **Source-files UI removed:** the old Resources section on the subject page and the per-question source chip in the quiz are gone.
- **Analytics:** Google Tag Manager container **`GTM-N5RDNWJH`** is installed in `index.html` (head script + noscript fallback). Because the app uses `HashRouter`, every route change pushes a `spa_page_view` event with `page_path`, `page_location` and `page_title` to `dataLayer`; use a Custom Event trigger in GTM to forward it to GA4. A small pre-GTM script also moves a `gtm_debug` parameter out of the hash so GTM Preview / Tag Assistant can connect to hash URLs.
- Content extraction pipeline: `tools/extract.py`.
  - 140 / 172 files extracted.
  - 21 files need vision/OCR.
  - 10 media files skipped.
  - 7 exact duplicates detected.
  - Report: `content/REPORT.md`; inventory: `content/inventory.json`; raw text: `content/raw/`.
- Automated tests (all pass, zero console errors):
  - `tools/smoke.mjs` — routing, quiz flow, search, progress.
  - `tools/qa2.mjs` — language toggle, dark mode, flashcards flip, tools, mobile.
  - `tools/pwa-test.mjs` — service worker, manifest, offline reload.
  - `tools/ds-test.mjs` — Data Structures subject end to end.
  - `tools/all-subjects-test.mjs` — all 7 subjects: pages, chapter counts, quiz start/answer/feedback, flashcard counts, totals.
  - `tools/bilingual-test.mjs` — Arabic/English explanations, examples tab, language toggle, English quiz prompts.
  - `tools/language-parity-test.mjs` — Arabic summaries must match English structure (headings, tables, code fences, ≥70% Arabic word ratio, example captions/solutions).
  - `tools/rtl-test.mjs` — Arabic explanation renders RTL with right-aligned headings and table headers, no escaped-character artefacts.
  - `tools/verify-live.mjs` — checks the deployed GitHub Pages site (1313 total, Data Structures chapter/quiz).

### In progress

- Nothing broken. All requested content and features are complete and deployed.

### Next steps (optional polish)

0. **Depth pass is complete for all seven subjects.** Optional next: add 1–2 more worked examples per chapter and re-check imported-bank explanations (most are still the generic `The correct answer is **X**.`).

1. **Exam dates:** waiting for the real exam timetable from the user. When it arrives, re-enable `ExamCountdown` on Home and prefill the dates.
2. **More past-exam questions:** the remaining scanned files are lecture summaries, not question banks:
   - `DataBase/Exams/DataBase Sheet.pdf` (32 pages) — chapter summary.
   - `Microprocessor&Assembly/شرح وملخصات/Sheet.pdf` (24 pages) — chapter summaries.
   - `QA&AC/Exmas/sheet Quality assurance and control_.pdf` (24 pages) — summary notes.
   They can enrich chapter summaries but contain no MCQs.
3. **Database answers:** the sheet is a summary, not an answer key. Answers were checked against the lecture mapping rules and SQL semantics, but a marked key would still be ideal.
4. Optional: code-split the bundle (single chunk ~600 KB / ~175 KB gzip). Offline is unaffected because the PWA precaches it.
5. **When new material arrives:** drop it in the subject folder, run `tools/extract.py` (and `tools/ocr.py` if scanned), dedupe against `src/data/*.ts`, then add the new questions plus the chapter's `summaryAr` and `examples` in `src/data/enrichment/`.

---

## 4. File map

```
exam-platform/
├── index.html                  # manifest meta, fonts, theme color
├── vite.config.ts              # base './', VitePWA config
├── public/
│   ├── icon.svg                # app icon source
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── icon-maskable-512.png
│   └── apple-touch-icon.png
├── .github/workflows/
│   └── deploy.yml              # GitHub Pages build + deploy
├── tools/
│   ├── extract.py              # content extraction pipeline
│   ├── ocr.py                  # RapidOCR for scanned PDFs/images
│   ├── ocr-scans.sh            # batch OCR of the scanned exams
│   ├── smoke.mjs               # core app smoke test
│   ├── qa2.mjs                 # UI interactions test
│   ├── pwa-test.mjs            # service worker + offline test
│   ├── ds-test.mjs             # Data Structures test
│   ├── all-subjects-test.mjs   # all 7 subjects end-to-end test
│   ├── bilingual-test.mjs      # AR/EN explanations + examples test
│   └── verify-live.mjs         # deployed-site check
├── content/
│   ├── inventory.json
│   ├── REPORT.md
│   ├── raw/                    # extracted text, by subject
│   └── ocr/                    # OCR output (git-ignored)
└── src/
    ├── main.tsx
    ├── index.css               # design tokens, prose, flashcards, animations
    ├── types.ts
    ├── i18n.tsx
    ├── App.tsx                 # providers + HashRouter routes
    ├── lib/
    │   ├── theme.tsx
    │   └── progress.tsx
    ├── data/
    │   ├── database.ts
    │   ├── data-structure.ts
    │   ├── data-structure-lectures.ts   # 8 lecture-aligned DS chapters
    │   ├── extra-questions.ts           # deduplicated bank additions
    │   ├── linear-algebra.ts
    │   ├── logical-programming.ts
    │   ├── microprocessor.ts
    │   ├── qa-ac.ts
    │   ├── web.ts
    │   └── subjects.ts         # registry + helpers
    ├── data/enrichment/        # Arabic summaries + worked examples
    │   ├── index.ts            # keyed by subjectId/chapterId
    │   ├── database.ts
    │   ├── data-structure.ts
    │   ├── data-structure-lectures.ts   # summaries/examples for the 8 DS lectures
    │   ├── linear-algebra.ts
    │   ├── logical-programming.ts
    │   ├── microprocessor.ts
    │   ├── qa-ac.ts
    │   └── web.ts
    ├── components/
    │   ├── ui.tsx
    │   ├── Layout.tsx
    │   ├── SubjectCard.tsx
    │   ├── ExamCountdown.tsx
    │   └── tools.tsx
    └── pages/
        ├── Home.tsx
        ├── SubjectsPage.tsx
        ├── SubjectPage.tsx
        ├── ChapterPage.tsx
        ├── QuizPage.tsx
        ├── FlashcardsPage.tsx
        ├── ToolsPage.tsx
        ├── SearchPage.tsx
        └── ProgressPage.tsx
```

---

## 5. How to run

```bash
cd "/mnt/e53a0a0f-0a79-45e9-98ae-714e69243bd0/Study Notes/College/Level 2/First semester/exam-platform"
npm run dev        # development
npm run build      # production build (tsc + vite + PWA)
npm run preview    # preview the production build on :4173
```

Tests (preview server must be running on :4173):

```bash
node tools/smoke.mjs
node tools/qa2.mjs
node tools/pwa-test.mjs
node tools/ds-test.mjs
node tools/all-subjects-test.mjs
node tools/bilingual-test.mjs
node tools/verify-live.mjs
```

Content extraction (if sources change):

```bash
python3 tools/extract.py \
  "/mnt/e53a0a0f-0a79-45e9-98ae-714e69243bd0/Study Notes/College/Level 2/First semester" \
  "/mnt/e53a0a0f-0a79-45e9-98ae-714e69243bd0/Study Notes/College/Level 2/First semester/exam-platform/content"
```

For DOCX/PPTX, use the project venv:

```bash
./.venv/bin/python tools/extract.py "<source>" "<project>/content"
```

OCR a scanned PDF or image (RapidOCR is installed in `.venv`):

```bash
./.venv/bin/python tools/ocr.py "<input.pdf|image>" "content/ocr/<name>.txt" --dpi 180
```

Deploy: push to `main`. GitHub Actions builds and publishes `dist/` to Pages.

```bash
git add -A && git commit -m "update" && git push
gh run watch
```

---

## 6. Content model cheat-sheet

`src/types.ts`:

- `Subject` → `chapters[]`, `resources?`
- `Chapter` → `summary` (markdown), `keyTerms[]`, `formulas[]`, `hintsAr[]`, `questions[]`, `flashcards[]`
- `Question` → `type: 'mcq' | 'tf'`, `prompt`, `options[]`, `answer` (index), `explanation`, `difficulty`, `source?`, `hintAr?`
- `Flashcard` → `front`, `back`

IDs must be unique across the whole app (search and progress key on them). Use a subject/chapter prefix, e.g. `ds-overview-q1`, `ds-stacks-q12`, `qa-c1-f1`.

**Important:** avoid backticks inside the `summary` template literal; use bold text or quotes instead. Use `\\` for a literal backslash in ASCII drawings.

---

## 7. Known issues / notes

- **Remaining scans are summaries, not question banks** (Database sheet, Microprocessor sheet, QA sheet). OCR output is in `content/ocr/` (git-ignored). Full list in `content/REPORT.md`.
- The **DB Answers** PDF does not expose marked answers in extracted text. Database answers were derived from the course content, checked against the lecture mapping rules (including the 1:1 mandatory/optional rule) and explained.
- Exam dates are **not available yet**; the countdown was removed from Home until the timetable is supplied.
- Bundle is ~600 KB minified (~175 KB gzip) in one chunk. The PWA precaches it, so offline is fine; code-splitting is optional.
- Source questions sometimes contain typos; explanations note the correct form.
- `tools/all-subjects-test.mjs` assumes the Arabic UI labels for the practice button (`وضع التدريب`) and the check button (`تحقق من الإجابة`).

---

## 8. Resume instructions (new session / new model)

1. Read this file.
2. Read `src/types.ts`, `src/data/subjects.ts`, and any subject file (style reference).
3. Continue with **Next steps** above.
4. Keep the rules: English content, bilingual UI, Arabic hints, no videos, PWA.
5. Do not re-run extraction unless sources changed; use `content/raw/` directly.
6. If an internet drop or model switch happens: the files on disk are the source of truth. Nothing is lost.
7. OCR is already done for the question-bearing Data Structures scans; do not re-run it unless new scans arrive.
