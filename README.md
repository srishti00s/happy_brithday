# NIVE — The Birthday Experience

Six real routes: `/`, `/birthday`, `/portrait`, `/letter`, `/memories`, `/final`.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build && npm run preview   # production check
```

## Swap the placeholders (no code changes)
| What | Where |
|---|---|
| Nive's real photo (dot portrait + featured frame) | replace `src/assets/photos/nive.jpg` (png / webp also work) |
| Gallery photos | add or remove files in `src/assets/gallery/` |
| Song | put an `.mp3/.wav/.ogg/.m4a` in `src/assets/audio/` and delete `romantic-placeholder.mp3` |

The included photos and song are generated placeholders (a stylised silhouette and an original soft piano loop), not real people or copyrighted music.
Music never autoplays; the visitor taps the speaker icon.

## Hosting note
Uses `BrowserRouter`. On a static host, add a rewrite of all paths to `index.html` (Netlify `_redirects`: `/* /index.html 200`; Vercel does this automatically for Vite).
