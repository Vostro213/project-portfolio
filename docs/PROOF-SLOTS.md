# Proof slots

Every project card now has four reserved verification slots. The layout does not change when you fill them.

Edit `src/components/Projects.jsx` and update the fields inside each case:

| Field | What to put there | Result |
| --- | --- | --- |
| `gallery` | Screenshot paths in `public/`, e.g. `{ img: 'solo-life-home.png', caption: 'Habit dashboard' }` | Real thumbnails replace the three dashed slots and the lightbox opens them |
| `proofVideo` | A short MP4/WebM path in `public/`, e.g. `'solo-life-demo.mp4'` | An inline video appears under the project visual; keep it under ~20 seconds |
| `link` | Public repository or written case-study URL | The disabled `View source / case` button becomes a real link |
| `liveUrl` | Live demo URL | A second `Live demo` button appears next to the source button |
| `usageProof` | A short factual string, e.g. `'12 shops · 0 stock mismatches'` | The `Real-world impact` slot stops saying `Slot reserved` |

The university platform already fills `gallery`, so its media slot reads as ready. The other slots stay visibly reserved until you have something verifiable to add.

After adding files to `public/`, run `npm run build` (the build also prerenders the new content into `dist/index.html`), then push to `master` so GitHub Pages publishes the update.
