import { readdir } from "node:fs/promises";
import { join } from "node:path";

import sharp from "sharp";

/**
 * Writes the smaller copies the image loader serves next to every project
 * image, as `name.w320.webp` and so on, never wider than the original.
 * Run it after adding or replacing an image in `public/projects`.
 */
const ROOT = "public/projects";
const WIDTHS = [160, 320, 640, 960];
const VARIANT = /\.w\d+\.webp$/;

async function images(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => {
      const path = join(dir, e.name);
      if (e.isDirectory()) return images(path);
      return e.name.endsWith(".webp") && !VARIANT.test(e.name) ? [path] : [];
    }),
  );
  return nested.flat();
}

for (const src of await images(ROOT)) {
  const { width } = await sharp(src).metadata();
  await Promise.all(
    WIDTHS.map((w) =>
      sharp(src)
        .resize({ width: Math.min(w, width) })
        .webp({ quality: 75, effort: 6 })
        .toFile(src.replace(/\.webp$/, `.w${w}.webp`)),
    ),
  );
  console.warn(src);
}
