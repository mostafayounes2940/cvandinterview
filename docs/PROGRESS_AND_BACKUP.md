# Progress and backup

The app stores progress in browser localStorage under `mostafa.interview.studio.v1`. Closing/reopening the same site in the same browser profile normally retains it. Private browsing, clearing site data, a different browser/device or a changed origin can lose or isolate it. A downloaded HTML copy and the live site do not share storage. File-URL storage behavior varies by browser; serving locally at a stable address is preferable.

Use “حفظ ونقل التقدم” to export a JSON backup; import it on another device to transfer progress. Imports merge per-entry and per-task timestamps. GitHub commits save the application and questions, not the user's active browser state. No automatic cloud synchronization exists.

Schema: export `app: "mostafa-interview-studio"`, `version: 1`; entries keyed by existing question IDs contain score 0–3, note, saved and updatedAt. Tasks use `dayN-i` IDs and contain done/updatedAt. Preferences and resume ID are retained by the runtime. Never change this contract casually.

Actual exports contain personal notes. Store them privately outside this repository. `progress/example.json` is an empty example only. Optional check: `npm run check:progress -- /absolute/path/to/export.json`; it does not print notes. The browser importer remains the authoritative runtime import path.

Future authenticated cross-device synchronization would require a separately designed backend and migration; it is not implemented by this repository setup.

## GitHub Pages migration

The GitHub Pages URL has a different origin from the managed Site and localhost. Export a progress backup on the old site, open the Pages site, then import it. Subsequent use of the same Pages URL/browser profile preserves progress locally. A different device/browser requires another transfer. No progress is uploaded to GitHub or sent to a server by this migration.
