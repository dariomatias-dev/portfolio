/** Joins class names, skipping falsy values. */
export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/**
 * Shortens text to at most `max` characters so search results show it whole:
 * at the last full sentence when that keeps most of it, otherwise on a word
 * boundary ending in an ellipsis.
 */
export function clip(text: string, max = 160) {
  if (text.length <= max) return text;
  const sentence = text.slice(0, max + 1).lastIndexOf(". ");
  if (sentence >= max / 2) return text.slice(0, sentence + 1);
  const end = text.slice(0, max).lastIndexOf(" ");
  const cut = end > 0 ? text.slice(0, end) : text.slice(0, max - 1);
  return `${cut.replace(/[\s.,;:!?-]+$/, "")}…`;
}
