import type { ReactNode } from "react";

/**
 * Moves the space before an inline element into a text node of its own, as
 * `{" "}` does in JSX. Browsers weigh line breaks per text node, so without
 * this a translated paragraph wraps differently from the same copy in JSX.
 */
export function detachSpaces(node: ReactNode): ReactNode {
  if (!Array.isArray(node)) return node;
  return node.flatMap((part: ReactNode, i) =>
    typeof part === "string" &&
    part.length > 1 &&
    part.endsWith(" ") &&
    i < node.length - 1 &&
    typeof node[i + 1] === "object"
      ? [part.slice(0, -1), " "]
      : [part],
  );
}
