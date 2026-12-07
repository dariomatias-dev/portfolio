"use client";

/**
 * Widths of the copies `scripts/images.mjs` writes next to each project
 * image. Wider requests get the original, which is 1440 or 1600 wide.
 */
export const IMAGE_WIDTHS = [160, 320, 640, 960] as const;

/**
 * Serves pre-built copies of the static images instead of the hosting
 * platform's on-demand optimizer: the smallest copy that covers the
 * requested width, or the original beyond the widest one.
 */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  if (!src.startsWith("/projects/") || !src.endsWith(".webp")) return src;
  const fit = IMAGE_WIDTHS.find((w) => w >= width);
  return fit ? src.replace(/\.webp$/, `.w${fit}.webp`) : src;
}
