import { vi } from "vitest";

type Handler = () => void;

/**
 * Stand-in for `embla-carousel-react`: jsdom has no layout, so the real
 * carousel never measures its slides. Use with
 * `vi.mock("embla-carousel-react", () => import("@/test/embla"))`.
 */
export const embla = {
  selected: 0,
  count: 0,
  handlers: new Map<string, Set<Handler>>(),
  api: {
    on(event: string, handler: Handler) {
      if (!embla.handlers.has(event)) embla.handlers.set(event, new Set());
      embla.handlers.get(event)!.add(handler);
      return embla.api;
    },
    off(event: string, handler: Handler) {
      embla.handlers.get(event)?.delete(handler);
      return embla.api;
    },
    selectedScrollSnap: () => embla.selected,
    scrollTo: vi.fn((i: number) => embla.select(i)),
    scrollNext: vi.fn(() => embla.select((embla.selected + 1) % embla.count)),
    scrollPrev: vi.fn(() =>
      embla.select((embla.selected - 1 + embla.count) % embla.count),
    ),
  },
  select(i: number) {
    embla.selected = i;
    embla.handlers.get("select")?.forEach((h) => h());
  },
  reset(count: number) {
    embla.selected = 0;
    embla.count = count;
    embla.handlers.clear();
    vi.clearAllMocks();
  },
};

export default function useEmblaCarousel() {
  return [() => {}, embla.api] as const;
}
