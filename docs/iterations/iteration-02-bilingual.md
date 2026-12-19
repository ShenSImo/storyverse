# StoryVerse — Iteration 2: English / 中文

| | |
| --- | --- |
| Status | Done |
| Commits | `45fa8a4` language toggle · `fff6bc0` Chinese typography · this iteration's test + docs commit |
| Previous | Iteration 1 — the initial demo built from `STORYVERSE_DEMO.md` (gateway, world map, characters, relationship graph, Stands, timeline, search) |

## Objective

Let a Chinese-speaking visitor use the whole demo in Simplified Chinese, switching at any time from a control in
the top-right corner, without losing their place, and protect the result with automated tests.

## Current Problems

Before this iteration:

- Every interface string was hard-coded English inside components.
- The JoJo dataset existed only in English, so even a translated interface would show English names and descriptions.
- Serif display headings and small uppercase labels were tuned for Latin text only.
- There were no automated tests: every check was a manual pass in the browser.

## New Features

- **Language switch (EN / 中文)** in the top-right of the gateway, every universe page, the "coming soon" and
  "universe not found" screens, and the 404 page.
- **Full Chinese interface**: navigation, filters, panels, empty/error/loading states, search, map controls,
  and screen-reader labels.
- **Chinese universe content**: all 15 characters, 14 Stands, 7 locations, 13 events, every labelled relationship,
  map title, caption and sea/region labels, facet names and metadata labels.
- **Original names kept**: translated records keep the English name (`altName`), shown under the Chinese title in
  detail panels.
- **Bilingual search**: the command palette and list searches match both the translated and the original name.
- **Remembered choice**: the language is saved in `localStorage` and defaults to the browser language on first visit.

## Improvements

- Chinese headings are no longer faux-italicised, and small tracked labels are spaced tighter in Chinese.
- Badges and filter chips never break mid-word. Chinese can break between any two characters, which had split
  the "示意" badge onto two lines.
- Chinese paragraphs use strict line breaking (no line starts with 。or ，) and `text-wrap: pretty`.
- CJK font fallbacks are in place (PingFang SC / Noto Sans SC / Microsoft YaHei; Songti SC / Noto Serif SC).
- `<html lang>` and the tab title follow the selected language.
- Monograms in glyphs and graph nodes use the original Latin name, so they stay "JK" instead of a single Han character.
- The relationship graph sizes its edge labels for CJK glyph width.

## Technical Requirements

- **`src/i18n/`**: typed dictionaries (`strings/en.ts`, `strings/zh.ts`) with `{var}` interpolation or function
  entries, a persisted zustand locale store, `useT()`, and the `LanguageToggle` component. `zh` is typed against
  the English keys, so a missing key is a compile error.
- **Per-universe translation overlay**: `UniverseData.translations.zh` (`jojo-part-3/i18n/zh.ts`) patches text
  fields only. IDs, links, coordinates and ordering always come from the base data. Relationships are keyed
  `"sourceId>targetId>type"` so the overlay survives re-ordering.
- **`utils/localize.ts`**: `localizeUniverse(data, locale)` merges the overlay and sets `altName`.
  `UniverseProvider` caches the raw data once and memoises `buildUniverseIndex(localizeUniverse(raw, locale))`
  per locale, so switching is instant and needs no reload.
- **Catalog i18n**: `localizedCatalogEntry` translates gateway cards.
- **Test stack**: Vitest 5 + jsdom + Testing Library. Use `npm test` to run once or `npm run test:watch` to watch.
  Pages that suspend on `use(promise)` are rendered inside an awaited `act`.

## User Experience Requirements

- The switch is always in the same top-right place, shows the active language, and announces itself
  (`aria-pressed`, a labelled group, a `lang` attribute on each option).
- Switching keeps the current page and selection, because the URL is unchanged. Only facet filters reset,
  because their values are language-specific text.
- Nothing in the dataset is invented for the translation. Chinese descriptions summarise the same canon facts, and
  canon/derived/illustrative badges and evidence notes are translated, not dropped.
- English users see no change.

## Acceptance Criteria

| # | Criterion | Result |
| --- | --- | --- |
| 1 | A language switch is visible top-right on every screen, desktop and mobile | ✅ gateway, universe header, coming-soon, unknown universe, 404 (the 404 switch was added during this iteration's regression) |
| 2 | Switching translates the interface and data with no reload and keeps the current page | ✅ verified in browser and by `routes.test.tsx` |
| 3 | No untranslated UI text remains in Chinese mode | ✅ browser sweep of every page found only proper names (DIO, StoryVerse, JoJo) and the shown original names |
| 4 | Every key in `en` exists in `zh` with the same placeholders | ✅ compile-time typing + `i18n.test.ts` |
| 5 | Every entity, location, event, relationship and map label in JoJo has a Chinese translation, and the overlay references no unknown IDs | ✅ `data.test.ts` |
| 6 | Search finds records by Chinese or original English name in either language | ✅ "法皇" → 法皇之绿, "polnareff" → 让·皮埃尔·波鲁那雷夫, "承太郎" → 空条承太郎 (plus `search.test.ts`) |
| 7 | The choice persists across visits and `<html lang>` follows it | ✅ |
| 8 | Chinese typography: no faux italic, no badge wrapping, no horizontal overflow at 375 px | ✅ |
| 9 | `npm test` and `npm run build` pass | ✅ 52/52 tests, three consecutive runs; build passes |

## Regression Testing

**Automated**: `npm test` gives 6 files and 52 tests passing in about 1.2 s. It was stable across three consecutive runs.

| File | Tests | Covers |
| --- | --- | --- |
| `src/app/routes.test.tsx` | 22 | Every page renders in `en` and `zh` with the switch present; a character profile shows its Stand; not-found character, unknown universe and 404 states; switching language and persistence; facet reset on switch |
| `src/data/universes/jojo-part-3/data.test.ts` | 12 | Unique IDs; relationships, events, locations and route reference real records; one user per Stand; no numeric power stats; Chinese overlay completeness and validity |
| `src/utils/localize.test.ts` | 6 | Translation and `altName`; no mutation of base data; IDs/links/order preserved; selectors return translated records |
| `src/i18n/i18n.test.ts` | 5 | Key parity, no empty strings, placeholder parity, interpolation, function entries |
| `src/utils/search.test.ts` | 4 | Case/accent/apostrophe folding, multi-word, CJK substrings, empty query |
| `src/features/relationships/forceLayout.test.ts` | 3 | Deterministic layout, nodes inside the frame and not overlapping, empty graph |

**Manual, in-browser** (desktop 1440×900 and mobile 375×812, both languages):

| Journey step | EN | 中文 |
| --- | --- | --- |
| Gateway → Explore → map loads, camera fits | ✅ | ✅ |
| Click Cairo marker → location panel (events, characters, along the route) | ✅ | ✅ |
| Location → character (DIO) → "View in graph" focuses the node | ✅ | ✅¹ |
| Hide "Enemies" filter → list view drops 36 → 24 rows; re-enable restores 36 | ✅ | ✅¹ |
| Stands → Hermit Purple → "Profile" opens Joseph Joestar | ✅ | ✅¹ |
| Timeline → final battle → "Previous" steps to the prior event | ✅ | ✅¹ |
| ⌘K search → result → Enter opens the record; no-match message | ✅ | ✅² |
| Unknown character / unknown universe / coming-soon / 404 | ✅ | ✅ |
| Mobile: bottom tab bar, bottom-sheet panels, switch fits, no horizontal overflow | ✅ | ✅ |
| Browser console errors | none | none |

¹ Clicked through in English. In Chinese these pages were checked for rendering and complete translation, by the
automated page tests and a browser text sweep of every page. The interaction code is the same in both languages.
² In Chinese: "法皇" lists 法皇之绿, the no-match message is translated, and the character list search finds
"polnareff" and "承太郎". Enter-to-open was exercised in English.

## Final Deliverables

- **Implemented functionality**: EN / 中文 switch, Chinese interface and JoJo content, bilingual search,
  CJK typography, and a switch on the 404 page.
- **Updated documentation**: this file, `docs/iterations/TEMPLATE.md`, and the README (language switch, tests,
  i18n architecture, how to add a language).
- **Working application**: `npm run dev`, also pushed to `main`.
- **Test results**: see Regression Testing above.
- **Known limitations**: see below.

## Known Limitations

- The Chinese translations were written by an AI and have not been reviewed by a native editor. Character and
  Stand names follow common fan translations, and other editions use different names.
- Only Simplified Chinese is available, and only the JoJo universe has data. One Piece and Dune have translated
  gateway cards but no content.
- The language is not part of the URL. A shared link opens in the recipient's saved or browser language.
- Search has no pinyin matching. "chengtailang" does not find 空条承太郎.
- Monograms stay Latin initials in both languages.
- No CJK web font is bundled. Chinese text uses the system's fonts, so it looks slightly different on macOS,
  Windows and Linux.
- Automated tests check behaviour and text, not visual layout. Layout was verified by hand at two viewport sizes.
