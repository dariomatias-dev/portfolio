/**
 * Splits copy that marks key facts as `**bold**` into runs, so the site and
 * the PDF résumé can each render the emphasis their own way.
 */
export function emphasis(text: string): { text: string; strong: boolean }[] {
  return text
    .split("**")
    .map((t, i) => ({ text: t, strong: i % 2 === 1 }))
    .filter((r) => r.text);
}
