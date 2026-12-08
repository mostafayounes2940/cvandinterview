# Mostafa · Interview Studio

Bilingual interview preparation for a senior mechanical estimation and procurement engineer in the UAE. Egyptian Arabic and English, direct complete answers, answered follow-up chains, source references and a six-day study plan.

## Run locally

Requires Node.js 20+; no dependencies or installation needed.

```sh
npm run validate
npm test
npm run build
npm start
```

Open http://localhost:4173. Use the same address and browser to retain local progress. The build also produces `downloads/Mostafa_Interview_Studio.html`, a self-contained offline copy.

## Where to work

| Path | Purpose |
| --- | --- |
| `AGENTS.md` | Start here before any AI-assisted work |
| `content/interview-data.json` | Canonical questions, translations, follow-ups and sources |
| `web/` | Complete original interface, runtime, styles and licensed fonts |
| `study/QUESTIONS.md` | Study inbox and batch publication history |
| `docs/PROJECT_STATUS.md` | Current state and next steps |
| `docs/CONTENT_GUIDE.md` | Content and research quality rules |
| `docs/PROGRESS_AND_BACKUP.md` | Device-local progress and manual transfer |
| `docs/PUBLISHING.md` | Build and existing live-site release process |
| `archive/` | Immutable recovered research checkpoint |

Imported baseline: 245 main questions, 1,044 answered follow-ups per language, 37 chapters and 174 distinct source URLs. These counts describe the import, not a cap on future content.

## Saving work

GitHub preserves committed code, content and documentation. Commit and push meaningful milestones; verify the remote commit before saying work is backed up. Browser progress is stored separately in localStorage, **not synced by GitHub**. Use the site's “حفظ ونقل التقدم” export/import feature for backups or device transfers.

Existing live site: https://mostafa-interview-studio.moyo4691.chatgpt.site (owner access). The owner authorized public access to the existing professional preparation content on 2026-12-08. A push does not automatically redeploy that site. No hosted AI agent, cloud database, custom GitHub Actions workflow or automatic progress synchronization is configured.

The separate application-tracking Excel workflow is outside this site's current scope. Raw CVs, personal progress exports, recruiter messages and employment documents are not part of this repository.

## GitHub Pages

Run `npm run build:pages` after editing UI/content and commit the generated root `index.html` along with the sources. Set Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save. The root entry loads canonical JSON and the unchanged application runtime using relative paths, so the project URL works without a custom domain. `.nojekyll` preserves the static files. Publication still requires Pages to be enabled and its deployment to succeed.

GitHub Pages is public, even when the owner does not share its URL. The noindex directive requests search engines not to index it; it is not access control. Export/import progress when switching from the old site or between devices.

Live GitHub Pages site (verified 2026-12-08): https://mostafayounes2940.github.io/cvandinterview/
