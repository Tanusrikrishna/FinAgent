# FinAgent — full frontend

The complete frontend for the workflow in your architecture doc: auth,
first-time setup wizard, dashboard, daily tracking, AI coach, goals &
scenario planner, and monthly reports. Matches your existing folder
structure:

```
src/
  components/
    inputfield.jsx / passwordfield.jsx / primarybutton.jsx   (auth inputs)
    card.jsx / statcard.jsx / progressbar.jsx                 ← new, shared UI
  layouts/
    authlayout.jsx        ← split-screen shell for login/register/forgot
    dashboardlayout.jsx    ← new, sidebar shell for the authenticated app
  pages/
    login/  register/  forgotpassword/
    onboarding/onboarding.jsx        ← new, 8-step setup wizard
    dashboard/dashboard.jsx          ← new
    tracking/tracking.jsx            ← new, daily income/expense tracking
    coach/coach.jsx                  ← new, AI coach chat
    goals/goals.jsx                  ← new, goals + scenario simulator
    reports/reports.jsx              ← new, monthly AI reports
  routes/     approutes.jsx   ← wires everything, dashboard pages nest under DashboardLayout
  services/   authservice.js (mock auth) · financeservice.js (mock data — new)
  utils/      validators.js · formatters.js (currency/date — new)
  App.jsx  App.css  index.css  main.jsx
```

## Flow

`Login`/`Register` → `Register` goes to **Onboarding** (8 steps matching your
schema: profile, income, expenses, savings, loans, investments, goals, risk
profile) → **Dashboard**. The sidebar (`DashboardLayout`) then links to
Daily tracking, AI coach, Goals & scenarios, and Monthly reports — each a
real, working page against mock data in `financeservice.js`.

## Install into your project

```bash
npm install react-router-dom lucide-react
```

Then copy the `src/` contents into your existing `finagent/src/`, overwriting
`App.jsx`, `App.css`, `index.css`, `main.jsx`, and merging the new
`components/`, `layouts/`, `pages/`, `routes/`, `services/`, `utils/` files.

`main.jsx` and `index.css` load Google Fonts (Space Grotesk / Inter / IBM
Plex Mono) via `@import`. If you'd rather self-host fonts, swap that line for
local `@font-face` rules.

## Design direction

**Theme — "The Ledger":** deep pine/ink background (`#0a1512`), warm gold
accent (`#c9a24b`) standing in for currency/value, muted sage for
success states. Space Grotesk for the wordmark and headings, Inter for body
copy, IBM Plex Mono for labels and data — a small nod to how numbers read in
a real ledger or terminal.

**Signature element:** the animated growth-line chart in the left brand
panel (`layouts/authlayout.jsx`) — it draws itself on load, fills, and ends
in a pulsing dot, echoing the product's core promise (AI tracking your
financial growth) rather than a generic hero graphic.

## What's new in this update

- **`pages/profile/profile.jsx`** — view-only profile page: avatar, name/email
  (from `authservice.getCurrentUser`), risk profile, financial snapshot, and
  the personal details captured during onboarding. Linked from the sidebar.
- **Goals can be deleted** — each goal row in `pages/goals/goals.jsx` has a
  trash icon calling `financeservice.deleteGoal(id)`.
- **Category dropdown for transactions** — `pages/tracking/tracking.jsx` now
  uses `components/selectfield.jsx` instead of a free-text field. Picking
  "+ Add other..." reveals a small input; whatever you type is saved via
  `financeservice.addCategory()` and appears in the dropdown from then on.
- **Persistence** — `financeservice.js` now reads/writes transactions,
  goals, categories, and the onboarding payload to **localStorage**, so data
  survives a page refresh instead of resetting every time. This is a stand-in
  "database" for the frontend-only stage — once your FastAPI backend is
  ready, replace each function body with the matching `axios` call and
  remove the `readStore`/`writeStore` lines; the page code doesn't need to
  change since everything already goes through these service functions.

## Wire up real data

Two mock service files stand in for your FastAPI backend — every page
already handles loading and error states, so swapping the function bodies
for real HTTP calls is all that's needed:

- **`services/authservice.js`** — `login`, `register`, `requestPasswordReset`.
  Point these at your User Service (`/auth/login`, `/auth/register`,
  `/auth/forgot-password`).
- **`services/financeservice.js`** — `getSummary`, `getTransactions`,
  `addTransaction`, `getCategoryTotals`, `getMonthlyTrend`, `getGoals`,
  `addGoal`, `getReports`, `getChatHistory`, `askCoach`,
  `completeOnboarding`. Point these at your Transaction / Goal / Investment
  / Analytics / AI Assistant services.

## Routes

- `/login` (default) · `/register` · `/forgot-password`
- `/onboarding` — 8-step setup wizard
- `/dashboard` · `/tracking` · `/coach` · `/goals` · `/reports` — nested under
  `DashboardLayout` (the sidebar shell), so any route you add inside that
  `<Route>` block in `approutes.jsx` automatically gets the sidebar for free.

Uses `HashRouter` to match your current `localhost:5173/#` URL pattern —
swap for `BrowserRouter` if you move to server-side routing later.

## Not included (by design)

There's no auth guard on `/dashboard` etc. — anyone can navigate straight
there without logging in, since there's no real backend yet to check
against. Once `authservice.js` is wired to your API, add a simple
`RequireAuth` wrapper around the `DashboardLayout` route that checks for a
stored token and redirects to `/login` if missing.
