import { describe, expect, it } from "vitest";

import { locales } from "@/i18n/locales";

import en from "./en.json";
import es from "./es.json";
import pt from "./pt-BR.json";

const messages = { en, "pt-BR": pt, es };

type Tree = { [key: string]: Tree | string | string[] };

/** Dot paths of every leaf, so missing or extra keys show up by name. */
function keys(tree: Tree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "object" && !Array.isArray(value)
      ? keys(value, path)
      : [path];
  });
}

function leaves(tree: Tree): (string | string[])[] {
  return Object.values(tree).flatMap((value) =>
    typeof value === "object" && !Array.isArray(value)
      ? leaves(value)
      : [value],
  );
}

/** ICU arguments such as `{count}` and tags such as `<strong>`, which must survive translation. */
function placeholders(tree: Tree): Record<string, string[]> {
  return Object.fromEntries(
    keys(tree).map((path) => {
      const value = path
        .split(".")
        .reduce<unknown>((node, k) => (node as Tree)[k], tree);
      const text = Array.isArray(value) ? value.join(" ") : String(value);
      return [path, (text.match(/\{\w+(?=[,}])|<\/?\w+>/g) ?? []).sort()];
    }),
  );
}

describe("messages", () => {
  it("covers every supported locale", () => {
    expect(Object.keys(messages).sort()).toEqual([...locales].sort());
  });

  it.each(locales.filter((l) => l !== "pt-BR"))(
    "%s has the same keys as pt-BR",
    (locale) => {
      expect(keys(messages[locale]).sort()).toEqual(keys(pt).sort());
    },
  );

  it.each(locales.filter((l) => l !== "pt-BR"))(
    "%s keeps the placeholders of pt-BR",
    (locale) => {
      expect(placeholders(messages[locale])).toEqual(placeholders(pt));
    },
  );

  it.each(locales)("%s has no empty strings", (locale) => {
    const empty = leaves(messages[locale])
      .flat()
      .filter((v) => v.trim() === "");
    expect(empty).toEqual([]);
  });
});
