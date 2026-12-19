import { LOCALES, useLocaleStore, useT } from ".";
import { useExplorerStore } from "../state/explorerStore";

/** EN / 中文 segmented switch, shown in the top-right corner of every screen. */
export function LanguageToggle() {
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const t = useT();

  const choose = (id: (typeof LOCALES)[number]["id"]) => {
    if (id === locale) return;
    // Facet filter values are localised text, so clear them when the language changes.
    const store = useExplorerStore.getState();
    store.setCharacterFacet(null);
    store.setAbilityFacet(null);
    setLocale(id);
  };

  return (
    <div role="group" aria-label={t("lang.group")} className="flex shrink-0 items-center rounded-full border border-line bg-surface-1/80 p-0.5 text-xs">
      {LOCALES.map((l) => (
        <button
          key={l.id}
          type="button"
          lang={l.htmlLang}
          aria-pressed={locale === l.id}
          aria-label={l.label}
          title={l.label}
          onClick={() => choose(l.id)}
          className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
            locale === l.id ? "bg-gold text-midnight" : "text-muted hover:text-ink"
          }`}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
