# Bundle Analysis Screenshots

This folder must contain two PNG screenshots from a bundle-size visualizer,
per Section 7.3 of the assignment:

- `zustand-bundle.png`
- `redux-toolkit-bundle.png`

(Context API needs no screenshot since it adds 0 KB of third-party library code.)

## How to capture them

1. Install the visualizer once per app: `npm install -D vite-bundle-visualizer`.
2. Add it to `vite.config.js` plugins, or run it directly:
   `npx vite-bundle-visualizer`
3. Run `npm run build` — a `stats.html` treemap will open/be generated.
4. Screenshot the treemap, noting the gzipped size of `zustand`,
   `@reduxjs/toolkit`, and `react-redux`.
5. Save the screenshot here with the filename above.

These files are placeholders — replace them with real captures from your own
build before submitting.
