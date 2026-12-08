# Agent continuation instructions

## Start every session

Read `README.md`, `docs/PROJECT_STATUS.md`, `docs/CONTENT_GUIDE.md`, `docs/OWNER_CONTEXT.md` and `study/QUESTIONS.md`. Inspect actual files and git status before edits. This repository is the canonical development source; do not reconstruct the app from memory or rerun completed research without a reason.

## Owner intent

Mostafa wants a deep, coherent interview-learning journey for UAE senior mechanical estimation/procurement roles. Write full answers in Egyptian Arabic and technical English, with concrete worked examples and answered follow-up conversations. Preserve the desktop English-left / Arabic-right layout, responsive mobile reading, Comfortaa/Zain typography, accessible controls, theme and reduced-motion preferences. Mobile explanations open by default. Do not add ESTITONIC branding or a logo.

## Non-negotiable compatibility

- Edit canonical content in `content/interview-data.json`; never hand-edit generated `dist/data.js`.
- Keep every existing lesson ID, chapter relationship and localStorage key `mostafa.interview.studio.v1`. Add IDs; never renumber or silently remove lessons.
- Keep progress version 1 and timestamp merge semantics. GitHub is not progress synchronization. Never commit actual user progress, private notes, credentials, raw CVs or Site access tokens.
- Existing site behavior and complete content must remain intact during structural changes.
- The owner explicitly authorized public GitHub repository access and GitHub Pages hosting on 2026-12-08, including the existing professional preparation details. Do not publish new sensitive data or real progress exports. No custom Actions workflow is needed.
- Do not invent CV achievements, project incidents, authority, salary expectations or reasons for leaving work.

## Study and research workflow

Save each substantive study topic to `study/QUESTIONS.md` with full answers and references. Consolidate overlapping topics into existing lessons. Batch site content publication around ten substantive topics, or when Mostafa explicitly requests it. Save pending work even before a batch is ready. A follow-up question always needs its own answer, in both languages. See the content guide for sourcing and numeric/code conditions.

## Completion and recovery

Run `npm run validate`, `npm test`, `npm run build` and `npm run build:pages` after changes. Commit generated root `index.html` with its matching source changes for Pages. Review Arabic/English meaning and the affected interface manually when behavior changes. Update status, changelog and study publication records truthfully. Commit meaningful milestones and push without force; verify remote HEAD. If blocked, record exact completed/pending work instead of claiming success. Re-read remote state before overwriting anything. Never execute historical archive scripts with hard-coded paths.

Publishing is separate from GitHub backup: follow `docs/PUBLISHING.md`. Preserve the existing managed Site identity and manifest; do not rebind its remote to this checkout. Never claim deployment until the actual published version is verified.
