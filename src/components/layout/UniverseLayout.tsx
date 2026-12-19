import { Suspense, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation, useParams } from "react-router-dom";
import { findCatalogEntry } from "../../data/universes";
import type { UniverseCatalogEntry } from "../../data/types";
import { useExplorerStore } from "../../state/explorerStore";
import { UniverseProvider, forgetUniverse, useUniverse } from "../../features/universe/UniverseContext";
import { CommandPalette } from "../../features/search/CommandPalette";
import { ErrorBoundary } from "../shared/ErrorBoundary";
import { EmptyState, ErrorState, LoadingState } from "../shared/States";
import { Icon } from "../shared/Icon";
import { Brand, DISCLAIMER } from "../navigation/Brand";
import { moduleLinks } from "../navigation/modules";
import { paths } from "../../utils/paths";

/** Route element for /universe/:slug/* — resolves, loads and frames a universe. */
export function UniverseLayout() {
  const { slug } = useParams();
  const entry = findCatalogEntry(slug);
  const [attempt, setAttempt] = useState(0);
  const setActiveUniverse = useExplorerStore((s) => s.setActiveUniverse);

  useEffect(() => {
    setActiveUniverse(entry?.status === "available" ? entry.slug : null);
  }, [entry, setActiveUniverse]);

  if (!entry) {
    return (
      <BareShell>
        <ErrorState
          title="Universe not found"
          action={
            <Link to="/" className="btn-primary mt-2">
              Back to the gateway
            </Link>
          }
        >
          There is no universe at <code className="text-ink">/{slug}</code>.
        </ErrorState>
      </BareShell>
    );
  }

  if (entry.status === "coming_soon") {
    return (
      <BareShell>
        <EmptyState
          icon="lock"
          title={`${entry.title} is coming soon`}
          action={
            <Link to="/" className="btn-primary mt-2">
              Choose another universe
            </Link>
          }
        >
          This universe hasn't been curated yet. JoJo's Bizarre Adventure — Stardust Crusaders is open to explore today.
        </EmptyState>
      </BareShell>
    );
  }

  return (
    <ErrorBoundary
      key={attempt}
      fallback={() => (
        <BareShell>
          <ErrorState
            title="This universe failed to load"
            action={
              <div className="mt-2 flex gap-3">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    forgetUniverse(entry.slug);
                    setAttempt((a) => a + 1);
                  }}
                >
                  Try again
                </button>
                <Link to="/" className="btn-ghost">
                  Back to the gateway
                </Link>
              </div>
            }
          >
            The data module could not be read. Check the dev server console for details.
          </ErrorState>
        </BareShell>
      )}
    >
      <Suspense
        fallback={
          <BareShell entry={entry}>
            <LoadingState />
          </BareShell>
        }
      >
        <UniverseProvider entry={entry}>
          <UniverseChrome />
        </UniverseProvider>
      </Suspense>
    </ErrorBoundary>
  );
}

function BareShell({ children, entry }: { children: ReactNode; entry?: UniverseCatalogEntry }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex h-16 items-center gap-4 border-b border-line px-5">
        <Brand />
        {entry && <span className="text-sm text-muted">{entry.title}</span>}
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}

function UniverseChrome() {
  const { slug, index } = useUniverse();
  const { universe } = index;
  const links = moduleLinks(universe);
  const setSearchOpen = useExplorerStore((s) => s.setSearchOpen);
  const location = useLocation();
  const moduleKey = location.pathname.split("/")[3] ?? "map";

  useEffect(() => {
    document.title = `${universe.subtitle} — StoryVerse`;
    return () => {
      document.title = "StoryVerse";
    };
  }, [universe.subtitle]);

  const themeVars = { "--u-primary": universe.theme.primary, "--u-accent": universe.theme.accent } as CSSProperties;

  return (
    <div className="flex h-dvh flex-col overflow-hidden" style={themeVars}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-gold focus:px-3 focus:py-1.5 focus:text-midnight">
        Skip to content
      </a>
      <header className="relative z-40 flex h-16 shrink-0 items-center gap-3 border-b border-line bg-midnight/90 px-4 backdrop-blur md:gap-5 md:px-5">
        <span className="hidden sm:block">
          <Brand />
        </span>
        <span className="sm:hidden">
          <Brand compact />
        </span>
        <span className="hidden h-6 w-px bg-line md:block" aria-hidden="true" />
        <Link
          to={paths.map(slug)}
          className="flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-1 hover:bg-white/5"
          title="Current universe — return to the world map"
        >
          <span className="size-2.5 shrink-0 rotate-45 border border-[var(--u-accent)] bg-[var(--u-primary)]" aria-hidden="true" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[13px] font-medium text-ink">{universe.title}</span>
            <span className="block truncate text-[11px] text-muted">{universe.subtitle}</span>
          </span>
        </Link>

        <nav aria-label="Universe modules" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-surface-1/80 p-1">
            {links.map((l) => (
              <li key={l.id}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                      isActive ? "bg-gold text-midnight" : "text-muted hover:bg-white/5 hover:text-ink"
                    }`
                  }
                >
                  <Icon name={l.icon} size={15} />
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="ml-auto flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-ink lg:ml-0"
          aria-label="Search this universe"
        >
          <Icon name="search" size={16} />
          <span className="hidden md:inline">Search</span>
          <kbd className="hidden rounded border border-line px-1.5 text-[10px] text-faint md:inline">⌘K</kbd>
        </button>
      </header>

      <main id="main" className="relative min-h-0 flex-1 pb-16 lg:pb-0">
        <ErrorBoundary
          key={location.pathname}
          fallback={() => (
            <ErrorState
              title="Something went wrong in this view"
              action={
                <Link to={paths.map(slug)} className="btn-primary mt-2">
                  Return to the world map
                </Link>
              }
            >
              The rest of the universe is still available.
            </ErrorState>
          )}
        >
          <div key={moduleKey} className="h-full animate-fade-in">
            <Outlet />
          </div>
        </ErrorBoundary>
      </main>

      <footer className="hidden h-7 shrink-0 items-center justify-between gap-6 border-t border-line px-5 text-[10.5px] text-faint lg:flex">
        <span className="truncate">{DISCLAIMER}</span>
        <span className="shrink-0">Demo 0.1 · curated sample data</span>
      </footer>

      {/* Mobile / tablet module bar */}
      <nav aria-label="Universe modules" className="fixed inset-x-0 bottom-0 z-40 h-16 border-t border-line bg-midnight/95 backdrop-blur lg:hidden">
        <ul className="grid h-full grid-cols-5">
          {links.map((l) => (
            <li key={l.id}>
              <NavLink
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `flex h-full flex-col items-center justify-center gap-1 text-[10.5px] ${isActive ? "text-gold" : "text-muted"}`
                }
              >
                <Icon name={l.icon} size={19} />
                <span className="max-w-full truncate px-1">{l.label === "World Map" ? "Map" : l.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <CommandPalette />
    </div>
  );
}
