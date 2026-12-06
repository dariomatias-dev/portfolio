"use client";

import { cn } from "@/lib/utils";

/**
 * "Show more" control for long lists. A full-width hairline row with a plus
 * that turns into a minus, so it reads as part of the list instead of a
 * separate button. On collapse, `anchor` is scrolled back into view: the
 * visitor never lands in the middle of the next section.
 */
export function ShowMore({
  open,
  onToggle,
  hidden,
  more,
  less,
  controls,
  anchor,
  className,
}: {
  open: boolean;
  onToggle: () => void;
  /** How many items are hidden while collapsed. */
  hidden: number;
  more: string;
  less: string;
  /** id of the list this button expands. */
  controls: string;
  anchor?: React.RefObject<HTMLElement | null>;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onClick={() => {
        onToggle();
        if (open && anchor?.current) {
          const top = anchor.current.getBoundingClientRect().top;
          if (top < 0) window.scrollBy({ top: top - 96, behavior: "smooth" });
        }
      }}
      className={cn(
        "group flex w-full items-center justify-between gap-4 py-5 text-left",
        className,
      )}
    >
      <span className="flex items-baseline gap-2.5">
        <span className="text-[0.9375rem] font-medium">
          {open ? less : more}
        </span>
        {!open && (
          <span className="text-sm text-muted tabular-nums">+{hidden}</span>
        )}
      </span>
      <span
        aria-hidden
        className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-strong transition-[background-color,border-color,color] duration-500 ease-out-expo group-hover:border-transparent group-hover:bg-fg group-hover:text-bg"
      >
        <span className="absolute h-px w-3 bg-current" />
        <span
          className={cn(
            "absolute h-3 w-px bg-current transition-transform duration-500 ease-out-expo",
            open && "scale-y-0",
          )}
        />
      </span>
    </button>
  );
}
