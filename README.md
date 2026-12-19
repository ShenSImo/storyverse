# StoryVerse — Demo 0.1

**Enter the story. Discover the connections.**

StoryVerse turns fictional universes into explorable worlds. This demo uses
*JoJo's Bizarre Adventure — Part 3: Stardust Crusaders* to validate the experience:
a stylized 2.5D world map, character profiles, a relationship graph, a Stand
explorer and an event timeline, all linked to one another, in **English or Simplified Chinese (中文)**.

> Unofficial fan exploration concept. All referenced fictional properties belong to
> their respective rights holders. No artwork, frames or dialogue from the work are included.

**Live demo:** https://shensimo.github.io/storyverse/

## Run it

Requires Node 20+ (tested with Node 26, npm 11).

```bash
cd storyverse
npm install
npm run dev          # http://localhost:5173
```

Other scripts:

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run build`     | Type-checks (`tsc -b`) and builds to `dist/` |
| `npm run typecheck` | Type-check only                              |
| `npm test`          | Runs the Vitest suite once (jsdom)           |
| `npm run test:watch`| Runs the tests in watch mode                 |
| `npm run preview`   | Serves the production build locally          |

## The demo journey

1. `/` — Universe Gateway. Enter **JoJo's Bizarre Adventure** (One Piece and Dune are shown as *coming soon*).
2. `/universe/jojo-part-3` — World Map. Drag to pan, scroll/pinch or use +/− to zoom, ↺ to reset. Click a marker
   or a stop in the route strip; the camera glides to it and the location panel opens.
3. From a location, open a character → `/characters/:id` shows their Stand, relationships, events and places.
4. **View in graph** → `/relationships?focus=:id`. Click nodes (or Tab + Enter), filter relationship types, or switch to the list view.
5. **Stands** → `/abilities/:id` links each Stand to its user. **Timeline** → `/timeline/:eventId` steps through events.
6. **World Map** (or the universe name in the header) always returns to the map, with the previous camera restored.

Press **⌘K / Ctrl+K** or **/** anywhere in a universe for global search.

### Language: EN / 中文

The **EN / 中文** switch in the top-right corner of every screen translates the whole interface *and* the
universe data (names, descriptions, map labels, relationship labels, evidence notes). The current page and
selection are kept; only list facet filters reset. The choice is remembered, and first-time visitors get
Chinese if their browser language is Chinese. Translated records show the original English name underneath,
and search matches either name.

## What is real, what is illustrative

Every record carries a `canonStatus`, shown as a badge with a glyph and text (never colour alone):

- **◆ Canon** — stated in the source work, summarised in our own words.
- **◇ Derived** — a simplification of canon (e.g. several events grouped under one map marker; the in-flight attack pinned to Hong Kong).
- **○ Illustrative** — demo/sample content: the map geometry and marker positions, the timeline's ordering,
  the Singapore event summary, and one sample relationship (Avdol ↔ Iggy).

Every relationship has an `evidenceNote`. No numeric power stats or rankings are included. Portraits are
generated abstract emblems, labelled as placeholders.

## Architecture

```
src/
  app/                 App, routes, 404
  components/
    layout/            UniverseLayout — loads a universe, header, mobile tab bar, error/loading states
    navigation/        Brand, module links (derived from universe data)
    panels/            ContextPanel (side column / overlay on desktop, bottom sheet on mobile)
    shared/            Badges, glyphs, chips, icons, empty/error/loading states
  features/
    gateway/           Universe gateway + enter transition
    universe/          UniverseProvider: lazy-load + index a universe, `useUniverse()`
    world-map/         MapCanvas (pan/zoom camera over a CSS-3D tilted plane), MapArt (pure SVG), panels
    characters/        Character explorer + profile
    relationships/     Force-directed graph (no graph library), list view, shared ConnectionList
    stands/            Ability explorer (labels come from universe vocabulary, e.g. "Stand")
    timeline/          Ordered event list, scrubber, event detail
    search/            Command palette
  i18n/                Locale store, useT(), EN/中文 dictionaries (strings/), LanguageToggle
  data/
    types/             Domain types (Universe, Entity, Relationship, Location, StoryEvent, MapDefinition…)
    universes/         Catalog + one folder per universe (data only, plus an i18n/ translation overlay)
  state/               Zustand store: filters, queries, search open, per-universe map camera
  utils/               Universe index/selectors, localize, route builder, search, media query
  test/                Vitest setup (jsdom stubs)
docs/iterations/       Iteration template and write-ups
```

Key decisions:

- **Data is separate from UI.** Components read through `useUniverse()` and the `UniverseIndex` selectors
  (`connectionsOf`, `abilityOf`, `eventsFor`…), never raw JoJo strings. Universe-specific words such as
  "Stand" come from `universe.vocabulary`.
- **Selection lives in the URL** (`?loc=`, `/characters/:id`, `?focus=`, `/timeline/:id`) so views are linkable
  and Back works. Zustand holds UI state that should survive navigation (filters, searches, map camera).
- **No backend, no fake API.** Each universe's data is a dynamically imported module, so it loads as its own chunk
  — which is also what drives the real loading and error states.
- **SVG/CSS over WebGL.** The map is an SVG illustration on a CSS-3D tilted plane with upright markers; it is
  crisper, lighter and more reliable than a Three.js scene for this purpose.

- **Translations are an overlay, not a fork.** Interface text lives in `src/i18n/strings/{en,zh}.ts`; `zh` is typed
  against the English keys, so a missing string fails the type-check. Universe text lives in
  `data/universes/<slug>/i18n/<locale>.ts` as a `UniverseTranslation` that patches *text fields only*; ids, links,
  coordinates and ordering always come from the base data. `utils/localize.ts` merges it (keeping the original
  name as `altName`), and `UniverseProvider` re-indexes per locale, so switching needs no reload.

### Adding a universe

1. Create `src/data/universes/<slug>/` exporting a `UniverseData` (see `jojo-part-3/index.ts`).
2. Add an entry with `status: "available"` and a `load` function to `src/data/universes/index.ts`.
3. Optional: add `i18n/zh.ts` (a `UniverseTranslation`) and wire it as `translations: { zh }`, plus `i18n.zh` on the
   catalog entry. `data.test.ts` in `jojo-part-3/` shows the integrity and coverage checks worth copying.

### Adding a language

1. Add the code to `Locale` in `src/data/types/index.ts` and an entry to `LOCALES` in `src/i18n/index.ts`.
2. Create `src/i18n/strings/<code>.ts` typed as `Record<keyof typeof en, Entry>` and register it in `dictionaries`.
3. Add a universe overlay (`data/universes/<slug>/i18n/<code>.ts`) and catalog `i18n.<code>` text.
4. Run `npm test`: the key-parity and overlay-coverage tests point at anything missing.

## Tests

`npm test` runs 52 tests in about a second: dictionary parity, dataset integrity and translation coverage,
localization, search, graph layout, and a page-by-page smoke test of every route in both languages (including
the language switch itself). See `docs/iterations/iteration-02-bilingual.md` for the latest results.

## Accessibility & responsiveness

Keyboard-reachable controls with visible focus rings; the map viewport accepts arrow keys / + / − / 0, markers
are buttons; graph nodes are focusable; the relationship list view is the text alternative to the graph;
relationship types use line style + glyph + label. Panels become bottom sheets and navigation moves to a bottom
tab bar below 1024px. `prefers-reduced-motion` disables animations and the enter transition.

## Known limitations

- Dataset is intentionally small (15 characters, 14 Stands, 7 locations, 13 events) and covers only Part 3.
- Map coastlines are hand-drawn abstractions; route bends are illustrative.
- Graph layout is computed once per dataset; nodes cannot be dragged and the graph does not pan/zoom.
- Automated tests cover behaviour and text, not visual layout; layout is verified manually in the browser
  (desktop 1440×900 and mobile 375×812).
- Chinese is Simplified only, AI-translated and not yet reviewed by a native editor. The language is not in the
  URL, search has no pinyin matching, and Chinese text relies on system CJK fonts.
- Deep links on GitHub Pages load through `404.html` (a copy of `index.html`), so the first response for a
  deep link has HTTP status 404 even though the page renders normally. Search engines may not index deep links.

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): install, `npm test`,
build with `BASE_PATH=/storyverse/`, copy `index.html` to `404.html` for client-side routes, and publish
`dist/` to GitHub Pages. Local builds keep the root base path.
