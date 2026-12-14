# React Native Capstone Project — Scores (Cookbook App)

- Rubric: StarterKit README — 6 categories = 100 pts (bonus separate, max +30)
- Verified via docker compose (Expo web, localhost:8081) + headless Playwright
  harness (browser load + best-effort interactive steps; rubric rows verified
  via static source checks)
- Due: 2026-11-12 (late penalty prorated daily: 12.5%/7 days, max 62.5%)
- Last evaluated: 2026-12-11T16:27:37.000Z
- Onsite-presented groups (instructor-confirmed for this section): 4, 5, 6, 7 — credited for `docs.demo_video`; stored in the evaluator skill's `.onsite_groups.json`
- Evaluator code-read adjustments (documented per-group in Remarks): half-credits where behavior partially works despite a static fail, Group 7 navigation upgraded on observed drawer navigation, Group 8 register downgraded (stub), and bonus corrections where the script credited template taglines/filenames instead of implemented features

## Summary

| Group | Core/40 | CodeQuality/20 | UIUX/15 | Auth/10 | Testing/10 | Docs/5 | Earned/100 | Days Late | Deduction | Final | Bonus | Notes |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --- | --- |
| 09_React_Native_Capstone_Project_Group_1 | 40/40 | 17/20 | 13.5/15 | 10/10 | 9.5/10 | 2.5/5 | 92.50/100 | 14.80 | 26.42% | 68.06/100 | +0/30 | No onsite demo credit (confirmed); no bonus features |
| 09_React_Native_Capstone_Project_Group_2 | 40/40 | 14.5/20 | 13.5/15 | 10/10 | 1.5/10 | 2.5/5 | 82.00/100 | 1.64 | 2.92% | 79.61/100 | +0/30 | Bonus corrected to +0 on code read |
| 09_React_Native_Capstone_Project_Group_3 | 40/40 | 17/20 | 13.5/15 | 10/10 | 8/10 | 3/5 | 91.50/100 | 9.51 | 16.98% | 75.96/100 | +10/30 | Bonus corrected to +10 on code read |
| 09_React_Native_Capstone_Project_Group_4 | 40/40 | 14.5/20 | 13.5/15 | 10/10 | 1.5/10 | 4.5/5 | 84.00/100 | 1.67 | 2.97% | 81.51/100 | +15/30 | |
| 09_React_Native_Capstone_Project_Group_5 | 40/40 | 14.5/20 | 13.5/15 | 10/10 | 7/10 | 5/5 | 90.00/100 | 1.71 | 3.04% | 87.26/100 | +0/30 | Bonus corrected to +0 on code read |
| 09_React_Native_Capstone_Project_Group_6 | 40/40 | 17/20 | 15/15 | 10/10 | 8/10 | 5/5 | 95.00/100 | 2.89 | 5.16% | 90.10/100 | +30/30 | |
| 09_React_Native_Capstone_Project_Group_7 | 40/40 | 12/20 | 15/15 | 10/10 | 1.5/10 | 5/5 | 83.50/100 | 1.55 | 2.77% | 81.19/100 | +20/30 | Dark Mode bonus removed (unwired switch) |
| 09_React_Native_Capstone_Project_Group_8 | 40/40 | 14.5/20 | 13.5/15 | 7/10 | 1.5/10 | 2/5 | 78.50/100 | 20.82 | 37.17% | 49.32/100 | +5/30 | Register stub; Collections bonus removed |

## 09_React_Native_Capstone_Project_Group_1

- Commits: 1 student commits (method=direct) (first 2026-11-27T19:06:01+08:00, last 2026-11-27T19:06:01+08:00)
- Evidence: `artifacts/wmad-302-2026-2-09_React_Native_Capstone_Project_Submissions/09_React_Native_Capstone_Project_Group_1/report.json`, `Artifacts/09_React_Native_Capstone_Project_Group_1/`
- Docker: up/build ✅, HTTP 200 ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. Core Functionality | 40/40 | recipe.discovery: ✅; recipe.search_filters: ✅; recipe.detail: ✅; recipe.favorites: ✅; recipe.categories: ✅; recipe.profile: ✅ |
| 2. Code Quality | 17/20 | ts.strict_mode: ✅; architecture: ✅; component_reusability: ✅; lint_formatting: ✅ |
| 3. UI/UX & Polish | 13.5/15 | uiux.design_system: ✅; uiux.loading_empty_states: ✅; uiux.navigation_transitions: ✅; uiux.responsive: ½ |
| 4. Authentication & Security | 10/10 | auth.login_flow: ✅; auth.register_flow: ✅; auth.token_management: ✅; auth.protected_routes: ✅ |
| 5. Testing & Reliability | 9.5/10 | testing.unit_tests: ✅; testing.integration_tests: ✅; testing.error_boundaries: ✅; testing.type_safety: ½ |
| 6. Documentation & Presentation | 2.5/5 | docs.readme: ✅; docs.code_comments: ½ |

### Bonus: +0/30
- none (profile menu explicitly shows "Coming soon — Personal collections and meal plans are not available yet"; no Share.share, no shopping list, no dark-mode toggle/MD3Dark wiring — script filename/tagline hits not credited on code read)

### Remarks
- Late penalty: 14.80 days → 26.42% → final 68.06/100
- git_hygiene failed
- docs.demo_video failed (no README video link)
- Onsite demo: **not credited — Group 1 did not present onsite** (instructor-confirmed; onsite list for this section is Groups 4, 5, 6, 7)
- Evaluator adjustments (code read): `testing.integration_tests` upgraded to full — genuine integration suites exist in `__test__/integration/` (`authFlow.test.tsx` uses the real AuthProvider + authApi with only axios faked; `FavoritesFlow.test.tsx` uses the real provider + AsyncStorage); the harness missed the singular `__test__` folder. `uiux.responsive` ½ (no Dimensions hook, but SafeArea/KeyboardAvoidingView/numColumns grid + 375px no-overflow observed). `docs.code_comments` ½ (4 TODOs are template file-header comments over implemented, harness-observed screens — register handler verified real in code — not TODOs marking unimplemented logic)

## 09_React_Native_Capstone_Project_Group_2

- Commits: 1 student commits (method=direct) (first 2026-11-14T15:14:48+08:00, last 2026-11-14T15:14:48+08:00)
- Evidence: `artifacts/wmad-302-2026-2-09_React_Native_Capstone_Project_Submissions/09_React_Native_Capstone_Project_Group_2/report.json`, `Artifacts/09_React_Native_Capstone_Project_Group_2/`
- Docker: up/build ✅, HTTP 200 ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. Core Functionality | 40/40 | recipe.discovery: ✅; recipe.search_filters: ✅; recipe.detail: ✅; recipe.favorites: ✅; recipe.categories: ✅; recipe.profile: ✅ |
| 2. Code Quality | 14.5/20 | ts.strict_mode: ½; architecture: ✅; component_reusability: ✅; lint_formatting: ✅ |
| 3. UI/UX & Polish | 13.5/15 | uiux.design_system: ✅; uiux.loading_empty_states: ✅; uiux.navigation_transitions: ✅; uiux.responsive: ½ |
| 4. Authentication & Security | 10/10 | auth.login_flow: ✅; auth.register_flow: ✅; auth.token_management: ✅; auth.protected_routes: ✅ |
| 5. Testing & Reliability | 1.5/10 | testing.error_boundaries: ½; testing.type_safety: ½ |
| 6. Documentation & Presentation | 2.5/5 | docs.readme: ✅; docs.code_comments: ½ |

### Bonus: +0/30
- none (evaluator-corrected: script credited Collections/Dark Mode on template tagline copy and a `theme.ts` filename only — profile "My Cookbook / Personal collections & meal plans" just redirects to Favorites, stats hardcoded 0, and there is no MD3Dark/toggle wiring; no genuine bonus feature in code)

### Remarks
- Late penalty: 1.64 days → 2.92% → final 79.61/100
- git_hygiene failed
- testing.unit_tests failed
- testing.integration_tests failed
- docs.demo_video failed
- Evaluator half-credits (code read): `ts.strict_mode` ½ (strict tsconfig; only 6 `any`, mostly `style?` props), `uiux.responsive` ½ (no Dimensions hook, but KeyboardAvoidingView/% widths/numColumns + 375px no-overflow observed), `testing.error_boundaries` ½ (no ErrorBoundary component, pervasive try/catch fallbacks), `docs.code_comments` ½ (sole TODO is a header checklist in register.tsx; implementation present)
- Minor: profile stats are hardcoded `0` (Recipes/Favorites/Collections) — noted, not separately deducted (`recipe.profile` PUT/logout/settings verified)
- Onsite demo: not credited (instructor onsite list for this section: Groups 4, 5, 6, 7)


## 09_React_Native_Capstone_Project_Group_3

- Commits: 2 student commits (method=direct) (first 2026-11-14T08:13:36+08:00, last 2026-11-22T12:09:04+08:00)
- Evidence: `artifacts/wmad-302-2026-2-09_React_Native_Capstone_Project_Submissions/09_React_Native_Capstone_Project_Group_3/report.json`, `Artifacts/09_React_Native_Capstone_Project_Group_3/`
- Docker: up/build ✅, HTTP 200 ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. Core Functionality | 40/40 | recipe.discovery: ✅; recipe.search_filters: ✅; recipe.detail: ✅; recipe.favorites: ✅; recipe.categories: ✅; recipe.profile: ✅ |
| 2. Code Quality | 17/20 | ts.strict_mode: ✅; architecture: ✅; component_reusability: ✅; lint_formatting: ✅ |
| 3. UI/UX & Polish | 13.5/15 | uiux.design_system: ✅; uiux.loading_empty_states: ✅; uiux.navigation_transitions: ✅; uiux.responsive: ½ |
| 4. Authentication & Security | 10/10 | auth.login_flow: ✅; auth.register_flow: ✅; auth.token_management: ✅; auth.protected_routes: ✅ |
| 5. Testing & Reliability | 8/10 | testing.unit_tests: ✅; testing.integration_tests: ½; testing.error_boundaries: ✅; testing.type_safety: ½ |
| 6. Documentation & Presentation | 3/5 | docs.readme: ✅; docs.code_comments: ✅ |

### Bonus: +10/30
- Share Recipes implemented (`Share.share` in `app/(app)/recipe/[id].tsx`)
- Dark Mode implemented (persisted `SettingsContext` → `PaperProvider` theme switch)
- Evaluator-corrected removals: Collections (only login/register tagline copy "recipe collection", no feature) and Offline Support (in-memory recipe cache + network-status listener only; no AsyncStorage offline copy for offline viewing)

### Remarks
- Late penalty: 9.51 days → 16.98% → final 75.96/100
- git_hygiene failed
- docs.demo_video failed
- Evaluator half-credits (code read): `uiux.responsive` ½ (KeyboardAvoidingView/% widths/numColumns + 375px no-overflow observed, no Dimensions hook), `testing.integration_tests` ½ (service/context/component tests exercise auth/recipe flows; no integration-named suite)
- Onsite demo: not credited (instructor onsite list for this section: Groups 4, 5, 6, 7)


## 09_React_Native_Capstone_Project_Group_4

- Commits: 5 student commits (method=direct) (first 2026-11-14T10:33:48+08:00, last 2026-11-14T15:58:29+08:00)
- Evidence: `artifacts/wmad-302-2026-2-09_React_Native_Capstone_Project_Submissions/09_React_Native_Capstone_Project_Group_4/report.json`, `Artifacts/09_React_Native_Capstone_Project_Group_4/`
- Docker: up/build ✅, HTTP 200 ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. Core Functionality | 40/40 | recipe.discovery: ✅; recipe.search_filters: ✅; recipe.detail: ✅; recipe.favorites: ✅; recipe.categories: ✅; recipe.profile: ✅ |
| 2. Code Quality | 14.5/20 | ts.strict_mode: ½; architecture: ✅; component_reusability: ✅; lint_formatting: ✅ |
| 3. UI/UX & Polish | 13.5/15 | uiux.design_system: ✅; uiux.loading_empty_states: ✅; uiux.navigation_transitions: ✅; uiux.responsive: ½ |
| 4. Authentication & Security | 10/10 | auth.login_flow: ✅; auth.register_flow: ✅; auth.token_management: ✅; auth.protected_routes: ✅ |
| 5. Testing & Reliability | 1.5/10 | testing.error_boundaries: ½; testing.type_safety: ½ |
| 6. Documentation & Presentation | 4.5/5 | docs.readme: ✅; docs.demo_video: ✅; docs.code_comments: ½ |

### Bonus: +15/30
- Meal Planning implemented (`app/(app)/my-cookbook.tsx` weekly plan Mon–Sun, AsyncStorage-persisted)
- Collections implemented (typed collections with recipeIds in the same cookbook screen)
- Dark Mode implemented (persisted `SettingsContext.darkModeEnabled` → `PaperProvider`, per-screen dark styles)

### Remarks
- Late penalty: 1.67 days → 2.97% → final 81.51/100
- git_hygiene failed
- testing.unit_tests failed
- testing.integration_tests failed
- Evaluator half-credits (code read): `ts.strict_mode` ½ (6 `any`, mostly style props), `uiux.responsive` ½ (SafeArea+KeyboardAvoidingView/% widths/numColumns + 375px no-overflow observed), `testing.error_boundaries` ½ (no ErrorBoundary component, pervasive try/catch), `docs.code_comments` ½ (2 feature-note TODOs)
- Onsite demo credited (`docs.demo_video` ✅ via instructor onsite list: Groups 4, 5, 6, 7)


## 09_React_Native_Capstone_Project_Group_5

- Commits: 4 student commits (method=direct) (first 2026-11-13T21:27:58+08:00, last 2026-11-14T16:55:11+08:00)
- Evidence: `artifacts/wmad-302-2026-2-09_React_Native_Capstone_Project_Submissions/09_React_Native_Capstone_Project_Group_5/report.json`, `Artifacts/09_React_Native_Capstone_Project_Group_5/`
- Docker: up/build ✅, HTTP 200 ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. Core Functionality | 40/40 | recipe.discovery: ✅; recipe.search_filters: ✅; recipe.detail: ✅; recipe.favorites: ✅; recipe.categories: ✅; recipe.profile: ✅ |
| 2. Code Quality | 14.5/20 | ts.strict_mode: ½; architecture: ✅; component_reusability: ✅; lint_formatting: ✅ |
| 3. UI/UX & Polish | 13.5/15 | uiux.design_system: ✅; uiux.loading_empty_states: ✅; uiux.navigation_transitions: ✅; uiux.responsive: ½ |
| 4. Authentication & Security | 10/10 | auth.login_flow: ✅; auth.register_flow: ✅; auth.token_management: ✅; auth.protected_routes: ✅ |
| 5. Testing & Reliability | 7/10 | testing.unit_tests: ✅; testing.integration_tests: ½; testing.error_boundaries: ½; testing.type_safety: ½ |
| 6. Documentation & Presentation | 5/5 | docs.readme: ✅; docs.demo_video: ✅; docs.code_comments: ✅ |

### Bonus: +0/30
- none (evaluator-corrected: script credited Collections on template tagline copy only and Dark Mode on a `theme.ts` filename only — no MD3Dark/toggle wiring and no collections feature in code)

### Remarks
- Late penalty: 1.71 days → 3.04% → final 87.26/100
- git_hygiene failed
- Evaluator half-credits (code read): `ts.strict_mode` ½ (4 `any`), `uiux.responsive` ½ (KeyboardAvoidingView/% widths/numColumns + 375px no-overflow observed), `testing.error_boundaries` ½ (no ErrorBoundary component, pervasive try/catch), `testing.integration_tests` ½ (`services/authApi.test.js` exercises register→login→session-restore; no integration-named suite)
- Onsite demo credited (`docs.demo_video` ✅ via instructor onsite list: Groups 4, 5, 6, 7)


## 09_React_Native_Capstone_Project_Group_6

- Commits: 27 student commits (method=direct) (first 2026-11-07T17:35:02+08:00, last 2026-11-15T21:23:38+08:00)
- Evidence: `artifacts/wmad-302-2026-2-09_React_Native_Capstone_Project_Submissions/09_React_Native_Capstone_Project_Group_6/report.json`, `Artifacts/09_React_Native_Capstone_Project_Group_6/`
- Docker: up/build ✅, HTTP 200 ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. Core Functionality | 40/40 | recipe.discovery: ✅; recipe.search_filters: ✅; recipe.detail: ✅; recipe.favorites: ✅; recipe.categories: ✅; recipe.profile: ✅ |
| 2. Code Quality | 17/20 | ts.strict_mode: ✅; architecture: ✅; component_reusability: ✅; lint_formatting: ✅ |
| 3. UI/UX & Polish | 15/15 | uiux.design_system: ✅; uiux.loading_empty_states: ✅; uiux.navigation_transitions: ✅; uiux.responsive: ✅ |
| 4. Authentication & Security | 10/10 | auth.login_flow: ✅; auth.register_flow: ✅; auth.token_management: ✅; auth.protected_routes: ✅ |
| 5. Testing & Reliability | 8/10 | testing.unit_tests: ✅; testing.integration_tests: ½; testing.error_boundaries: ✅; testing.type_safety: ½ |
| 6. Documentation & Presentation | 5/5 | docs.readme: ✅; docs.demo_video: ✅; docs.code_comments: ✅ |

### Bonus: +30/30
- Meal Planning implemented (dedicated `app/(app)/cookbook/meal-plan.tsx`)
- Shopping List implemented (dedicated `shopping-list.tsx`)
- Collections implemented (dedicated `collections.tsx`)
- Offline Support implemented (`recipeCacheStorage` copies downloads to AsyncStorage; offline banner/copy fallback when network fails)
- Share Recipes implemented
- Dark Mode implemented (persisted `ThemeContext` light/dark/system → `PaperProvider`)

### Remarks
- Late penalty: 2.89 days → 5.16% → final 90.10/100
- git_hygiene failed (27 commits, but subjects are mostly `-- Phase N`, not conventional commits; direct pushes)
- Evaluator half-credit (code read): `testing.integration_tests` ½ (extensive service/context tests exercise flows; no integration-named suite)
- Harness detail click did not capture `04_detail.png`, but detail route (`app/(app)/recipe/[id].tsx`) renders ingredients/instructions/nutrition — `recipe.detail` kept full on code evidence
- Onsite demo credited (`docs.demo_video` ✅ via instructor onsite list: Groups 4, 5, 6, 7)


## 09_React_Native_Capstone_Project_Group_7

- Commits: 2 student commits (method=direct) (first 2026-11-13T22:27:49+08:00, last 2026-11-14T13:14:41+08:00)
- Evidence: `artifacts/wmad-302-2026-2-09_React_Native_Capstone_Project_Submissions/09_React_Native_Capstone_Project_Group_7/report.json`, `Artifacts/09_React_Native_Capstone_Project_Group_7/`
- Docker: up/build ✅, HTTP 200 ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. Core Functionality | 40/40 | recipe.discovery: ✅; recipe.search_filters: ✅; recipe.detail: ✅; recipe.favorites: ✅; recipe.categories: ✅; recipe.profile: ✅ |
| 2. Code Quality | 12/20 | architecture: ✅; component_reusability: ✅; lint_formatting: ✅ |
| 3. UI/UX & Polish | 15/15 | uiux.design_system: ✅; uiux.loading_empty_states: ✅; uiux.navigation_transitions: ✅; uiux.responsive: ✅ |
| 4. Authentication & Security | 10/10 | auth.login_flow: ✅; auth.register_flow: ✅; auth.token_management: ✅; auth.protected_routes: ✅ |
| 5. Testing & Reliability | 1.5/10 | testing.error_boundaries: ½; testing.type_safety: ½ |
| 6. Documentation & Presentation | 5/5 | docs.readme: ✅; docs.demo_video: ✅; docs.code_comments: ✅ |

### Bonus: +20/30
- Meal Planning implemented (dedicated `planner.tsx` tab screen)
- Shopping List implemented (dedicated `shopping.tsx`)
- Collections implemented (dedicated `collections.tsx`)
- Share Recipes implemented (`Share.share` in recipe detail)
- Evaluator-corrected removal: Dark Mode (a `darkTheme` export exists in `constants/theme.ts` but is never used — providers always pass the light theme and the profile Dark Mode switch only flips a local `useState`, unpersisted/unapplied)

### Remarks
- Late penalty: 1.55 days → 2.77% → final 81.19/100
- ts.strict_mode failed (22 `any` usages — pervasive, unlike other groups' ≤6 style-prop uses; no half-credit)
- git_hygiene failed
- testing.unit_tests failed
- testing.integration_tests failed
- Evaluator adjustments (code read): `uiux.navigation_transitions` upgraded to full (custom drawer layout with fade modal + `router.push` missed by static regex; harness observed Categories/Profile navigation working), `testing.error_boundaries` ½ (no ErrorBoundary component, pervasive try/catch)
- Minor: one profile stat is hardcoded (`3`); favorite count is loaded from storage — noted, not separately deducted
- Harness detail click did not capture `04_detail.png`, but the detail route (`app/(app)/(tabs)/recipe/[id].tsx`) renders ingredients etc. — `recipe.detail` kept full on code evidence
- Onsite demo credited (`docs.demo_video` ✅ via instructor onsite list: Groups 4, 5, 6, 7)


## 09_React_Native_Capstone_Project_Group_8

- Commits: 1 student commits (method=direct) (first 2026-12-03T19:34:23+08:00, last 2026-12-03T19:34:23+08:00)
- Evidence: `artifacts/wmad-302-2026-2-09_React_Native_Capstone_Project_Submissions/09_React_Native_Capstone_Project_Group_8/report.json`, `Artifacts/09_React_Native_Capstone_Project_Group_8/`
- Docker: up/build ✅, HTTP 200 ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. Core Functionality | 40/40 | recipe.discovery: ✅; recipe.search_filters: ✅; recipe.detail: ✅; recipe.favorites: ✅; recipe.categories: ✅; recipe.profile: ✅ |
| 2. Code Quality | 14.5/20 | ts.strict_mode: ½; architecture: ✅; component_reusability: ✅; lint_formatting: ✅ |
| 3. UI/UX & Polish | 13.5/15 | uiux.design_system: ✅; uiux.loading_empty_states: ✅; uiux.navigation_transitions: ✅; uiux.responsive: ½ |
| 4. Authentication & Security | 7/10 | auth.login_flow: ✅; auth.token_management: ✅; auth.protected_routes: ✅ |
| 5. Testing & Reliability | 1.5/10 | testing.error_boundaries: ½; testing.type_safety: ½ |
| 6. Documentation & Presentation | 2/5 | docs.readme: ✅ |

### Bonus: +5/30
- Dark Mode implemented (persisted light/dark/system appearance in `app/providers.tsx` → `PaperProvider`)
- Evaluator-corrected removal: Collections (only login/register tagline copy "recipe collection", no feature)

### Remarks
- Late penalty: 20.82 days → 37.17% → final 49.32/100 (heaviest deduction; capped rule applied, no zeroing for lateness)
- git_hygiene failed
- auth.register_flow failed (evaluator downgrade from static pass: register screen `handleRegister` only shows a "TODO: Implement Register" alert with the `authApi.register()` call commented out, and `services/authApi.register()` throws "Registration is not supported" — registration is non-functional end-to-end (0/3); login/token/protected-routes still verified working)
- testing.unit_tests failed
- testing.integration_tests failed
- docs.demo_video failed
- docs.code_comments failed (unresolved TODOs mark the unimplemented register flow; no half-credit)
- Evaluator half-credits (code read): `ts.strict_mode` ½ (5 `any`), `uiux.responsive` ½ (KeyboardAvoidingView/% widths/numColumns + 375px no-overflow observed), `testing.error_boundaries` ½ (no ErrorBoundary component, pervasive try/catch)
- Onsite demo: not credited (instructor onsite list for this section: Groups 4, 5, 6, 7)

