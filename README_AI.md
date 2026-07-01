# Project Overview

This is **"Cyphion"** (npm package name `softlogic`), a marketing / lead-generation website for a software agency. It is a single-page-ish marketing site (hero, portfolio, pricing, testimonials, timeline, FAQs) plus a handful of standalone **client intake/brief forms** (Website, SEO, SMM/Social Media, Logo, Content Writing) that generate a PDF snapshot of the page and upload it to a backend, and a very small **admin portal** (`/admin-forms`) that lists/downloads/deletes submitted brief forms behind a hardcoded email/password gate.

There is no server-side code, no database, and no real authentication in this repo — it is a pure Create React App (CRA) frontend that talks to an external REST API (`https://backend.cyphion.com`) via axios.

# Tech Stack

- **React 18** (function components + hooks only, no class components)
- **Create React App** (`react-scripts 5.0.1`) — CRA conventions govern build/env/routing, not a custom webpack/vite setup
- **React Router v6** (`react-router-dom`) for client-side routing
- **Sass/SCSS** for styling (no Tailwind, no CSS-in-JS, no styled-components)
- **axios** for HTTP requests
- **react-hot-toast** for toast notifications
- **framer-motion** + `react-intersection-observer` for scroll/in-view animations
- **lottie-react** for the JSON-based splash/loading animation
- **html2canvas** + **jspdf** — screenshots the current page and turns it into a PDF (used by the brief-form flow to "print" the filled form and attach it to the submission)
- **react-icons** (multiple icon families: `rx`, `fa6`, `bi`, `ti`, `fi`, `io`, `vsc`) for iconography
- **react-calendly** — embeds a Calendly scheduling widget
- **@tawk.to/tawk-messenger-react** — live chat widget (component exists but is currently commented out in `App.js`)
- **font-awesome** (classic CSS icon font, imported globally for a couple of `<i class="fa ...">` usages)
- No state-management library (no Redux/Zustand/Context store) is actually wired up — see **Potential Risks** re: `src/network/userService.js`.
- No TypeScript — `jsconfig.json` only sets `baseUrl: "."` so absolute imports like `src/scss/...` and `src/network/...` work.

# Folder Structure

```
public/                     CRA static root — index.html, favicons, manifest, and a large tree of
                             marketing images ("flyers", "images1/images2") served as raw static assets
src/
  App.js                    Root component: router, global loader, toaster, header/footer shell
  index.js                  CRA entry point (ReactDOM.createRoot + StrictMode)
  reportWebVitals.js        CRA boilerplate
  Assests/                  (sic — misspelled) Images/icons used by the marketing landing page
  assets/                   A second, lowercase images folder (mesh gradients, misc backgrounds) —
                             overlaps in purpose with Assests/, inconsistent casing/naming
  components/
    base/                   Small, mostly presentational/reusable building blocks:
                             accordion.js, button.js, checkbox.js, inputField.js, textArea.js,
                             modal.js, modalSmall.js, loader.js, slider.js, laptopSlider.js,
                             Table.js, TiltCard.js, Calendely.js, liveChat.js, fixedButton.js,
                             fixedForm.js (the floating "contact us" popup form), calendarComp.js
    layout/                 Page-level / route-level sections composed on top of base components:
                             header.js, footer.js, home.js (composes the landing page sections),
                             hero-section.js, projects.js, stats.js, sales.js, timeline.js,
                             testimonial.js, PricingOne.js, calendar.js, FAQs.js,
                             PrivicyPolicy.js, termsandconditions.js,
                             the 5 brief-intake forms (webiste-from.js, seo-form.js, smmForm.js,
                             logo-form.js, content-form.js), and allBriefForms.js (admin portal)
  data/                     Static JSON content used to drive UI: PricingData.json, faqs.json,
                             projectsData.json, loader.json (Lottie animation data)
  hooks/
    useVisible.js            framer-motion `useInView` + `useAnimation` wrapper used for
                             scroll-triggered reveal animations
  network/
    httpService.js           Thin axios wrapper (`GET/POST/UPD/DEL`) + the hardcoded backend `URL`
    API.js                    All backend endpoints as static methods, grouped by resource
                             (Form, Newsletter, Brief Form, Uploads)
    userService.js            Reads an auth token from a Redux-style `store` that **does not exist**
                             in this repo (dead/broken code — see Potential Risks)
  scss/
    index.scss                Central manifest that `@import`s every other partial, in a specific
                             order (base → components → layout). This is the *only* file directly
                             imported by JS (`App.js` imports `src/scss/index.scss`); some
                             individual layout components additionally import their own partial
                             directly (e.g. `allBriefForms.js` imports `allBriefForms.scss`)
    base/                     variable.scss (design tokens), global.scss (resets + utility
                             classes), and base component styles (loader, slider, inputField, etc.)
    components/               Styles for base/ components (button, accordion, fixedForm, etc.)
    layout/                   Styles for layout/ page sections (header, footer, hero, pricing, etc.)
  utils/
    functions.js               Grab-bag of helpers: `removeError`, `validateEmail`,
                             `CheckForHttpErrors` (global axios error → toast handler),
                             `formattedDate`, and `generateAndSendPDF` (the html2canvas + jsPDF +
                             upload pipeline used by every brief form)
.env                        REACT_APP_ADMIN_EMAIL / REACT_APP_ADMIN_PASSWORD (CRA env vars,
                             baked into the client bundle at build time — see Potential Risks)
jsconfig.json                Enables absolute imports rooted at the project root (`baseUrl: "."`)
```

# Architecture

This is a **flat, CRA-default architecture** — no feature-based modules, no domain layer, no custom build tooling. The organizing principle is:

- `components/base/*` = reusable, mostly stateless-ish UI primitives (button, input, modal, table, accordion…)
- `components/layout/*` = one file per page section or route, which import and compose `base` components
- `App.js` = the only router; it lists every route explicitly and wraps everything in a single global `Header`/`Footer`
- `network/` = the entire "backend integration" layer (3 files total): `httpService.js` (transport), `API.js` (endpoint catalog), `userService.js` (auth token getter, currently broken)
- `scss/` mirrors the `components/` tree 1:1 (base/components/layout), and `index.scss` is the single composition root

There is no shared global state container (no Redux/Context provider tree). Cross-cutting UI state (e.g., which pricing filter is active, whether the floating contact form is open) is passed via **props drilled from `App.js` → `Home`/`Header`/`Footer`**, e.g. `activeName`/`setActiveName`.

# Application Flow

**Startup flow**
1. `index.js` mounts `<App />` into `#root` inside `React.StrictMode`.
2. `App.js` renders `Loader` immediately with `isLoading = true`, and starts a hardcoded `setTimeout(3500ms)` to flip it off — this is a fixed splash-screen delay, not tied to any real asset-loading signal.
3. While loading, the rest of the app tree is rendered with `display: none` (still mounted, just hidden) behind the Lottie loader.
4. Once the timer fires, the real app (Router, Header, Routes, Footer) becomes visible.

**Routing flow**
- `react-router-dom` v6 `BrowserRouter` with a flat list of `<Route>`s in `App.js`: `/`, `/faq`, `/terms-condition`, `/privacy-policy`, `/logo-form`, `/seo-form`, `/content-writing-form`, `/smm-form`, `/website-form`, `/admin-forms`.
- `Header` and `Footer` are rendered **outside** `<Routes>` so they persist across every route.
- In-page navigation on the landing page (Portfolio, Our Process, Price, Contact) is done via `scrollIntoView` on DOM ids (`hero-section`, `portfolio`, `ourProcess`, `price`, `go-to-calender`) rather than router paths — clicking these nav items also calls `setActiveName(...)`, which is passed down to `PricingOne` to pre-filter the pricing table (e.g. clicking "Social Media" in the nav scrolls to `#price` and filters pricing to "Social Media").

**Authentication flow**
- There is **no real authentication**. `/admin-forms` (`allBriefForms.js`) does a client-side string comparison of typed credentials against `process.env.REACT_APP_ADMIN_EMAIL` / `REACT_APP_ADMIN_PASSWORD` (baked into the public JS bundle) and, on match, sets `localStorage.isLogin = { isLogin: true }`. This is a soft UI gate only — it is trivially bypassable and not a security boundary. See **Potential Risks**.
- `src/network/userService.js` implies a real Redux-backed token/auth model was planned (`store.getState().user.data.token`) but the `src/store` module does not exist anywhere in the repo and `UserService` is not imported by anything — dead code from a removed or never-finished feature.

**Data flow (typical page)**
- Static marketing content (pricing tiers, FAQs, project portfolio entries) lives in `src/data/*.json` and is imported directly into components (no fetch) — e.g. `PricingOne.js` imports `PricingData.json` and filters it client-side by category/tab.
- Dynamic data (form submissions, newsletter signups, admin's list of brief forms) goes through `API.js` → `httpService.js` → axios → `https://backend.cyphion.com`.
- Errors from any API call funnel through `CheckForHttpErrors` (`utils/functions.js`), which shows a toast and, for a 401/440 response, a "session expired" toast (401/440 handling exists even though there's no real session/login flow currently wired to it).

**Rendering flow / brief-form → PDF pipeline** (the most distinctive flow in this app)
1. User fills out one of the 5 brief forms (e.g. `webiste-from.js`), driven by local `useState` form objects, with checkbox/text fields for a project brief.
2. On submit, `generateAndSendPDF(additionalData, type)` (`utils/functions.js`) is called:
   - Uses `html2canvas` to screenshot `document.documentElement` (hiding `.header`/`.footer` via `onclone`).
   - Converts the canvas to a multi-page PDF via `jsPDF`.
   - Uploads the resulting PDF blob via `API.uploadFile`.
   - Posts the brief-form metadata (+ uploaded filename, + optional user-provided image) via `API.breifForm`.
3. `allBriefForms.js` (admin) later lists these submissions via `API.getAllBreifForms()`, rendered through the generic `Table` component, with per-row Download/Delete actions.

# Theme System

There is **no dark/light mode toggle and no theme provider/context** in this codebase — styling is static Sass, not a runtime theme system. Key facts:

- **Where colors are defined:** `src/scss/base/variable.scss` — all colors are **Sass variables** (`$primary-main`, `$primary-info`, `$secondary-main`, `$tertiary-main`, `$warning-main`, `$purple`, `$gray-light`, `$secondary-info`, `$white`, `$black`, plus `$primary-gradient`). These are compile-time constants, not CSS custom properties, so they cannot be swapped at runtime without a rebuild.
- Also defined in `variable.scss`: spacing/layout tokens (`$padding`, `$margin`, `$maxWidth`, `$borderRadius1-3`, `$aspectRatio1-4`, `$notchWidth`) and **all responsive breakpoints** as Sass strings for `@media` (`$smlg-device`, `$extra-device`, `$laptop-device`, `$lg-layout`, `$md-layout`, `$sm-layout`, `$large-mobile`, `$small-mobile`).
- **Dark/light mode:** not implemented. There is exactly one CSS custom property referenced anywhere (`var(--shadeDark)` in `global.scss` for link color) and it is **never defined** in any `:root` block in this repo — it will resolve to nothing/inherit, effectively a latent styling bug (see Potential Risks).
- **Which files control styling:** `src/scss/index.scss` is the composition root — it `@import`s, in order, `base/*` (tokens + resets + a few shared base components), `components/*` (base component styles), then `layout/*` (page-section styles). Every new SCSS partial must be added to this import list to take effect, **except** partials that a component imports directly itself (a few layout components, e.g. `allBriefForms.js`, `Table.js`, `modal.js`, import their own `.scss` file directly rather than going through `index.scss`).
- **Which files to touch when changing colors:** change the `$...` variables in `variable.scss`; because it's `@import`ed first, every other partial that uses these variables recompiles with the new values. There is no per-component color override layer — colors are used directly (`background: $primary-main`) rather than through semantic aliases (no `$button-bg`, `$link-color`, etc.), so a "change the primary color" request means grepping all `scss/` files for the variable's current usages to confirm intended scope.
- Global resets, utility classes (`.d-flex`, spacing helpers `.mt-16`/`.p-24`/etc., font-size/weight helpers) live in `global.scss` and are used pervasively in JSX `className` strings instead of inline styles or CSS modules — this is effectively a small hand-rolled utility framework (Bootstrap-flavored naming, but not Bootstrap).
- Fonts: Poppins is pulled from Google Fonts via `@import url(...)` in `global.scss`; body text is set to `"Inter", sans-serif` even though Inter is never loaded (likely another latent bug — falls back to the browser default sans-serif).

# Component Relationships

- `App.js` is the composition root: `Loader` (splash) → `Toaster` (global toast host) → `Router` → `Header` + `Routes` + `Footer`.
- `Home.js` composes the entire landing page in a fixed order: `HeroSection` → `Projects` → `Stats` → `SalesDetail` → `Timeline` → `Testimonial` → `PricingOne` → `Calendar`, plus conditionally renders the floating `FixedForm` popup (opened from `PricingOne`'s "Get Started" buttons via `setOpen`/`setData` passed down as props).
- `Header` and `Footer` both independently implement near-duplicate scroll-spy/nav logic (`scrollToDiv`, `activeClass`, `showNavbar`, sticky-on-scroll `useEffect`) — they are not sharing a hook despite being functionally identical; a good candidate for future extraction into a shared hook, but out of scope unless asked.
- `Accordion` (`components/base/accordion.js`) is a generic expand/collapse panel driven by a parent-controlled `isActive` boolean (not internal state) — used by whichever layout section needs a FAQ/process/timeline-style accordion (e.g. `FAQs.js`, `timeline.js`). It measures `contentRef.current.scrollHeight` to animate to the correct height, and re-measures on window resize.
- The 5 brief-intake form pages (`webiste-from.js`, `seo-form.js`, `smmForm.js`, `logo-form.js`, `content-form.js`) all follow the same shape: local `initialData` object → controlled inputs via `handleInputChange` → `handleSubmit` calls the shared `generateAndSendPDF` util. They share `InputField`, `TextArea`, and `Checkbox` base components but do **not** share a common form/validation abstraction — each re-implements its own `validateForm`.
- `Table` (`components/base/Table.js`) is a small generic table renderer (`columns`/`data`/optional per-column `Cell` renderer) — currently only consumed by `allBriefForms.js`.

# State Management

- **Local component state only** (`useState`/`useEffect`), no global store.
- Cross-component state that needs to span `Header`/`Home`/`Footer`/`PricingOne` (the currently "active" service filter) is lifted to `App.js` (`activeName`/`setActiveName`) and passed down as props — i.e., manual prop-drilling, not context.
- Persistent client-side state: only `localStorage.isLogin` (admin portal gate).
- `src/network/userService.js` references a Redux `store` (`import { store } from "src/store"`) that does not exist in this project — this is dead/broken code, not an indication of an actual Redux setup. Do not assume a store exists when working on auth-related features; if the intent is to add real state management, it needs to be introduced from scratch (no `redux`/`@reduxjs/toolkit`/`zustand`/`recoil` is in `package.json`).

# API Layer

- **Transport:** `src/network/httpService.js` — a thin static-method wrapper around `axios` (`GET`, `POST`, `UPD` (PUT), `DEL`), each returning a `Promise` that resolves `res.data` or rejects `CheckForHttpErrors(err)`.
- **Base URL:** hardcoded `export const URL = 'https://backend.cyphion.com'` (a commented-out `localhost:5000` line is left in place for local dev — swap manually, it is not env-driven).
- **Endpoint catalog:** `src/network/API.js` — static class `API` grouping endpoints by resource:
  - `Form`: `createForm`, `getAllForm`, `deleteForm`, `updateForm` → `/form/*` (used by the floating `FixedForm` quick-contact widget)
  - `Newsletter`: `createNewsletter`, `getAllNewsletter`, `deleteNewsletter`, `updateNewsletter` → `/newsletter/*` (used by `Footer`'s email signup)
  - Brief forms: `getAllBreifForms`, `breifForm`, `deleteBreifForm` → `/brief-form/*` (used by the 5 intake forms + admin portal)
  - `uploadFile` → `/uploads` (used to upload the generated PDF/screenshot)
- No request/response interceptors, no retry logic, no auth header attachment (despite `UserService.GetToken()` existing, nothing in `httpService.js` actually calls it or attaches an `Authorization` header).
- No API mocking/testing layer — `@testing-library/*` is present in `package.json` but there are no test files anywhere in `src/`.

# Database

There is no database or backend code in this repository. All persistence happens on a separate backend service at `https://backend.cyphion.com`, which this project only calls over HTTP via the API layer described above. If you need to change data shapes returned/expected by that backend, that is out of scope for this repo — only the request/response handling on the client can be changed here.

# Important Files

| File | Purpose |
|---|---|
| `src/App.js` | Root component, routing table, global loader/toast, splash timing |
| `src/index.js` | CRA entry point |
| `src/network/httpService.js` | axios transport wrapper + backend base URL |
| `src/network/API.js` | Full catalog of backend endpoints |
| `src/network/userService.js` | Broken/dead auth-token getter (references nonexistent `src/store`) |
| `src/utils/functions.js` | Shared helpers, incl. the html2canvas/jsPDF brief-form pipeline (`generateAndSendPDF`) and the global axios error handler (`CheckForHttpErrors`) |
| `src/scss/index.scss` | Master SCSS import order — the single entry point for global styles |
| `src/scss/base/variable.scss` | All design tokens: colors, spacing, breakpoints |
| `src/scss/base/global.scss` | CSS reset + the hand-rolled utility-class system used throughout JSX |
| `src/components/layout/home.js` | Landing-page section composition/order |
| `src/components/layout/header.js` / `footer.js` | Persistent nav shell, in-page scroll-spy logic |
| `src/components/layout/PricingOne.js` | Pricing table, filter tabs, reads `data/PricingData.json` |
| `src/components/layout/allBriefForms.js` | Admin portal: soft login gate + brief-form table (list/download/delete) |
| `src/components/base/fixedForm.js` | Floating "quick contact" popup form used from the pricing CTA |
| `src/data/*.json` | Static content driving pricing, FAQs, and portfolio/project sections |
| `.env` | `REACT_APP_ADMIN_EMAIL` / `REACT_APP_ADMIN_PASSWORD` — admin portal gate credentials |
| `jsconfig.json` | Enables root-relative absolute imports (`src/...`) |

# Coding Standards

**Naming conventions**
- Components: PascalCase for the component/function itself, but **filenames are inconsistent** — mostly lowercase-first (`header.js`, `footer.js`, `accordion.js`) with a few PascalCase (`Table.js`, `TiltCard.js`) and one `.jsx` outlier (`bottomSection.jsx`) among otherwise all-`.js` files.
- Some exports are `export default X`, others are named `export const X` (e.g. `LogoFrom`, `AllBriefForms`, `Modal`) — both patterns coexist; follow whatever the specific file already does when editing it.
- Assets: two differently-cased folders exist side by side — `src/Assests/` (misspelled, capital A, the larger/older one) and `src/assets/` (correct spelling, lowercase, smaller/newer one). Check which one a given page already imports from before adding new images; don't assume which is "current."

**Architecture conventions**
- `components/base/` = reusable primitives; `components/layout/` = page/route-level sections. New reusable UI goes in `base`; new page sections go in `layout`.
- Absolute imports (`src/network/API`, `src/scss/...`) are used in newer-looking files; relative imports (`../../Assests/...`) are used in most component files for assets. Both work (`jsconfig.json` `baseUrl: "."`); match the surrounding file's existing style rather than mixing within one file.
- Data that is truly static (pricing, FAQs, project list) belongs in `src/data/*.json`, imported directly — not fetched.

**Styling conventions**
- One SCSS partial per component/section, named to match the JS file, placed in the parallel `base/`, `components/`, or `layout/` subfolder under `scss/`.
- New partials must be added to `src/scss/index.scss`'s import list to be included in the global bundle (unless the component will import its own SCSS file directly, as a few already do).
- Reuse existing utility classes from `global.scss` (`d-flex`, `gap-*`, `mt-*`/`mb-*`/`p*-*`, `fs-*`, `fw-*`) instead of inline `style={{}}` where an equivalent class already exists; inline styles do appear in the codebase (e.g. conditional `display: none/block/flex`) but are the exception, not the default.
- Use the `$` Sass variables from `variable.scss` for any color/spacing/breakpoint value rather than hardcoding a new hex/px value, so future palette changes stay centralized.

**Folder conventions**
- Keep the `components/base` vs `components/layout` split; keep the `scss/` tree mirroring the `components/` tree.

# Safe Modification Guide

1. **Locate before you edit.** For a UI change, find the `layout/` or `base/` component first, then its matching `.scss` partial (same name, same tree position) — the two are almost always 1:1.
2. **Color/theme changes:** edit `src/scss/base/variable.scss` only, then grep for the specific `$variable-name` across `src/scss/` to confirm which components will visually change before assuming the edit is scoped correctly (there are no semantic aliases, so one variable can be reused in unrelated-looking places).
3. **Content changes** (pricing tiers, FAQs, portfolio items): prefer editing the relevant JSON in `src/data/` over hardcoding new values in JSX.
4. **New routes:** add the `<Route>` in `App.js`; if it needs to appear in nav, wire it into both `header.js` and `footer.js` separately (they do not share nav config).
5. **New backend calls:** add a method to `src/network/API.js` following the existing per-resource grouping and call `HttpService.GET/POST/UPD/DEL`; let `CheckForHttpErrors` handle the failure path via `.catch()` rather than writing bespoke error handling per call.
6. **Before touching `assets`, check both `src/Assests/` and `src/assets/`** to see where sibling images for that page already live, to avoid further fragmenting the two folders.
7. **Preserve the splash-loader timing behavior in `App.js`** unless explicitly asked to change it — the whole app tree renders (hidden) during the 3.5s loader window, so changes to child components' mount-time `useEffect`s do run during that window even though nothing is visible yet.
8. **Do not assume `UserService`/`store` work** — if a task implies "use the logged-in user's token," that plumbing does not exist yet and needs to be built, not just called.

# Potential Risks

- **`src/network/userService.js` imports `src/store`, which does not exist anywhere in the repo.** If anything ever imports `UserService`, the app will fail to build/run. Currently nothing imports it, so it's silently dead — but don't build new auth features on top of it assuming it works.
- **Admin portal (`/admin-forms`) is not real authentication.** Credentials are compared client-side against CRA env vars that are compiled into the public JS bundle (`REACT_APP_*` vars are never secret in CRA) and the "session" is just a `localStorage` flag. Anyone can read the credentials out of the built bundle or set `localStorage.isLogin` manually. Treat this as a UI convenience, not a security boundary — flag this explicitly if asked to "add security" here rather than silently patching around it.
- **`var(--shadeDark)` in `global.scss` is used but never defined** in any `:root`/selector in this codebase — the global `a { color: ... }` rule is effectively inert. Worth confirming with the user before "fixing" it, since it may be intentionally overridden per-component elsewhere, but no such override was found in this review.
- **Body font is set to `"Inter"`** in `global.scss` but only "Poppins" is ever `@import`ed from Google Fonts — Inter is not loaded anywhere, so body text silently falls back to the generic `sans-serif`.
- **Backend base URL is hardcoded** (`https://backend.cyphion.com`) with a commented-out localhost line for manual swapping — there's no `.env`-driven API base URL, so local-backend development requires editing `httpService.js` directly (and remembering to revert it).
- **Two overlapping asset folders** (`Assests/` vs `assets/`) — changes to shared visual assets risk being made in the "wrong" copy.
- **No automated tests** exist despite testing libraries being installed — any refactor here has no regression safety net beyond manual verification.
- **`Header`/`Footer` duplicate scroll/sticky/dropdown logic** — a bug fixed in one is not automatically fixed in the other.

# AI Notes

- This is a marketing/lead-gen site, not an internal business app — most "state management" needs are shallow (a handful of open/closed modals, one active-filter value) and prop-drilling from `App.js` is the established pattern; don't introduce Redux/Context for small additions unless the user asks for a broader state overhaul.
- When a task says "the app," check whether it means the public marketing site (`Home` and friends) or the admin portal (`allBriefForms.js`) — they have very different quality bars (the admin portal is intentionally minimal/internal-only).
- `generateAndSendPDF` in `utils/functions.js` is the one genuinely intricate piece of business logic in this repo (screenshot → multi-page PDF → upload → brief-form POST) — read it fully before modifying any of the 5 brief-form pages, since they all depend on its exact `additionalData` shape (`name`, `email`, `formData`, optional `userImage`).
- Commented-out code is common in this codebase (e.g. `LiveChat`, `FixedButton` in `App.js`; large commented nav-menu blocks in `header.js`/`footer.js`) — treat it as intentionally-disabled-but-kept-for-later rather than accidental cruft, and don't delete it unless asked.
- No linter/formatter config beyond CRA's default `eslintConfig: { extends: ["react-app", "react-app/jest"] }` — there is no Prettier config, so match the existing indentation/quote style of whichever file you're editing rather than imposing a different one.
