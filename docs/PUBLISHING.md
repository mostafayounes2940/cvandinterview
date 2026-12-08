# Build and publishing

## GitHub development source

Run `npm run validate`, `npm test`, `npm run build`. `dist/` is a static build; `downloads/Mostafa_Interview_Studio.html` is a portable single-file build with embedded fonts and notices. Both are generated and ignored. Serve `dist` with `npm start`. No dependencies or external asset CDN are required.

Commit canonical content, UI, study queue and documentation. Push and verify the remote commit. A push is a backup/source update, not a live publication.

## Existing managed Site

Project: `appgprj_6b0ccf15c71c8191ae8028fd70102816`.
URL: https://mostafa-interview-studio.moyo4691.chatgpt.site
Imported source commit: `9b858e220199c20832cdd3fdeeb8c8e0ff1f6c8f`.
Latest known version at import: 3. Re-read live metadata before a future release.

Use the Sites tooling/skill available in that session. Fetch the existing project's current source checkout and manifest, preserve its hosting identity/access settings, stage the compiled static files there, validate with the supported preview and publish through the native Sites flow. Do not initialize/rebind Sites from this GitHub checkout or overwrite the managed source remote. Record the GitHub content commit and the verified published version in status/changelog and the study batch record.

No automatic bridge between these two repositories, GitHub Actions, Pages or cloud progress backend has been installed. The GitHub import itself deliberately leaves the current live app unchanged.

## GitHub Pages target (authorized 2026-12-08)

The repository is now public by the owner's choice. Run `npm run build:pages`, commit the root `index.html`, `.nojekyll`, loader and matching UI/content. Select Settings → Pages → Deploy from a branch → main → /(root). Pages then publishes committed changes from that source after a successful deployment. The expected project address is `https://mostafayounes2940.github.io/cvandinterview/`; verify it before declaring a release live.

The root loader fetches `content/interview-data.json`, then starts `web/app.js`. Relative asset paths support the repository prefix. Build-derived query versions refresh content and UI together. No custom workflow or separate artifact branch is required. The managed Site above remains unchanged and independent.

For testing, `npm run preview:pages` serves the repository root locally. Do not put private files in the public repository or publishing source. The root noindex meta is a search-engine request, not privacy. GitHub Pages is public and does not synchronize browser progress; use manual export/import across origins/devices. Enabling Pages is a separate settings action; do not claim that preparing files has enabled or deployed it.

Verified deployment: 2026-12-08, https://mostafayounes2940.github.io/cvandinterview/, content commit `a93adb85d5a96e8d48540d81ff4db1e0e9735624`. Page and content loaded successfully in a browser. Pages was already enabled by verification time.
