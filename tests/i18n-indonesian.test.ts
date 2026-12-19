import { afterEach, describe, expect, it, vi } from "vitest";
import { CATALOGS, LOCALE_LABELS, SUPPORTED_LOCALES } from "../src/lib/goalcheck/locales";

const tokens = (message: string) =>
  Array.from(message.matchAll(/\{(\w+)\}/g), match => match[0]).sort();

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("Indonesian localization", () => {
  it("registers Bahasa Indonesia and preserves every English key and placeholder", () => {
    expect(SUPPORTED_LOCALES).toContain("id");
    expect(LOCALE_LABELS.id).toBe("Bahasa Indonesia");
    expect(Object.keys(CATALOGS.id).sort()).toEqual(Object.keys(CATALOGS.en).sort());
    for (const key of Object.keys(CATALOGS.en) as (keyof typeof CATALOGS.en)[]) {
      expect(CATALOGS.id[key].trim(), key).not.toBe("");
      expect(tokens(CATALOGS.id[key]), key).toEqual(tokens(CATALOGS.en[key]));
    }
  });

  it("detects id-ID without an explicit preference", async () => {
    vi.resetModules();
    vi.stubGlobal("window", { localStorage: { getItem: () => null } });
    vi.stubGlobal("navigator", { languages: ["id-ID", "en-US"] });
    const { getLocale, t } = await import("../src/lib/goalcheck/i18n");
    expect(getLocale()).toBe("id");
    expect(t("nav.settings")).toBe("Pengaturan");
  });

  it("persists explicit selection and updates labels and subscribers", async () => {
    vi.resetModules();
    const values = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => values.get(key) ?? null,
        setItem: (key: string, value: string) => values.set(key, value),
      },
    });
    vi.stubGlobal("navigator", { languages: ["en-US"] });
    const documentElement = { lang: "en" };
    vi.stubGlobal("document", { documentElement });
    const { getLocale, setLocale, subscribeLocale, t } = await import("../src/lib/goalcheck/i18n");
    const onChange = vi.fn();
    const unsubscribe = subscribeLocale(onChange);
    expect(getLocale()).toBe("en");
    setLocale("id");
    expect(onChange).toHaveBeenCalledOnce();
    expect(documentElement.lang).toBe("id");
    expect(values.get("gc_locale")).toBe("id");
    expect(t("habits.streak", { count: 3 })).toBe("Rentetan 3 periode");
    unsubscribe();
    vi.resetModules();
    const reloaded = await import("../src/lib/goalcheck/i18n");
    expect(reloaded.getLocale()).toBe("id");
    reloaded.setLocale("en");
    expect(values.get("gc_locale")).toBe("en");
    expect(reloaded.t("nav.settings")).toBe("Settings");
  });
});
