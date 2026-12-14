# React Native Capstone Project — Scores

- Rubric: StarterKit README — 6 categories = 70 pts (bonus separate, max +10)
- Verified via docker compose (Expo web, localhost:8081) + headless Playwright harness (Pexels mocked + auth-header capture; one live search per grading run)
- Due: 2026-11-07 23:59:59 +08:00 (late penalty prorated daily: 12.5%/7 days, max 62.5%)
- Last evaluated: 2026-12-11  (complete, groups 1-8)

## Summary

| Group | API/15 | Chain/15 | Layout/12 | Integr/8 | Nav/10 | History/10 | Earned/70 | Days Late | Deduction | Final | Bonus | Notes |
| --- | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --- |
| 08_React_Native_Capstone_Project_Group_1 | 14.5 | 15 | 12 | 7 | 8.5 | 8 | 65 | 0.00 | 0.00% | 65.00 | +10 | Presented onsite |
| 08_React_Native_Capstone_Project_Group_2 | 14 | 14 | 10 | 6 | 3 | 8 | 55 | 6.44 | 11.49% | 48.68 | +0 | Not presented onsite |
| 08_React_Native_Capstone_Project_Group_3 | 15 | 15 | 12 | 8 | 10 | 10 | 70 | 0.00 | 0.00% | 70.00 | +0 | Not presented onsite |
| 08_React_Native_Capstone_Project_Group_4 | 15 | 15 | 12 | 8 | 10 | 10 | 70 | 0.00 | 0.00% | 70.00 | +10 | Presented onsite |
| 08_React_Native_Capstone_Project_Group_5 | 10 | 2 | 10 | 5 | 7 | 8 | 42 | 0.00 | 0.00% | 42.00 | +10 | Presented onsite |
| 08_React_Native_Capstone_Project_Group_6 | 13 | 12 | 12 | 7 | 9 | 8 | 61 | 0.00 | 0.00% | 61.00 | +10 | Presented onsite |
| 08_React_Native_Capstone_Project_Group_7 | 15 | 15 | 12 | 8 | 10 | 10 | 70 | 0.00 | 0.00% | 70.00 | +10 | Presented onsite |
| 08_React_Native_Capstone_Project_Group_8 | 15 | 15 | 12 | 8 | 10 | 10 | 70 | 0.00 | 0.00% | 70.00 | +0 | Not presented onsite |

## 08_React_Native_Capstone_Project_Group_1

- Commits: 5 student commits (first 2026-11-02T08:06:38+08:00, last 2026-11-07T16:09:53+08:00; author: Lloyd Segundo)
- Evidence: `artifacts/wmad-302-2026-2-08_React_Native_Capstone_Project_Submissions/08_React_Native_Capstone_Project_Group_1/report.json`, `shots/`
- Docker: up/build ✅, HTTP 200 ✅, app mounted ✅ (harness runtime error after history/detail phase: `page.waitForTimeout: Target page, context or browser has been closed`)

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. API Service | 14.5/15 | `async.regions_loaded` ✅; `pexels.auth_header_present` ✅; `static.key_from_process_env` ✅; `pexels.query_keyword` ✅ ("tourist spot"/place query); `pexels.response_mapped_to_cards` ✅; `env.no_secret_tracked` ✅. Minor: `static.service_resilience` flagged false by heuristic, but code returns safe empty arrays/empty string in catches (`geoPhotoService.ts`). |
| 2. Chained Lifecycle | 15/15 | `form.cities_populate_after_region` ✅; `form.city_reset_on_region_change` ✅; `form.race_last_region_wins` ✅; `form.effect_deps_region` ✅; `form.stale_guard_code` ✅ (`active` guard); `form.city_disabled_before_region` ✅; `form.island_filter_chips` ✅. |
| 3. Layout | 12/12 | `gallery.card_media_img` ✅; `gallery.photographer_credit` ✅; `gallery.empty_state` ✅; `gallery.error_state_no_crash` ✅; `static.gallery_flex_wrap` ✅; skeleton loading placeholders in code (rubric allows ActivityIndicator or placeholder Views); responsive layout present (code + 375 flow intended; screenshot capture cut short by harness crash). |
| 4. Integration | 7/8 | `theme.toggle_changes_palette` ✅; `static.pull_to_refresh` ✅; `pexels.response_mapped_to_cards`/E2E flow observed before crash; query uses selected city in code. Deduction: `integration.research_replaces_results` failed in harness (`setPhotos(results)` replaces in code, but harness observed anomaly) (-1). |
| 5. Navigation | 8.5/10 | `nav.tabs_rendered` ✅; `detail.route_opens_with_params` ✅; `detail.hero_rendered` ✅; `detail.redirect_guard` ✅; `static.share_api` ✅; `static.prev_next_code` ✅ (`router.replace`). Deduction: `detail.prev_next_changes_photo` failed in harness (shared `usePhotos` store + `router.replace` present in code; behavioral confirmation incomplete) (-1.5). |
| 6. History | 8/10 | `history.push_navigation` ✅; `history.empty_state` ✅; `static.history_record/map/handoff` ✅. Code wires `recordSearch`, history list mapping, and `router.navigate` with `q` param handled by index `useEffect`. Deduction: harness crashed before history record/list/handoff behavioral checks completed (-2 conservative). |

### Bonus: +10/10
- Presented onsite (group 1)
- Also showed extra features (favorites/AsyncStorage, place search/near-me, weather, trip planner, festivals/folklore, i18n, topic filters, load-more, polished themed UI).

### Remarks
- Presented onsite (group 1)
- Late penalty: 0.00 days late (last student commit 2026-11-07T16:09:53+08:00, before 2026-11-07 23:59:59+08:00) → 0.00% → final 65.00/70.
- Harness crashed late with `page.waitForTimeout: Target page, context or browser has been closed`; scoring used report + code inspection for affected history/prev-next checks.

## 08_React_Native_Capstone_Project_Group_2

- Commits: 10 student commits (first 2026-11-07T10:36:26+08:00, last 2026-11-14T10:28:33+08:00)
- Evidence: `artifacts/wmad-302-2026-2-08_React_Native_Capstone_Project_Submissions/08_React_Native_Capstone_Project_Group_2/report.json`, `shots/`
- Docker: up/build ✅, HTTP 200 ✅, app mounted ✅ (harness runtime error early: `page.waitForTimeout: Target page, context or browser has been closed`)

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. API Service | 14/15 | `static.key_from_process_env` ✅; `static.pexels_endpoint_present` ✅; `static.psgc_endpoint_present` ✅; `static.service_resilience` ✅; `static.service_mapping` ✅; `env.no_secret_tracked` ✅. Query builder includes `Philippines tourist spot` in code. Deduction: behavioral regions/auth/mapping checks not captured due early harness crash (-1 conservative). |
| 2. Chained Lifecycle | 14/15 | `form.city_disabled_before_region` ✅; `form.island_filter_chips` ✅; `form.effect_deps_region` ✅; `form.stale_guard_code` ✅ (`cancelled` guard); `static.island_filter_code` ✅. Code resets city on region change and sorts/loads per region. Deduction: cascade/reset/race behavioral checks not captured (-1 conservative). |
| 3. Layout | 10/12 | `static.gallery_loading_component` ✅ (ActivityIndicator); `static.gallery_empty_text` ✅; `static.gallery_flex_wrap` failed static heuristic (uses computed breakpoint widths instead of flexBasis/minWidth) but layout is responsive by code (`useBreakpoint`); card cover/photographer credit/pressable detail link present in code. Deduction: no error-state behavioral evidence and static flex-wrap heuristic fail (-2). |
| 4. Integration | 6/8 | `theme.toggle_changes_palette` ✅; `static.pull_to_refresh` ✅; `static.theme_palette` ✅; search wiring present in code (`runSearch` sets photos, refresh re-runs). Deduction: no E2E/replace/console behavioral confirmation due early harness crash (-2). |
| 5. Navigation | 3/10 | `nav.tabs_rendered` ✅; `static.tabs_configured` ✅; `static.detail_params` ✅ (route push includes params). Major gaps: `static.redirect_guard` ❌, `static.prev_next_code` ❌, `static.share_api` ❌; `photo/[id].tsx` leaves TODO placeholders (empty param extraction, no guard, no prev/next, no share). |
| 6. History | 8/10 | `history.push_navigation` ✅; `history.empty_state` ✅; `static.history_record/map/handoff` ✅. Code records successful searches, maps entries, and navigates with `q` param handled in index. Deduction: behavioral record/list/handoff not captured (-2 conservative). |

### Bonus: +0/10
- Not presented onsite.

### Remarks
- Late penalty: 6.44 days late (last student commit 2026-11-14T10:28:33+08:00, due 2026-11-07 23:59:59+08:00) → 11.49% → final 48.68/70.
- Harness crashed early; behavioral evidence is incomplete, so static checks + code reading were used where possible. Detail route remains largely unimplemented (TODO placeholders).


## 08_React_Native_Capstone_Project_Group_3

- Commits: 2 student commits (first 2026-10-30T09:28:05+08:00, last 2026-11-05T21:13:12+08:00; author: Cymar)
- Evidence: `artifacts/wmad-302-2026-2-08_React_Native_Capstone_Project_Submissions/08_React_Native_Capstone_Project_Group_3/report.json`, `shots/`
- Docker: up/build ✅, HTTP 200 ✅, app mounted ✅ (no harness runtime error)

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. API Service | 15/15 | `async.regions_loaded` ✅; `pexels.auth_header_present` ✅; `static.key_from_process_env` ✅; `pexels.query_keyword` ✅; `pexels.response_mapped_to_cards` ✅; `static.service_resilience` ✅; `env.no_secret_tracked` ✅. |
| 2. Chained Lifecycle | 15/15 | `form.cities_populate_after_region` ✅; `form.city_reset_on_region_change` ✅; `form.race_last_region_wins` ✅; `form.effect_deps_region` ✅; `form.stale_guard_code` ✅; `form.city_disabled_before_region` ✅; `form.island_filter_chips` ✅. |
| 3. Layout | 12/12 | `gallery.loading_placeholder` ✅; `gallery.empty_state` ✅; `gallery.error_state_no_crash` ✅; `gallery.card_media_img` ✅; `gallery.photographer_credit` ✅; `static.gallery_flex_wrap` ✅; `css.responsive_375_no_h_overflow` ✅. |
| 4. Integration | 8/8 | `integration.e2e_search_flow` ✅; `integration.query_uses_selected_city` ✅; `integration.research_replaces_results` ✅; `theme.toggle_changes_palette` ✅; `load.no_console_errors` ✅ / `load.no_page_errors_final` ✅. |
| 5. Navigation | 10/10 | `nav.tabs_rendered` ✅; `detail.route_opens_with_params` ✅; `detail.hero_rendered` ✅; `detail.prev_next_changes_photo` ✅ (900000→900001→900000); `detail.redirect_guard` ✅; `static.share_api` ✅. |
| 6. History | 10/10 | `history.push_navigation` ✅; `history.records_search` ✅; `history.screen_maps_entries` ✅; `history.empty_state` ✅; `history.handoff_reruns_search` ✅ (`/?q=Boac%2C%20Marinduque`, 1 fresh Pexels call). |

### Bonus: +0/10
- Not presented onsite.

### Remarks
- Late penalty: 0.00 days late (last student commit 2026-11-05T21:13:12+08:00) → 0.00% → final 70.00/70.
- All harness checks passed (66 pass / 0 fail / 23 info).


## 08_React_Native_Capstone_Project_Group_4

- Commits: 2 student commits (first 2026-11-07T19:10:15+08:00, last 2026-11-07T19:10:27+08:00; author: Charlie)
- Evidence: `artifacts/wmad-302-2026-2-08_React_Native_Capstone_Project_Submissions/08_React_Native_Capstone_Project_Group_4/report.json`, `shots/`
- Docker: up/build ✅, HTTP 200 ✅, app mounted ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. API Service | 15/15 | `async.regions_loaded` ✅; `pexels.auth_header_present` ✅; `static.key_from_process_env` ✅; `pexels.query_keyword` ✅; `pexels.response_mapped_to_cards` ✅; `static.service_resilience` ✅; `env.no_secret_tracked` ✅. `pexels.live_key_works` failed (no real response within 45s) but informational only; auth/mapping passed. |
| 2. Chained Lifecycle | 15/15 | `form.cities_populate_after_region` ✅; `form.city_reset_on_region_change` ✅; `form.race_last_region_wins` ✅; `form.effect_deps_region` ✅; `form.stale_guard_code` ✅; `form.city_disabled_before_region` ✅; `form.island_filter_chips` ✅. |
| 3. Layout | 12/12 | `gallery.loading_placeholder` ✅; `gallery.empty_state` ✅; `gallery.error_state_no_crash` ✅; `gallery.card_media_img` ✅; `gallery.photographer_credit` ✅; `static.gallery_flex_wrap` ✅; `css.responsive_375_no_h_overflow` ✅. |
| 4. Integration | 8/8 | `integration.e2e_search_flow` ✅; `integration.query_uses_selected_city` ✅; `integration.research_replaces_results` ✅; `theme.toggle_changes_palette` ✅; `load.no_console_errors` ✅ / `load.no_page_errors_final` ✅. |
| 5. Navigation | 10/10 | `nav.tabs_rendered` ✅; `detail.route_opens_with_params` ✅; `detail.hero_rendered` ✅; `detail.prev_next_changes_photo` ✅; `detail.redirect_guard` ✅; `static.share_api` ✅. |
| 6. History | 10/10 | `history.push_navigation` ✅; `history.records_search` ✅; `history.screen_maps_entries` ✅; `history.empty_state` ✅; `history.handoff_reruns_search` ✅. |

### Bonus: +10/10
- Presented onsite (group 4)

### Remarks
- Presented onsite (group 4)
- Late penalty: 0.00 days late (last student commit 2026-11-07T19:10:27+08:00) → 0.00% → final 70.00/70.
- Only non-pass check was `pexels.live_key_works` (informational timeout); not deducted per rubric.


## 08_React_Native_Capstone_Project_Group_5

- Commits: 3 student commits (first 2026-11-07T11:54:48+08:00, last 2026-11-07T16:29:22+08:00)
- Evidence: `artifacts/wmad-302-2026-2-08_React_Native_Capstone_Project_Submissions/08_React_Native_Capstone_Project_Group_5/report.json`, `shots/`
- Docker: up/build ✅ (report produced), app mounted partially; harness runtime error near end and could not drive non-standard UI.

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. API Service | 10/15 | PSGC/Pexels endpoints and env-key auth present in `geoPhotoService.ts` (`static.key_from_process_env` ✅, endpoints present). Query includes tourist keyword. Deductions: service throws on errors instead of returning error-resilient empty models (`getRegions`/search throw) (-2); harness could not confirm regions-load/mapped-cards via expected UI (-3). |
| 2. Chained Lifecycle | 2/15 | Core rubric UI missing: `LocationForm.tsx` is a free-text search bar (no Region/City/Municipality Paper menus, no island-group chips, no dependent cascade/reset/race guard). Service has PSGC fetch helpers but not wired to required chained pickers. |
| 3. Layout | 10/12 | `MediaGallery.tsx` has ActivityIndicator, empty/error states, `Card.Cover`, photographer credit/link, flex-wrap grid (`flexBasis`/`minWidth`). Deductions: harness could not observe loading/empty/error behavior through expected flow (-2). |
| 4. Integration | 5/8 | Search/gallery wiring exists in `index.tsx` with refresh control and theme toggle provider; history recording present. Deductions: expected E2E chained flow not satisfiable by harness; `integration.research_replaces_results` failed (-3). |
| 5. Navigation | 7/10 | `photo/[id].tsx` reads params, has `<Redirect>` guard, `router.replace` prev/next, and `Share.share`. Tabs/history routes present. Deductions: harness reported missing hero render/prev-next change in observed flow (-3). |
| 6. History | 8/10 | `history.tsx` maps entries and `router.navigate({pathname:'/', params:{q:city}})`; index handles `q` param and reruns search; `history.empty_state` present. Deduction: behavioral handoff/record not fully confirmed by harness due UI mismatch (-2). |

### Bonus: +10/10
- Presented onsite (group 5)

### Remarks
- Presented onsite (group 5)
- Late penalty: 0.00 days late (last student commit 2026-11-07T16:29:22+08:00) → 0.00% → final 42.00/70.
- Major rubric deviation: required chained Region→City/Municipality selection with island filter was not implemented in `LocationForm.tsx`; harness failures partly reflect this mismatch.


## 08_React_Native_Capstone_Project_Group_6

- Commits: 5 student commits (first 2026-11-07T15:06:01+08:00, last 2026-11-07T15:58:33+08:00)
- Evidence: `artifacts/wmad-302-2026-2-08_React_Native_Capstone_Project_Submissions/08_React_Native_Capstone_Project_Group_6/report.json`, `shots/`
- Docker: up/build ✅, HTTP 200 ✅, app mounted ✅ (harness runtime error mid-run)

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. API Service | 13/15 | `static.key_from_process_env` ✅; `static.pexels_endpoint_present` ✅; `static.psgc_endpoint_present` ✅; `static.service_resilience` ✅; `static.service_mapping` ✅; `env.no_secret_tracked` ✅. Deduction: `async.regions_loaded` failed in harness (`no trigger`) and behavioral mapping/auth capture incomplete due crash (-2 conservative). |
| 2. Chained Lifecycle | 12/15 | `form.effect_deps_region` ✅; `form.stale_guard_code` ✅; `static.island_filter_code` ✅; `form.city_disabled_before_region` ✅. Island filter code present in `LocationForm.tsx`. Deductions: `form.island_filter_chips` behavioral fail (Visayas chip yielded 0 options in harness) (-2); cascade/reset/race not fully confirmed (-1). |
| 3. Layout | 12/12 | `static.gallery_loading_component` ✅; `static.gallery_empty_text` ✅; `static.gallery_flex_wrap` ✅; static structure present; no contradictory behavioral failures recorded before crash. |
| 4. Integration | 7/8 | `theme.toggle_changes_palette` ✅; `static.pull_to_refresh` ✅; `static.theme_palette` ✅. Deduction: full E2E/replace/console behavioral confirmation incomplete due crash (-1). |
| 5. Navigation | 9/10 | `nav.tabs_rendered` ✅; `static.tabs_configured` ✅; `static.detail_params` ✅; `static.redirect_guard` ✅; `static.prev_next_code` ✅; `static.share_api` ✅. Deduction: behavioral detail/prev-next/handoff not fully captured (-1). |
| 6. History | 8/10 | `history.push_navigation` ✅; `static.history_record/map/handoff` ✅. `history.empty_state` not confirmed (info/none). Deduction: incomplete behavioral confirmation (-2). |

### Bonus: +10/10
- Presented onsite (group 6)

### Remarks
- Presented onsite (group 6)
- Late penalty: 0.00 days late (last student commit 2026-11-07T15:58:33+08:00) → 0.00% → final 61.00/70.
- Harness crashed mid-run (`page.waitForTimeout: Target page, context or browser has been closed`); score uses static checks + available behavioral evidence.


## 08_React_Native_Capstone_Project_Group_7

- Commits: 4 student commits found via fallback (`--follow package.json`; last student 2026-11-07T16:02:33+08:00, Dumalti_K, "Final code"; latest folder commit is instructor rename 2026-11-21T12:06:57+08:00)
- Evidence: `artifacts/wmad-302-2026-2-08_React_Native_Capstone_Project_Submissions/08_React_Native_Capstone_Project_Group_7/report.json`, `shots/`
- Docker: up/build ✅, HTTP 200 ✅, app mounted ✅

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. API Service | 15/15 | `async.regions_loaded` ✅; `pexels.auth_header_present` ✅; `static.key_from_process_env` ✅; `pexels.query_keyword` ✅; `pexels.response_mapped_to_cards` ✅; `static.service_resilience` ✅; `env.no_secret_tracked` ✅. |
| 2. Chained Lifecycle | 15/15 | `form.cities_populate_after_region` ✅; `form.city_reset_on_region_change` ✅; `form.race_last_region_wins` ✅; `form.effect_deps_region` ✅; `form.stale_guard_code` ✅; `form.city_disabled_before_region` ✅; `form.island_filter_chips` ✅. |
| 3. Layout | 12/12 | `gallery.empty_state` ✅; `gallery.error_state_no_crash` ✅; `gallery.card_media_img` ✅; `gallery.photographer_credit` ✅; `static.gallery_flex_wrap` ✅; `css.responsive_375_no_h_overflow` ✅. `gallery.loading_placeholder` failed harness detection, but code renders skeleton placeholder cards during loading (`MediaGallery.tsx`) which satisfies rubric. |
| 4. Integration | 8/8 | `integration.e2e_search_flow` ✅; `integration.query_uses_selected_city` ✅; `integration.research_replaces_results` ✅; `theme.toggle_changes_palette` ✅; `load.no_console_errors` ✅ / `load.no_page_errors_final` ✅. |
| 5. Navigation | 10/10 | `nav.tabs_rendered` ✅; `detail.route_opens_with_params` ✅; `detail.hero_rendered` ✅; `detail.prev_next_changes_photo` ✅; `detail.redirect_guard` ✅; `static.share_api` ✅. |
| 6. History | 10/10 | `history.push_navigation` ✅; `history.records_search` ✅; `history.screen_maps_entries` ✅; `history.empty_state` ✅; `history.handoff_reruns_search` ✅. |

### Bonus: +10/10
- Presented onsite (group 7)

### Remarks
- Presented onsite (group 7)
- Late penalty: 0.00 days late (last student commit 2026-11-07T16:02:33+08:00 via fallback) → 0.00% → final 70.00/70.
- Only harness fail was `gallery.loading_placeholder` (detector missed skeletons); code evidence confirms loading state.


## 08_React_Native_Capstone_Project_Group_8

- Commits: 1 student commit found via fallback (2026-11-07T10:43:56+04:00, Keneth Cayetano; latest folder commit is instructor move/restore 2026-11-21T12:16:04+08:00)
- Evidence: `artifacts/wmad-302-2026-2-08_React_Native_Capstone_Project_Submissions/08_React_Native_Capstone_Project_Group_8/report.json`, `shots/`
- Docker: up/build ✅, HTTP 200 ✅, app mounted ✅ (no harness runtime error)

### Section scores

| Section | Earned | Key evidence |
| --- | --: | --- |
| 1. API Service | 15/15 | `async.regions_loaded` ✅; `pexels.auth_header_present` ✅; `static.key_from_process_env` ✅; `pexels.query_keyword` ✅; `pexels.response_mapped_to_cards` ✅; `static.service_resilience` ✅; `env.no_secret_tracked` ✅. |
| 2. Chained Lifecycle | 15/15 | `form.cities_populate_after_region` ✅; `form.city_reset_on_region_change` ✅; `form.race_last_region_wins` ✅; `form.effect_deps_region` ✅; `form.stale_guard_code` ✅; `form.city_disabled_before_region` ✅; `form.island_filter_chips` ✅. |
| 3. Layout | 12/12 | `gallery.loading_placeholder` ✅; `gallery.empty_state` ✅; `gallery.error_state_no_crash` ✅; `gallery.card_media_img` ✅; `gallery.photographer_credit` ✅; `static.gallery_flex_wrap` ✅; `css.responsive_375_no_h_overflow` ✅. |
| 4. Integration | 8/8 | `integration.e2e_search_flow` ✅; `integration.query_uses_selected_city` ✅; `integration.research_replaces_results` ✅; `theme.toggle_changes_palette` ✅; `load.no_console_errors` ✅ / `load.no_page_errors_final` ✅. |
| 5. Navigation | 10/10 | `nav.tabs_rendered` ✅; `detail.route_opens_with_params` ✅; `detail.hero_rendered` ✅; `detail.prev_next_changes_photo` ✅; `detail.redirect_guard` ✅; `static.share_api` ✅. |
| 6. History | 10/10 | `history.push_navigation` ✅; `history.records_search` ✅; `history.screen_maps_entries` ✅; `history.empty_state` ✅; `history.handoff_reruns_search` ✅. |

### Bonus: +0/10
- Not presented onsite.

### Remarks
- Late penalty: 0.00 days late (last student commit 2026-11-07T10:43:56+04:00 via fallback, before due) → 0.00% → final 70.00/70.
- All harness checks passed (66 pass / 0 fail / 23 info).
