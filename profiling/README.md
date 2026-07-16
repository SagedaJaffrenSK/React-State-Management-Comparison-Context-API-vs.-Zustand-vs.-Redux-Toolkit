# Profiling Screenshots

This folder must contain three PNG screenshots captured from the React DevTools
**Profiler** tab, one per required implementation, per Section 7.1 of the
assignment:

- `context-optimized-profile.png` — flame graph from `context-version/optimized`
- `zustand-profile.png` — flame graph from `zustand-version`
- `redux-toolkit-profile.png` — flame graph from `redux-version`

## How to capture them

1. `npm install && npm run dev` inside the relevant app folder.
2. Open the app in Chrome/Edge with the React DevTools extension installed.
3. Open DevTools → **Profiler** tab → check **"Record why each component rendered"**.
4. Click the record (●) button.
5. Click **"Add to Cart"** on the first product **10 times in a row**.
6. Click stop (■).
7. Screenshot the resulting flame graph and save it here with the filename above.

These files are placeholders — replace them with your own captures before
submitting, since they depend on your actual browser session and cannot be
generated automatically.
