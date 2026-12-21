# NIRANJAN FIT (offline-first PWA)

Personal gym tracker with a fixed Mon–Sun split. No build step, no server, no external services. Plain HTML, CSS and JavaScript.

## Files

| File | Purpose |
|---|---|
| `index.html` | App shell, offline/install/update bars |
| `css/app.css`, `js/app.js` | The tracker (UI and logic, IndexedDB storage) |
| `js/pwa.js` | Offline indicator, install prompt, update prompt, service worker registration |
| `service-worker.js` | Caches every app file so the app opens offline |
| `manifest.webmanifest` | Name NIRANJAN FIT, short name Niranjan Fit, standalone, theme #6D28D9 |
| `icons/` | 192, 512, maskable 512, Apple touch 180, favicon 32 |

## Deploy for free (pick one)

Service workers need HTTPS (or `localhost`). All three options below provide it. Upload the **contents** of this folder so that `index.html` sits at the root.

**GitHub Pages**
1. Create a GitHub repo and upload all files (keep the `css`, `js`, `icons` folders).
2. Repo → Settings → Pages → Source: "Deploy from a branch" → `main` / root → Save.
3. Open `https://<your-username>.github.io/<repo>/` after a minute or two. Subfolder hosting works; all paths are relative.

**Netlify**: go to app.netlify.com/drop, drag the folder in, and you get an HTTPS URL.

**Cloudflare Pages**: Workers & Pages → Create → Pages → Upload assets → drop the folder.

To try it locally first: `python3 -m http.server 8080` in this folder, then open `http://localhost:8080`.

## Install on Android

1. Open your hosted URL in **Chrome** while online and let the page finish loading once.
2. Tap the **Install** button in the purple bar, or Chrome menu (⋮) → **Install app** / **Add to Home screen**.
3. Launch it from the home screen. It opens full screen.

## Check offline mode (airplane mode)

1. Open the installed app once while online.
2. Turn on airplane mode and force-close the app.
3. Open it again. It should load, you should see "Offline" in the top bar, and you can log sets, cardio and notes.
4. Turn airplane mode off. The bar disappears.

## Updating the app safely

1. Edit the files, then in `service-worker.js` change `VERSION` (for example `v1` → `v2`) and redeploy.
2. Next time the app is opened online, an **Update now** bar appears. Tapping it switches to the new version.
3. Updates replace only the cached app files (Cache Storage). Workout data lives in IndexedDB, which the service worker never reads or deletes.

If you forget to change `VERSION`, installed phones keep the old cached files.

## Your data

- Stored on the phone in IndexedDB (database `niranjan-fit`), saved after every change. The app asks the browser to mark storage as persistent, but the browser may decline.
- Data belongs to the **web address** it was saved under. If you move to a different domain or repo name, it starts empty, so back up first and restore on the new address.
- Uninstalling the app or clearing site data erases it. Use **More → Download backup file** regularly, and **Restore from a backup file** (or paste JSON) to bring it back.
- If the app finds old data from the earlier localStorage version on the same address, it migrates it once automatically.

## Testing status

Automated checks run in a simulated browser (jsdom with an in-memory IndexedDB, and a mocked Cache API), 27 passing: plan identical to the original, sets/weights/reps/cardio/completion saved to IndexedDB and still there after reload, edit and restore of an exercise, backup then restore and rejection of bad files, offline bar, install bar, service worker precache, old-cache cleanup that leaves other caches alone, offline serving from cache, and update activation.

**Not tested** (no real phone or Chrome was available): installing on Android, real airplane-mode launch, the actual Chrome install prompt, real service worker behavior, the file download/picker on Android, vibration, and rendering of the icons on a launcher. Please run the offline check above on your phone after deploying.
