# Validation

`npm run validate` checks unique lesson/source/chapter IDs, original lesson retention, bilingual answered follow-ups, chapter ownership and reference integrity. `npm test` checks negative validation cases, progress compatibility and offline build completeness. `npm run build` validates before generating artifacts. `node --check web/app.js` checks runtime syntax.

Build checks cannot prove translation equivalence, source freshness, engineering correctness or visual fidelity. The extraction preserves the original runtime/styles and content; manually review changed sections on desktop and mobile for any future UI/content change. Never report a new browser QA session unless one actually ran.

Initial import preserves the last saved site rather than re-researching every source. Numeric/code claims still require project jurisdiction, edition, manufacturer and input conditions when used professionally.
