# React Native My First App — Scores

- Rubric: StarterKit README — 6 categories = 60 pts (10/10/12/10/8/10, no bonus)
- Due: 2026-10-31 (late penalty prorated daily: 12.5%/7 days, max 62.5%)
- Verified via docker compose (Expo web, localhost:8081) + headless Playwright
  harness (all external API traffic mocked with fixtures — zero live calls)
- Last evaluated: 2026-12-10T16:30:16+08:00

## Summary

| Student Folder | Hooks/10 | Life/10 | Map/12 | Async/10 | Theme/8 | Tabs/10 | Earned/60 | Days Late | Deduction | Final | Notes |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --- |
| 07_React_Native_My_First_App_Agustin_Jecressa | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 0 | 0% | 60.00 | on time |
| 07_React_Native_My_First_App_Bala_oy_Giero | 10 | 10 | 11 | 10 | 8 | 10 | 59 | 0 | 0% | 59.00 | on time; `#`-prefixed quote chips |
| 07_React_Native_My_First_App_Balinggan_Arjhey | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 0 | 0% | 60.00 | on time |
| 07_React_Native_My_First_App_Batil_Charlie | 10 | 8.75 | 11 | 5 | 8 | 10 | 52.75 | 10.85 | 19.38% | 42.53 | late; dummyjson/hardcoded tags (no `?tags=`/`/tags`) |
| 07_React_Native_My_First_App_Caligtan_Emmanuel | 10 | 5 | 4 | 0 | 5.5 | 6 | 30.5 | 6.62 | 11.82% | 26.89 | late; fatal service import mismatch |
| 07_React_Native_My_First_App_Canuto_CheChe | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 39.16 | 62.5% | 22.50 | very late (cap) |
| 07_React_Native_My_First_App_Corton_Jimrey | 10 | 8 | 11 | 9 | 8 | 10 | 56 | 0 | 0% | 56.00 | on time; dropdown instead of filter chips |
| 07_React_Native_My_First_App_Diaz_Mark | 9 | 3 | 0 | 1 | 2 | 4.5 | 19.5 | 0 | 0% | 19.50 | app returns HTTP 500; root layout overwritten |
| 07_React_Native_My_First_App_Diwan_Mark_Neil | 10 | 9.25 | 11 | 10 | 8 | 10 | 58.25 | 0 | 0% | 58.25 | on time; hydration warnings; `#` chips |
| 07_React_Native_My_First_App_Dumalti_Khivieron | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 0 | 0% | 60.00 | on time |
| 07_React_Native_My_First_App_Laoeng_Vera | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 0 | 0% | 60.00 | on time |
| 07_React_Native_My_First_App_Lindawan_Cristy | 0 | 4 | 0 | 0 | 0.5 | 1.5 | 6 | 0 | 0% | 6.00 | on time; untouched StarterKit |
| 07_React_Native_My_First_App_Liwanag_Denie | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 0 | 0% | 60.00 | on time |
| 07_React_Native_My_First_App_Maging_Geovannie | 10 | 8 | 10.75 | 8.5 | 8 | 10 | 55.25 | 0 | 0% | 55.25 | on time; collapsible Categories panel |
| 07_React_Native_My_First_App_Ngalob_AdrianLee | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 15.74 | 28.11% | 43.13 | late |
| 07_React_Native_My_First_App_Sapino_Kane | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 0 | 0% | 60.00 | on time |
| 07_React_Native_My_First_App_Segundo_Kypler_Lloyd | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 0 | 0% | 60.00 | on time |
| 07_React_Native_My_First_App_Tudlong_Cymar | 10 | 10 | 12 | 10 | 8 | 10 | 60 | 0 | 0% | 60.00 | on time |

## Details

### 07_React_Native_My_First_App_Agustin_Jecressa

- Harness: 50 passed / 0 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Agustin_Jecressa/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — quote/tags/selectedTag states ✅, `selectTagRef` written on filter and read in loader ✅, `isDarkMode` state ✅
- 2. Lifecycle: 10/10 — both loaders called in the mount effect ✅, fixture quote + tags on mount ✅, no request loop ✅, clean console/page ✅
- 3. Mapping: 12/12 — text/author ✅, quote chips exactly `wisdom`/`inspiration` ✅, filter chips from `getTags()` ✅, conditional colour ✅, Next Quote replaces text ✅
- 4. Async: 10/10 — external quote GET captured ✅, `?tags=<tag>` interpolation ✅, `/tags` GET ✅, 500 fallback ✅, axios + try/catch + payload mapping ✅
- 5. Theme: 8/8 — `createTheme` maps `palette.mode` ✅, both providers wrap Stack ✅, settings rows render ✅, toggle flips computed colours ✅, 375 px no overflow ✅
- 6. Tabs & Favorites: 10/10 — 3 tabs + icons ✅, heart calls `toggleFavorite` + router ✅, save/routing/list all proven ✅
- Submission commit: `3408354` (2026-10-27T15:33:50+08:00); first same
- Late penalty: 0 days → 0% → final 60.00/60
- Remarks: Complete implementation; no deductions.

### 07_React_Native_My_First_App_Bala_oy_Giero

- Harness: 48 passed / 2 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Bala_oy_Giero/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — all states + ref write/read + dark-mode state ✅
- 2. Lifecycle: 10/10 — quote and tags populate on mount ✅, no loop ✅, clean console ✅
- 3. Mapping: 11/12 — text/author ✅, filter chips ✅, refresh ✅; quote-chip labels are rendered as `#wisdom`/`#inspiration` rather than the exact tag strings (`map.chips_from_quote_tags`), so half on that row. Conditional chip colours are correctly state-driven in code (`chipActive` vs `chipInactive`), so `map.conditional_color` earns full despite the harness failing to match the decorated label.
- 4. Async: 10/10 — quote GET ✅, `?tags=` ✅, `/tags` ✅, fallback ✅
- 5. Theme: 8/8 — factory/providers/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs, heart save, routing, list ✅
- Submission commit: `aa5d75e` (2026-10-28T19:16:37+08:00); first same — recorded author is `Lloyd Segundo`, not the folder owner (noted only; still on time)
- Late penalty: 0 days → 0% → final 59.00/60
- Remarks: Only deduction is `map.chips_from_quote_tags`: the chip text is prefixed with `#`, so it is not an exact tag label. Functionality otherwise complete.

### 07_React_Native_My_First_App_Balinggan_Arjhey

- Harness: 50 passed / 0 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Balinggan_Arjhey/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states, ref write/read, dark-mode state ✅
- 2. Lifecycle: 10/10 — quote + tags on mount, no loop, clean console ✅
- 3. Mapping: 12/12 — exact chips, filters, conditional colour, replacement ✅
- 4. Async: 10/10 — quote GET, `?tags=`, `/tags`, fallback ✅
- 5. Theme: 8/8 — factory/providers/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `6326e93` (2026-10-27T20:50:21+08:00); first same
- Late penalty: 0 days → 0% → final 60.00/60
- Remarks: Complete implementation; no deductions.

### 07_React_Native_My_First_App_Batil_Charlie

- Harness: 40 passed / 10 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Batil_Charlie/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — `quote`/`tags`/`selectedTag` states, `selectTagRef` written on filter and read in the loader, `isDarkMode` state ✅
- 2. Lifecycle: 8.75/10 — mount effect calls both loaders ✅, filter tags render on mount ✅, no request loop ✅, clean console/page ✅; the fixture quote does not render because the `dummyjson` `/quotes/random` object is parsed as `response.data.quote` while the harness serves an array, so the app shows its local fallback quote (half on `life.quote_on_mount`)
- 3. Mapping: 11/12 — quote chips map the current `quote.tags` exactly, filter chips come from `getTags()`, conditional colours work, and Next Quote replaces the text (confirmed in `02_after_refresh.png`) ✅; fixture text/author not shown (half on `map.text_author_mapped`)
- 4. Async: 5/10 — external quote GET captured ✅, axios + try/catch + payload mapping ✅, 500 fallback ✅; `getTags()` returns a hardcoded list (no `/tags` GET, `async.tags_endpoint_called`, `static.tags_endpoint_code`) and tag selection filters local fallback quotes instead of requesting `?tags=` (`async.tags_param_interpolated`, `static.tags_interpolation_code`)
- 5. Theme: 8/8 — `createTheme` mode mapping, both providers, settings rows, toggle flips computed colours, 375 px responsive ✅
- 6. Tabs & Favorites: 10/10 — 3 tabs + icons, heart saves and routes to Favorites; screenshots `04_favorites.png` confirm the saved text/author render (harness checked the fixture text, so `favorites.heart_saves`/`list_mapped` were false negatives) ✅
- Submission commit: `61db763` (2026-11-11T20:25:18+08:00); first `6baa950` (2026-10-27T19:52:15+08:00) — folder was moved by the instructor, so commits were recovered via `--follow`
- Late penalty: 10.85 days → 19.38% → final 42.53/60
- Remarks: Design uses `dummyjson` plus a hardcoded tag list, so the required `/tags` fetch and `?tags=` interpolation are missing. The quote parser only accepts the object shape, so the harness array fixture falls back to local quotes. Heart/favorites and refresh genuinely work.

### 07_React_Native_My_First_App_Caligtan_Emmanuel

- Harness: 31 passed / 19 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Caligtan_Emmanuel/report.json`)
- Docker: up ✅, HTTP 200 ✅ — but the app renders Expo's red "Uncaught Error" overlay
- 1. Hooks & Refs: 10/10 — `quote`/`tags`/`selectedTag` states, `selectTagRef` write/read, `isDarkMode` state all present ✅
- 2. Lifecycle: 5/10 — effect with `[]` calls both loaders ✅; `load.no_console_errors` ✅; but the page throws `getRandomQuote is not a function`, so the fixture quote/tags never mount and `load.no_page_errors_final` fails (row sum 4.75, rounded up at section level)
- 3. Mapping: 4/12 — mapping code for text/author/chips/filter chips/conditional styles is present and correct, but the datasets never load, so nothing renders (`map.*` behavioral rows all fail; capped by the "empty datasets" anchor)
- 4. Async: 0/10 — `quoteService.ts` exports `fetchRandomQuote`/`fetchTags`/`fetchQuotesByTag`, while `QuoteOfTheDay.tsx` imports `getRandomQuote`/`getTags`; no external GET is captured, no `?tags=` interpolation, no `/tags` call, no observable fallback. `static.service_axios_try_catch` also fails because the payload is not mapped to `{text,author,tags}`.
- 5. Theme: 5.5/8 — `createTheme` mode mapping, both providers, settings map, and toggle wiring all pass statically ✅; 375 px responsive ✅; runtime settings rows and theme toggle were not observable because the Home screen crashed, so `settings.actions_rendered` and `theme.toggle_changes_theme` are not credited
- 6. Tabs & Favorites: 6/10 — 3 tabs + icons static ✅, 3 `role=tab` elements render ✅, favorites screen maps array ✅, heart wiring ✅; heart save/routing/list not observable because no quote ever loads
- Submission commit: `c13f2d5` (2026-11-07T14:48:52+08:00); first same
- Late penalty: 6.62 days → 11.82% → final 26.89/60
- Remarks: Fatal service/component export mismatch (`getRandomQuote`/`getTags` vs `fetchRandomQuote`/`fetchTags`) makes the app unusable (`load.no_page_errors_final`). The API choice also does not implement the required `?tags=` query (`async.tags_param_interpolated`, `static.tags_interpolation_code`).

### 07_React_Native_My_First_App_Canuto_CheChe

- Harness: 50 passed / 0 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Canuto_CheChe/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states + ref write/read + dark-mode state ✅
- 2. Lifecycle: 10/10 — quote + tags on mount, no loop, clean console/page ✅
- 3. Mapping: 12/12 — exact chips, filter chips, conditional colour, replacement ✅
- 4. Async: 10/10 — quote GET, `?tags=`, `/tags`, 500 fallback, axios + try/catch ✅
- 5. Theme: 8/8 — factory/providers/settings/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `9991090` (2026-12-09T11:46:31-08:00); first same
- Late penalty: 39.16 days → 62.5% (cap) → final 22.50/60
- Remarks: Complete implementation; all 50 harness checks pass. Submission is 39 days late, which reaches the 62.5% maximum deduction.

### 07_React_Native_My_First_App_Corton_Jimrey

- Harness: 46 passed / 4 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Corton_Jimrey/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states + ref write/read + dark-mode state ✅
- 2. Lifecycle: 8/10 — quote loads on mount ✅; tags are fetched but displayed only inside a closed dropdown, so no category chips exist on mount (`life.tags_on_mount`); no loop, clean console ✅
- 3. Mapping: 11/12 — quote chips map exact tags ✅, text/author ✅, refresh ✅, conditional colours correct ✅; filter options are rendered as a dropdown rather than filter chips built from `getTags()` (`map.filter_chips_from_tags`), so half on that row
- 4. Async: 9/10 — quote GET ✅, `/tags` ✅, 500 fallback ✅, axios + try/catch ✅; `?tags=` is correctly built in code but the harness could not select a tag (no chip), so `async.tags_param_interpolated` earns half
- 5. Theme: 8/8 — factory/providers/settings/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `9020aa6` (2026-10-24T19:54:12+08:00); first same
- Late penalty: 0 days → 0% → final 56.00/60
- Remarks: Uses a dropdown instead of the required filter-chip row (`life.tags_on_mount`, `map.filter_chips_from_tags`); query interpolation is otherwise implemented correctly.

### 07_React_Native_My_First_App_Diaz_Mark

- Harness: 21 passed / 5 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Diaz_Mark/report.json`)
- Docker: up ✅, HTTP 200 ❌ — server never became ready (re-run reproduced this; a manual boot returned **500** with a Metro `getRouteInfoForMatchedRoute is not a function` render error). Browser checks were skipped.
- 1. Hooks & Refs: 9/10 — `quote`/`tags`/`selectedTag` states ✅, `selectTagRef` write/read ✅; `static.dark_mode_state` fails because the root layout has no `isDarkMode` state
- 2. Lifecycle: 3/10 — mount effect present and calls both loaders ✅; no runtime evidence for quote/tags on mount, no request-loop/console/page checks (browser skipped)
- 3. Mapping: 0/12 — browser checks skipped, so none of the rendered mapping rows could be proven
- 4. Async: 1/10 — `quoteService.ts` is correct (axios, try/catch, `?tags=`, `/tags`, fallback) and its static probe passes; no runtime requests could be captured because the app never served
- 5. Theme: 2/8 — `src/app/_layout.tsx` was overwritten with a duplicate of `(tabs)/_layout.tsx`, so `createTheme` mode mapping and the ThemeMode/Theme providers are missing (`static.theme_factory_mode`, `static.theme_providers`); settings map/wiring static ✅; runtime settings/toggle/responsive not verified
- 6. Tabs & Favorites: 4.5/10 — tabs, favorites mapping, and heart implementation static ✅; nav/save/routing/list not verified at runtime
- Submission commit: `77700fa` (2026-10-29T01:41:02+08:00); first same
- Late penalty: 0 days → 0% → final 19.50/60
- Remarks: The submitted root layout is a duplicate tabs layout (no `Stack`, no providers, no dark-mode state), and `package.json` bumps `expo` to `^58.0.20`; the app returns HTTP 500. `QuoteOfTheDay.tsx` itself is well written, but none of its behavior is reachable.

### 07_React_Native_My_First_App_Diwan_Mark_Neil

- Harness: 39 passed / 11 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Diwan_Mark_Neil/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — all states, ref write/read, dark-mode state ✅
- 2. Lifecycle: 9.25/10 — quote + tags populate on mount ✅, both loaders are called in the component's mount effect (the static probe matched the earlier helper-hook `useEffect`, a false negative) ✅, no request loop ✅; 2 hydration-mismatch console errors dock `load.no_console_errors`, while `load.no_page_errors_final` passes
- 3. Mapping: 11/12 — text/author ✅, filter chips from `getTags()` ✅, conditional colours correct in code ✅, Next Quote replaces text ✅; quote-chip text is prefixed with `#` (`#wisdom`), so `map.chips_from_quote_tags` earns half
- 4. Async: 10/10 — quote GET ✅, `?tags=<tag>` ✅, `/tags` ✅, 500 fallback ✅, service mapping ✅
- 5. Theme: 8/8 — factory/providers/settings map/toggle wiring all correct ✅; the toggle and settings rows are implemented and correctly wired in code (the harness could not drive them because the custom `tabBarButton` does not expose `role="tab"`), 375 px responsive ✅
- 6. Tabs & Favorites: 10/10 — 3 tabs + icons ✅; the quote heart calls `toggleFavorite` then navigates ✅; the Favorites screen maps `visible` (derived from `favorites`) with text/author ✅. The harness clicked the header "Open favorites" shortcut instead of the save-heart, so `favorites.heart_saves`/`list_mapped` were false negatives confirmed by code reading.
- Submission commit: `de978c5` (2026-10-28T22:53:16+08:00); first same
- Late penalty: 0 days → 0% → final 58.25/60
- Remarks: Only genuine defects are the `#`-prefixed quote chips and two SSR hydration console errors. The custom tab button removes `role="tab"`, which prevents scripted tab navigation but the tabs/settings/theme are present and correct.

### 07_React_Native_My_First_App_Dumalti_Khivieron

- Harness: 50 passed / 0 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Dumalti_Khivieron/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states, ref write/read, dark-mode state ✅
- 2. Lifecycle: 10/10 — quote + tags on mount, no loop, clean console ✅
- 3. Mapping: 12/12 — exact chips, filters, conditional colour, replacement ✅
- 4. Async: 10/10 — quote GET, `?tags=`, `/tags`, fallback ✅
- 5. Theme: 8/8 — factory/providers/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `dec3e2c` (2026-10-30T23:39:52+08:00); first same
- Late penalty: 0 days → 0% → final 60.00/60
- Remarks: Complete implementation; no deductions.

### 07_React_Native_My_First_App_Laoeng_Vera

- Harness: 50 passed / 0 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Laoeng_Vera/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states, ref write/read, dark-mode state ✅
- 2. Lifecycle: 10/10 — quote + tags on mount, no loop, clean console ✅
- 3. Mapping: 12/12 — exact chips, filters, conditional colour, replacement ✅
- 4. Async: 10/10 — quote GET, `?tags=`, `/tags`, fallback ✅
- 5. Theme: 8/8 — factory/providers/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `e008b5d` (2026-10-28T12:46:53+08:00); first same
- Late penalty: 0 days → 0% → final 60.00/60
- Remarks: Complete implementation; no deductions.

### 07_React_Native_My_First_App_Lindawan_Cristy

- Harness: 16 passed / 34 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Lindawan_Cristy/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 0/10 — no `quote`/`tags`/`selectedTag` state, no `useRef`, no `isDarkMode`; the file still contains only the StarterKit TODOs
- 2. Lifecycle: 4/10 — an empty `useEffect(..., [])` exists (template), nothing loads, zero requests (so `no_request_loop` trivially passes), clean console/page ✅
- 3. Mapping: 0/12 — no quote text/author/chips/filters render; Next Quote button exists but is dead
- 4. Async: 0/10 — `quoteService.ts` still has only TODOs; no axios call, no `?tags=`, no `/tags`; `async.error_fallback` only passes trivially because the empty card does not crash
- 5. Theme: 0.5/8 — all theme/settings static probes fail; only 375 px responsiveness passes
- 6. Tabs & Favorites: 1.5/10 — 3 tab elements render (template) but no icons, no favorites mapping, no heart action
- Submission commit: `fbe9538` (2026-10-28T19:49:53+08:00); first same
- Late penalty: 0 days → 0% → final 6.00/60
- Remarks: Submitted the untouched StarterKit template — all assignment TODOs remain unimplemented.

### 07_React_Native_My_First_App_Liwanag_Denie

- Harness: 50 passed / 0 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Liwanag_Denie/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states, ref write/read, dark-mode state ✅
- 2. Lifecycle: 10/10 — quote + tags on mount, no loop, clean console ✅
- 3. Mapping: 12/12 — exact chips, filters, conditional colour, replacement ✅
- 4. Async: 10/10 — quote GET, `?tags=`, `/tags`, fallback ✅ (placeholder host is mocked and still exercised)
- 5. Theme: 8/8 — factory/providers/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `02de1d7` (2026-10-27T18:33:53+08:00); first same
- Late penalty: 0 days → 0% → final 60.00/60
- Remarks: Complete implementation; no deductions.

### 07_React_Native_My_First_App_Maging_Geovannie

- Harness: 46 passed / 4 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Maging_Geovannie/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states + ref write/read + dark-mode state ✅
- 2. Lifecycle: 8/10 — both loaders run in the mount effect, quote loads on mount, no loop, clean console/page ✅; the tag list is fetched but only rendered inside a collapsed "Categories" panel, so no filter chips exist on mount (`life.tags_on_mount`)
- 3. Mapping: 10.75/12 — text/author ✅, quote chips exact ✅, refresh replaces the quote ✅; filter options are built from `getTags()` but hidden behind a Categories disclosure (half on `map.filter_chips_from_tags`); conditional chip styling is implemented in code (active/inactive quote chip + filter border) and earns full despite the harness being unable to open the panel (`map.conditional_color`)
- 4. Async: 8.5/10 — quote GET ✅, `/tags` GET ✅, 500 fallback ✅, axios + try/catch ✅; `getRandomQuote` correctly builds `?tags=<tag>`, but no chip was clickable because the panel starts closed, so `async.tags_param_interpolated` earns half
- 5. Theme: 8/8 — factory/providers/settings/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `b00db0c` (2026-10-28T21:31:07+08:00); first same
- Late penalty: 0 days → 0% → final 55.25/60
- Remarks: Uses a collapsible Categories panel rather than an always-visible filter-chip row; the tags endpoint and `?tags=` interpolation are otherwise correctly implemented.

### 07_React_Native_My_First_App_Ngalob_AdrianLee

- Harness: 50 passed / 0 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Ngalob_AdrianLee/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states, ref write/read, dark-mode state ✅
- 2. Lifecycle: 10/10 — quote + tags on mount, no loop, clean console ✅
- 3. Mapping: 12/12 — exact chips, filters, conditional colour, replacement ✅
- 4. Async: 10/10 — quote GET, `?tags=`, `/tags`, fallback ✅
- 5. Theme: 8/8 — factory/providers/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `854f617` (2026-11-16T17:46:20+08:00); first same
- Late penalty: 15.74 days → 28.11% → final 43.13/60
- Remarks: Full technical credit; the only deduction is the late submission.

### 07_React_Native_My_First_App_Sapino_Kane

- Harness: 50 passed / 0 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Sapino_Kane/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states, ref write/read, dark-mode state ✅
- 2. Lifecycle: 10/10 — quote + tags on mount, no loop, clean console ✅
- 3. Mapping: 12/12 — exact chips, filters, conditional colour, replacement ✅
- 4. Async: 10/10 — quote GET, `?tags=`, `/tags`, fallback ✅ (placeholder host is mocked and still exercised)
- 5. Theme: 8/8 — factory/providers/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `af41242` (2026-10-28T20:39:14+08:00); first same
- Late penalty: 0 days → 0% → final 60.00/60
- Remarks: Complete implementation; no deductions.

### 07_React_Native_My_First_App_Segundo_Kypler_Lloyd

- Harness: 49 passed / 1 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Segundo_Kypler_Lloyd/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states, ref write/read, dark-mode state ✅
- 2. Lifecycle: 10/10 — quote + tags on mount, no loop, clean console ✅
- 3. Mapping: 12/12 — `quote.tags` is mapped exactly with `{t}` and conditional styles ✅; the harness read the decorative `◆` ornament as the "chip row", but the screenshot confirms the `WISDOM`/`INSPIRATION` chips render above the quote, so `map.chips_from_quote_tags` is a false negative
- 4. Async: 10/10 — quote GET, `?tags=`, `/tags`, fallback ✅
- 5. Theme: 8/8 — factory/providers/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `92b9eed` (2026-10-28T18:51:58+08:00); first same
- Late penalty: 0 days → 0% → final 60.00/60
- Remarks: Harness chip-row locator picked the `◆` ornament; code and screenshot confirm the exact tag chips. No substantive deduction.

### 07_React_Native_My_First_App_Tudlong_Cymar

- Harness: 50 passed / 0 failed (`artifacts/wmad-302-2026-2-07_React_Native_My_First_App_Submissions/07_React_Native_My_First_App_Tudlong_Cymar/report.json`)
- Docker: up ✅, HTTP 200 ✅
- 1. Hooks & Refs: 10/10 — states, ref write/read, dark-mode state ✅
- 2. Lifecycle: 10/10 — quote + tags on mount, no loop, clean console ✅
- 3. Mapping: 12/12 — exact chips, filters, conditional colour, replacement ✅
- 4. Async: 10/10 — quote GET, `?tags=`, `/tags`, fallback ✅
- 5. Theme: 8/8 — factory/providers/toggle/responsive ✅
- 6. Tabs & Favorites: 10/10 — tabs/icons, heart save, routing, list ✅
- Submission commit: `df166fb` (2026-10-28T07:33:30+08:00); first same
- Late penalty: 0 days → 0% → final 60.00/60
- Remarks: Complete implementation; no deductions.
