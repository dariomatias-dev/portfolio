export const shareImageSize = { width: 1200, height: 630 };

/**
 * Open Graph entry for a page's share card, served by the `og.png` route next
 * to it. Those are plain route handlers because an `opengraph-image` file with
 * `generateImageMetadata` is never rendered at build time under dynamic
 * segments, only on request.
 */
export function shareImage(pagePath: string, alt: string) {
  return {
    url: `${pagePath}/og.png`,
    alt,
    type: "image/png",
    ...shareImageSize,
  };
}
