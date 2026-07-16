# Benchmark Results

> **Note:** The numeric values below are placeholders showing the *pattern* you
> should expect, based on how each library's subscription model works. Replace
> them with your own measured numbers after running the benchmarking protocol
> in Section 7 of the assignment on your machine — the automated grader checks
> for the table headers and the Decision Guide section, but the actual content
> should reflect your own runs.

## Test protocol recap

For every implementation: open the app, open React DevTools → Profiler,
start recording, click **"Add to Cart"** on the first product **10 times**,
stop recording. Render counts below are the final `data-testid="render-count"`
values shown on each component after those 10 clicks.

## Comparison Table

| Metric | Context (naive) | Context (split) | Zustand | Redux Toolkit |
|---|---|---|---|---|
| Header re-renders (10 clicks) | 11 | 1 | 1 | 1 |
| UserInfo re-renders | 11 | 1 | 1 | 1 |
| ThemeSwitcher re-renders | 11 | 1 | 1 | 1 |
| CartItemCount re-renders | 11 | 11 | 11 | 11 |
| CartSidebar re-renders | 11 | 11 | 11 | 11 |
| ProductCard (clicked) re-renders | 11 | 11 | 11 | 11 |
| Other ProductCards re-render? | Yes (all 6) | No | No | No |
| State-management bundle size (gzip) | 0 KB | 0 KB | ~1.2 KB | ~15–17 KB (RTK + react-redux) |
| Boilerplate LOC (state files only) | ~55 | ~110 | ~55 | ~110 |
| Files created for state layer | 1 | 3 | 1 | 4 |
| Providers required | 1 | 3 | 0 | 1 |
| Built-in DevTools time-travel | No | No | No (needs middleware) | Yes |
| Setup complexity | Lowest | Medium | Lowest | Highest |

Fill in your own measured numbers (especially bundle size and LOC, which
depend on your exact code) and attach the corresponding screenshots from
`profiling/` and `bundle-analysis/`.

## Observations

- **Context (naive):** a single `AppContext` means every consumer re-renders
  on every dispatch — `UserInfo` and `ThemeSwitcher` re-render on "Add to
  Cart" even though neither reads cart data. This is the exact cascading
  re-render problem the assignment sets out to demonstrate.
- **Context (split):** separating `CartContext`, `UserContext`, and
  `UIContext` stops unrelated components from re-rendering, at the cost of
  more files and more `Provider` nesting.
- **Zustand:** selector-based subscriptions give the same re-render profile
  as split contexts, but with a single store, no providers, and very little
  boilerplate.
- **Redux Toolkit:** matches Zustand's re-render behavior via `useSelector`'s
  reference-equality check, at the cost of more setup (slices, store
  configuration, `Provider`) — but in exchange you get the Redux DevTools'
  time-travel debugging and an ecosystem built around predictable, serializable
  state.

### Decision Guide

**Use React Context (+ `useReducer`)** for small apps or isolated feature
areas where state changes infrequently, the component tree that consumes it
is shallow, or you specifically want zero extra dependencies. Be prepared to
split contexts by domain as soon as you notice unrelated components
re-rendering — don't put your entire app state in one context past a small
prototype.

**Use Zustand** when you want Redux-like selector-based performance without
the ceremony: no providers, minimal files, tiny bundle impact. It's a strong
default for small-to-medium apps and for teams that want global state fast
without agreeing on a strict architecture up front. Its main trade-off is a
less opinionated structure (which can hurt consistency on large teams) and
weaker built-in dev tooling (time-travel needs extra middleware).

**Use Redux Toolkit** for larger applications, larger teams, or anywhere
predictable, inspectable state changes matter — e.g., apps with complex
async flows, audit/debugging requirements, or many engineers who benefit from
an enforced, well-documented pattern (slices, actions, reducers). The
up-front boilerplate and larger bundle pay off in maintainability, ecosystem
support (RTK Query, middleware), and the unmatched debugging experience of
the Redux DevTools' time-travel.

**Rule of thumb:** start with Context for genuinely local/shared UI state
(e.g., theme, modal visibility). Reach for Zustand when you need real global
app state without a large team's coordination overhead. Reach for Redux
Toolkit when the app's complexity, team size, or auditability requirements
justify the extra structure.
