import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/app/globals.css", "utf8");
const block = (selector: string) => {
  const body = css.slice(css.indexOf(`${selector} {`)).split("}")[0];
  return Object.fromEntries([...body.matchAll(/--([\w-]+): (#[0-9a-f]{6})/g)].map(([, name, hex]) => [name, hex]));
};
const dark = block(":root");
const themes = { gelap: dark, terang: { ...dark, ...block('[data-theme="light"]') } };

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const surfaces = ["canvas", "subtle", "card", "elevated", "hover"];
const text = ["fg", "fg-secondary", "fg-muted", "brand", "accent", "success", "warning", "error"];

describe.each(Object.entries(themes))("kontras tema %s", (_, t) => {
  it.each(surfaces.flatMap((s) => text.map((c) => [c, s])))("teks %s di %s minimal 4,5", (c, s) => {
    expect(ratio(t[c], t[s])).toBeGreaterThanOrEqual(4.5);
  });
  it.each(["primary", "primary-hover", "danger", "danger-hover"])("teks putih di %s minimal 4,5", (c) => {
    expect(ratio("#ffffff", t[c])).toBeGreaterThanOrEqual(4.5);
  });
  it.each(["fg", "brand"])("%s di brand-soft minimal 4,5", (c) => {
    expect(ratio(t[c], t["brand-soft"])).toBeGreaterThanOrEqual(4.5);
  });
  it.each(surfaces)("garis kontrol di %s minimal 3", (s) => {
    expect(ratio(t.control, t[s])).toBeGreaterThanOrEqual(3);
  });
});
