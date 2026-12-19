import { afterEach, describe, expect, it, vi } from "vitest";
import { CATALOGS, LOCALE_LABELS, SUPPORTED_LOCALES } from "../src/lib/goalcheck/locales";

const tokens = (message: string) =>
  Array.from(message.matchAll(/\{(\w+)\}/g), match => match[0]).sort();

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("Bengali localization", () => {
  it("registers বাংলা and preserves every English key and placeholder", () => {
    expect(SUPPORTED_LOCALES).toContain("bn");
    expect(LOCALE_LABELS.bn).toBe("বাংলা");
    expect(Object.keys(CATALOGS.bn).sort()).toEqual(Object.keys(CATALOGS.en).sort());
    for (const key of Object.keys(CATALOGS.en) as (keyof typeof CATALOGS.en)[]) {
      expect(CATALOGS.bn[key].trim(), key).not.toBe("");
      expect(tokens(CATALOGS.bn[key]), key).toEqual(tokens(CATALOGS.en[key]));
    }
  });

  it.each(["bn-BD", "bn-IN"])("detects %s without an explicit preference", async (tag) => {
    vi.resetModules();
    vi.stubGlobal("window", { localStorage: { getItem: () => null } });
    vi.stubGlobal("navigator", { languages: [tag, "en-US"] });
    const { getLocale, t } = await import("../src/lib/goalcheck/i18n");
    expect(getLocale()).toBe("bn");
    expect(t("pwa.reload")).toBe("আবার লোড করুন");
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
    setLocale("bn");
    expect(onChange).toHaveBeenCalledOnce();
    expect(documentElement.lang).toBe("bn");
    expect(values.get("gc_locale")).toBe("bn");
    expect(t("palette.pomoSet", { count: 3 })).toBe("Pomodoro 3 মিনিটে সেট করা হয়েছে");
    unsubscribe();
    vi.resetModules();
    const reloaded = await import("../src/lib/goalcheck/i18n");
    expect(reloaded.getLocale()).toBe("bn");
    reloaded.setLocale("en");
    expect(values.get("gc_locale")).toBe("en");
    expect(reloaded.t("nav.settings")).toBe("Settings");
  });
});
