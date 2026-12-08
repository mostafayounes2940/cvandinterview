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
