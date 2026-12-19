import { describe, expect, it } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { translate, useLocaleStore, type StringKey } from "../i18n";
import type { Locale } from "../data/types";


/** Renders a route in one language and waits for the universe data to load. */
async function visit(path: string, locale: Locale) {
  useLocaleStore.setState({ locale });
  // The universe provider suspends on `use(promise)`; an awaited act lets React flush the retry.
  await act(async () => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>,
    );
  });
}

const SLUG = "/universe/jojo-part-3";

const pages: { path: string; heading: Record<Locale, string> | StringKey }[] = [
  { path: "/", heading: { en: "Enter the story.", zh: "走进故事。" } },
  { path: SLUG, heading: { en: "The journey west", zh: "西行之旅" } },
  { path: `${SLUG}/characters`, heading: "chars.title" },
  { path: `${SLUG}/relationships`, heading: "rel.title" },
  { path: `${SLUG}/abilities`, heading: { en: "Stands", zh: "替身" } },
  { path: `${SLUG}/timeline`, heading: "tl.title" },
];

describe.each(["en", "zh"] as const)("pages render in %s", (locale) => {
  it.each(pages)("$path", async ({ path, heading }) => {
    await visit(path, locale);
    const text = typeof heading === "string" ? translate(locale, heading) : heading[locale];
    const h1 = await screen.findByRole("heading", { level: 1 }, { timeout: 3000 });
    expect(h1.textContent).toContain(text);
    // The language switch is present in the top-right of every page.
    expect(screen.getByRole("group", { name: translate(locale, "lang.group") })).toBeTruthy();
  });

  it("opens a character profile with Stand and connections", async () => {
    await visit(`${SLUG}/characters/jotaro-kujo`, locale);
    const article = await screen.findByRole("article", {}, { timeout: 3000 });
    const name = locale === "zh" ? "空条承太郎" : "Jotaro Kujo";
    expect(within(article).getByRole("heading", { level: 2 }).textContent).toBe(name);
    expect(within(article).getAllByText(locale === "zh" ? "白金之星" : "Star Platinum").length).toBeGreaterThan(0);
    if (locale === "zh") expect(within(article).getByText("Jotaro Kujo")).toBeTruthy();
  });

  it("shows a friendly not-found state for an unknown character", async () => {
    await visit(`${SLUG}/characters/nobody`, locale);
    expect(await screen.findByText(translate(locale, "detail.notFound.title", { kind: translate(locale, "kind.character") }), {}, { timeout: 3000 })).toBeTruthy();
  });

  it("shows an error state for an unknown universe", async () => {
    await visit("/universe/nowhere", locale);
    expect(await screen.findByText(translate(locale, "layout.notFound.title"))).toBeTruthy();
    expect(screen.getByRole("group", { name: translate(locale, "lang.group") })).toBeTruthy();
  });

  it("shows the 404 page for an unknown path", async () => {
    await visit("/no/such/page", locale);
    expect(await screen.findByText(translate(locale, "notFound.title"))).toBeTruthy();
    expect(screen.getByRole("group", { name: translate(locale, "lang.group") })).toBeTruthy();
  });
});

describe("language switch", () => {
  it("switches the whole page between English and Chinese, and remembers it", async () => {
    await visit(`${SLUG}/characters`, "en");
    expect((await screen.findByRole("heading", { level: 1 }, { timeout: 3000 })).textContent).toBe("Characters");
    expect(screen.getByText("Jotaro Kujo")).toBeTruthy();

    await act(async () => fireEvent.click(screen.getByRole("button", { name: "简体中文" })));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("角色");
    expect(screen.getByText("空条承太郎")).toBeTruthy();
    expect(screen.getByRole("button", { name: "简体中文" }).getAttribute("aria-pressed")).toBe("true");
    expect(JSON.parse(localStorage.getItem("storyverse-locale")!).state.locale).toBe("zh");

    await act(async () => fireEvent.click(screen.getByRole("button", { name: "English" })));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Characters");
  });

  it("clears facet filters, whose values are language-specific", async () => {
    await visit(`${SLUG}/characters`, "en");
    await screen.findByRole("heading", { level: 1 }, { timeout: 3000 });
    const filters = screen.getByRole("group", { name: /filter by/i });
    const first = within(filters).getAllByRole("button")[1];
    await act(async () => fireEvent.click(first));
    expect(first.getAttribute("aria-pressed")).toBe("true");

    await act(async () => fireEvent.click(screen.getByRole("button", { name: "简体中文" })));
    const zhFilters = screen.getByRole("group", { name: /阵营/ });
    expect(within(zhFilters).getAllByRole("button")[0].getAttribute("aria-pressed")).toBe("true");
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(15);
  });
});
