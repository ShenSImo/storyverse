import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { catalog, localizedCatalogEntry } from "../../data/universes";
import type { UniverseCatalogEntry } from "../../data/types";
import { Brand } from "../../components/navigation/Brand";
import { Icon } from "../../components/shared/Icon";
import { loadUniverse } from "../universe/UniverseContext";
import { paths } from "../../utils/paths";
import { Starfield } from "./Starfield";
import { useLocale, useT } from "../../i18n";
import { LanguageToggle } from "../../i18n/LanguageToggle";

const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export function GatewayPage() {
  const navigate = useNavigate();
  const [entering, setEntering] = useState<UniverseCatalogEntry | null>(null);
  const t = useT();
  const locale = useLocale();
  const entries = catalog.map((u) => localizedCatalogEntry(u, locale));
  const featured = entries.filter((u) => u.status === "available");
  const upcoming = entries.filter((u) => u.status === "coming_soon");

  useEffect(() => {
    document.title = `StoryVerse — ${t("gateway.headline1").replace(/[.。]$/, "")}`;
  }, [t]);

  const enter = (u: UniverseCatalogEntry) => {
    if (entering) return;
    void loadUniverse(u).catch(() => undefined); // warm the data chunk during the transition
    if (prefersReducedMotion()) return navigate(paths.universe(u.slug));
    setEntering(u);
    window.setTimeout(() => navigate(paths.universe(u.slug)), 650);
  };

  return (
    <div className="relative min-h-dvh overflow-hidden bg-midnight">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_10%,rgba(58,47,87,0.75),transparent_60%),radial-gradient(ellipse_60%_50%_at_10%_90%,rgba(41,33,61,0.8),transparent_60%)]" />
        <Starfield />
        <div className="grain absolute inset-0 opacity-60" />
      </div>

      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-5 md:px-8">
        <header className="flex h-20 items-center justify-between gap-4">
          <Brand />
          <div className="flex items-center gap-4">
            <span className="hidden text-xs tracking-wide text-faint sm:block">{t("gateway.badge")}</span>
            <LanguageToggle />
          </div>
        </header>

        <section className="pt-10 pb-12 md:pt-20 md:pb-16">
          <p className="eyebrow animate-fade-up">StoryVerse</p>
          <h1 className="mt-4 max-w-3xl animate-fade-up font-display text-[2.6rem] leading-[1.05] font-medium tracking-tight text-ink [animation-delay:80ms] md:text-7xl">
            {t("gateway.headline1")}
            <br />
            <span className="text-gold italic">{t("gateway.headline2")}</span>
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-muted [animation-delay:160ms] md:text-lg">
            {t("gateway.intro")}
          </p>
        </section>

        <section aria-labelledby="featured-heading" className="animate-fade-up [animation-delay:240ms]">
          <h2 id="featured-heading" className="sr-only">
            {t("gateway.featured")}
          </h2>
          {featured.map((u) => (
            <FeaturedCard key={u.slug} entry={u} onEnter={() => enter(u)} entering={entering?.slug === u.slug} />
          ))}
        </section>

        <section aria-labelledby="upcoming-heading" className="mt-6 animate-fade-up [animation-delay:320ms]">
          <h2 id="upcoming-heading" className="sr-only">
            {t("gateway.comingSoon")}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {upcoming.map((u) => (
              <li key={u.slug}>
                <ComingSoonCard entry={u} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-label={t("gateway.howItWorks")} className="mt-16 grid gap-6 border-t border-line pt-10 sm:grid-cols-3">
          {(
            [
              ["01", "gateway.step1.title", "gateway.step1.body"],
              ["02", "gateway.step2.title", "gateway.step2.body"],
              ["03", "gateway.step3.title", "gateway.step3.body"],
            ] as const
          ).map(([n, title, body]) => (
            <div key={n}>
              <p className="font-display text-sm text-gold">{n}</p>
              <p className="mt-1 font-display text-lg text-ink">{t(title)}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{t(body)}</p>
            </div>
          ))}
        </section>

        <footer className="mt-auto py-10 text-xs text-faint">{t("disclaimer")}</footer>
      </div>

      {entering && <EnterTransition entry={entering} />}
    </div>
  );
}

function FeaturedCard({ entry, onEnter, entering }: { entry: UniverseCatalogEntry; onEnter: () => void; entering: boolean }) {
  const t = useT();
  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border border-gold/25 transition-transform duration-500 ease-[var(--ease-out-soft)] ${entering ? "scale-[1.015]" : ""}`}
      style={{ background: `linear-gradient(120deg, ${entry.theme.primary} 0%, #1a1530 45%, #101322 100%)` }}
      onMouseEnter={() => void loadUniverse(entry).catch(() => undefined)}
    >
      <JourneyMotif accent={entry.theme.accent} />
      <div className="relative grid gap-8 p-7 md:grid-cols-[1.2fr_1fr] md:p-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-[0.18em] text-gold uppercase">
              {t("gateway.featured")}
            </span>
            <span className="text-xs text-muted">{t("gateway.nowOpen")}</span>
          </div>
          <h3 className="mt-5 font-display text-3xl leading-tight text-ink md:text-[2.6rem]">{entry.title}</h3>
          <p className="mt-1 font-display text-xl text-gold italic">{entry.subtitle}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{entry.tagline}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" onClick={onEnter} className="btn-primary px-5 py-2.5 text-[15px]">
              {t("gateway.explore")}
              <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>
        <ul className="hidden content-end gap-2 self-end text-sm md:grid" aria-label={t("gateway.whatYouCanExplore")}>
          {(entry.highlights ?? []).map(({ icon, text }) => (
            <li key={text} className="flex items-center gap-3 rounded-xl border border-line bg-midnight/40 px-4 py-2.5 text-muted backdrop-blur-sm">
              <Icon name={icon} size={16} className="text-gold" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ComingSoonCard({ entry }: { entry: UniverseCatalogEntry }) {
  const t = useT();
  return (
    <article
      aria-disabled="true"
      className="relative flex h-full items-center gap-5 overflow-hidden rounded-2xl border border-line p-6"
      style={{ background: `linear-gradient(120deg, ${entry.theme.primary}, #101322 80%)` }}
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line text-faint">
        <Icon name="lock" size={18} />
      </span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-display text-xl text-ink/80">{entry.title}</h3>
          <span className="rounded-full border border-line px-2 py-0.5 text-[10px] tracking-[0.16em] text-faint uppercase">{t("gateway.comingSoon")}</span>
        </div>
        <p className="mt-1 text-sm text-muted">{entry.tagline}</p>
      </div>
    </article>
  );
}

/** Original abstract motif: a dotted arc from east to west with waypoint diamonds. */
function JourneyMotif({ accent }: { accent: string }) {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-70" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="jm-glow" cx="80%" cy="20%" r="60%">
          <stop offset="0" stopColor={accent} stopOpacity="0.22" />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1000" height="420" fill="url(#jm-glow)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx="860" cy="70" r={60 + i * 55} fill="none" stroke={accent} strokeOpacity={0.09 - i * 0.012} />
      ))}
      <path d="M940 90 C 820 200, 700 120, 600 220 S 420 330, 300 300 S 140 360, 60 330" fill="none" stroke={accent} strokeOpacity="0.45" strokeDasharray="2 9" strokeLinecap="round" strokeWidth="2" />
      {[
        [940, 90],
        [760, 170],
        [600, 220],
        [440, 300],
        [300, 300],
        [60, 330],
      ].map(([x, y], i) => (
        <rect key={i} x={x - 5} y={y - 5} width="10" height="10" transform={`rotate(45 ${x} ${y})`} fill="#101322" stroke={accent} strokeOpacity="0.8" />
      ))}
    </svg>
  );
}

function EnterTransition({ entry }: { entry: UniverseCatalogEntry }) {
  const t = useT();
  return (
    <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center" aria-live="polite">
      <span className="sr-only">{t("gateway.entering", { title: entry.title })}</span>
      <div className="absolute inset-0 animate-fade-in bg-midnight/80 [animation-duration:450ms]" />
      <div
        className="relative size-24 rotate-45 border border-gold"
        style={{ animation: "portal 650ms cubic-bezier(0.7,0,0.84,0) forwards", background: entry.theme.primary }}
      />
      <style>{`@keyframes portal { 0% { transform: rotate(45deg) scale(0.2); opacity: 0 } 40% { opacity: 1 } 100% { transform: rotate(45deg) scale(28); opacity: 1 } }`}</style>
    </div>
  );
}
