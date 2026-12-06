"use client";

import { useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/** Four-point sparkle, the site's recurring glyph. */
export function Sparkle({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      <path
        d="M50 0 C53 30 70 47 100 50 C70 53 53 70 50 100 C47 70 30 53 0 50 C30 47 47 30 50 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Ticket card: notches punched on both sides via a CSS mask and optional
 * rivet holes in the corners, a cut-out object rather than a plain box.
 * `notchAt` is a CSS length, or "auto" to sit halfway into the margin above
 * the `[data-notch]` child.
 */
export function Ticket({
  children,
  className,
  notchAt = "62%",
  rivets = true,
}: {
  children: React.ReactNode;
  className?: string;
  notchAt?: string;
  rivets?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState<string | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (notchAt !== "auto" || !el) return;
    const measure = () => {
      const target = el.querySelector<HTMLElement>("[data-notch]");
      if (!target) return;
      const gap = parseFloat(getComputedStyle(target).marginTop) || 0;
      const top =
        target.getBoundingClientRect().top - el.getBoundingClientRect().top;
      setMeasured(`${Math.round(top - gap / 2)}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [notchAt]);

  const at = notchAt === "auto" ? (measured ?? "50%") : notchAt;
  const mask = `radial-gradient(circle 10px at 0 ${at}, transparent 98%, #000 100%) left / 51% 100% no-repeat,
    radial-gradient(circle 10px at 100% ${at}, transparent 98%, #000 100%) right / 51% 100% no-repeat`;
  return (
    <div
      ref={ref}
      data-notch-at={at}
      className={cn("relative", className)}
      style={{ WebkitMask: mask, mask }}
    >
      {rivets &&
        [
          "left-3 top-3",
          "right-3 top-3",
          "left-3 bottom-3",
          "right-3 bottom-3",
        ].map((p) => (
          <span
            key={p}
            className={cn("absolute h-2 w-2 rounded-full bg-bg", p)}
            aria-hidden
          />
        ))}
      <span
        className="pointer-events-none absolute inset-x-5 border-t border-dashed border-current opacity-25"
        style={{ top: at }}
        aria-hidden
      />
      {children}
    </div>
  );
}
