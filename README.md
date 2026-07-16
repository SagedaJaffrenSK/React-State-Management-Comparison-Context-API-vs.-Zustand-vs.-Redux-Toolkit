# React State Management Comparison

Shopping Cart implemented three ways — **React Context API**, **Zustand**,
and **Redux Toolkit** — to benchmark performance, bundle size, and developer
experience, per the GPP assignment brief.

## Repository structure

```
.
├── context-version/
│   ├── naive/          # single AppContext holding cart+user+ui (the problem)
│   └── optimized/       # split into CartContext / UserContext / UIContext (the fix)
├── zustand-version/      # single store, selector-based subscriptions
├── redux-version/        # configureStore + createSlice, used for the Docker deliverable
├── profiling/            # React DevTools Profiler screenshots (see profiling/README.md)
├── bundle-analysis/      # bundle-size visualizer screenshots (see bundle-analysis/README.md)
├── RESULTS.md             # comparison table + Decision Guide
├── Dockerfile             # multi-stage build for redux-version, served by Nginx
├── docker-compose.yml
└── .env.example
```

Each app (`context-version/naive`, `context-version/optimized`,
`zustand-version`, `redux-version`) is a fully independent, runnable Vite +
React project with its own `package.json`.

## Running each version locally

```bash
cd context-version/naive        # or context-version/optimized, zustand-version, redux-version
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

## What each version demonstrates

### 1. Context (naive) — `context-version/naive`
One `AppContext` + `useReducer` holds `cart`, `user`, and `ui` together.
Every component that calls `useAppContext()` re-renders on **every**
dispatch — click "Add to Cart" and watch `UserInfo` and `ThemeSwitcher`
(which display none of the changed data) re-render anyway. This is the
"cascading re-render" problem the assignment is built to surface.

### 2. Context (optimized) — `context-version/optimized`
The same app, refactored into three granular contexts/providers:
`CartContext`, `UserContext`, `UIContext`. Components now subscribe only to
the slice they need — `UserInfo` no longer re-renders when the cart changes.

### 3. Zustand — `zustand-version`
A single store created with `create()` from `zustand`. No providers. Every
component reads state through a selector
(`useAppStore(state => state.cart.isOpen)`), so it only re-renders when that
specific selected value changes — matching the optimized Context version's
re-render profile with far less boilerplate.

### 4. Redux Toolkit — `redux-version`
`configureStore` + three `createSlice` files (`cartSlice`, `userSlice`,
`uiSlice`). Components use `useSelector` / `useDispatch` from `react-redux`.
Immer (bundled inside RTK) lets reducers use direct-mutation-looking syntax
while state stays immutable under the hood. This is the version wired up for
the Docker deliverable and supports Redux DevTools time-travel debugging.

## Shared component architecture

All four apps implement the same component tree so the comparison is
apples-to-apples:

```
App
├─ Header
│   ├─ UserInfo
│   ├─ CartItemCount
│   └─ ThemeSwitcher
├─ ProductListPage
│   └─ ProductCard (x6)
└─ CartSidebar
    ├─ CartItem (xN)
    └─ CartSummary
```

Every one of `Header`, `ProductListPage` / `ProductCard`, `CartSidebar`,
and `CartItem` renders a `data-testid="render-count"` element (via the shared
`useRenderCount` hook) showing how many times it has rendered — this is what
you read off during the benchmarking protocol.

## Benchmarking protocol

See [RESULTS.md](./RESULTS.md) for the full comparison table and Decision
Guide, and `profiling/README.md` / `bundle-analysis/README.md` for
instructions on capturing the required screenshots (React DevTools Profiler
flame graphs, and bundle-size treemaps). These need to be captured from your
own browser/build — they can't be generated automatically — so run through
Section 7 of the assignment for each version and drop the screenshots in
place before submitting.

## Docker

Builds and serves the **Redux Toolkit** version behind Nginx:

```bash
docker-compose up --build -d
curl -i http://localhost:8080/    # should return 200 + index.html
```

The service has a healthcheck (`wget` against `/`) and the compose file
targets the multi-stage `Dockerfile` (Node build stage → Nginx serve stage).

## Environment variables

See [`.env.example`](./.env.example). None are strictly required to run the
apps as shipped (they use static local product data), but the file documents
the variables you'd wire up if you extended the project to fetch products
from a real API.

## Key findings (summary)

| | Context (naive) | Context (split) | Zustand | Redux Toolkit |
|---|---|---|---|---|
| Unrelated components re-render? | Yes | No | No | No |
| Providers needed | 1 | 3 | 0 | 1 |
| Bundle cost | 0 KB | 0 KB | ~1 KB | ~15 KB |
| Time-travel debugging | No | No | No (extra middleware) | Yes, built-in |
| Best for | Prototypes, tiny apps | Small apps needing perf fixes | Small/medium apps, fast setup | Large apps, large teams, auditability |

Full reasoning and trade-offs are in the [Decision Guide](./RESULTS.md#decision-guide)
section of `RESULTS.md`.
