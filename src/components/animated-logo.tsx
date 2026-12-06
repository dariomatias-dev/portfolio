"use client";

import { EASE_OUT } from "@/lib/motion";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

import { D, LogoDefs } from "./logo";

/**
 * Unit vector along the seam of the mark (from its top end to its bottom
 * end). The halves slide along it in opposite directions, so the seam itself
 * is what draws the eye, without a separate line being drawn.
 */
const SEAM = { x: -0.222, y: 0.975 };
const SLIDE = 5;

/**
 * Entrance for the mark: the two halves of the "D" arrive from opposite ends
 * of the diagonal, slip past each other and lock into place, then the square
 * that ends "Matias." drops in turning. Same geometry as <Logo>, so the
 * static mark takes over on the final frame without a visible switch.
 */
export function AnimatedLogo({
  className,
  id = "alogo",
  delay = 0,
}: {
  className?: string;
  id?: string;
  delay?: number;
}) {
  const half = (dir: 1 | -1) => ({
    initial: { opacity: 0, x: SEAM.x * SLIDE * dir, y: SEAM.y * SLIDE * dir },
    animate: { opacity: 1, x: 0, y: 0 },
    transition: {
      opacity: { duration: 0.35, delay },
      x: { duration: 0.95, ease: EASE_OUT, delay },
      y: { duration: 0.95, ease: EASE_OUT, delay },
    },
  });

  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("overflow-visible", className)}
      aria-hidden
    >
      <LogoDefs id={id} />

      <motion.g {...half(-1)}>
        <path d={D} fill={`url(#${id}-g)`} clipPath={`url(#${id}-a)`} />
      </motion.g>
      <motion.g {...half(1)}>
        <path d={D} fill={`url(#${id}-g)`} clipPath={`url(#${id}-b)`} />
      </motion.g>

      <motion.rect
        x={26.6}
        y={24.4}
        width={3.6}
        height={3.6}
        rx={0.8}
        fill="#f1eff7"
        style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
        initial={{ scale: 0, rotate: 90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 380,
          damping: 18,
          delay: delay + 0.75,
        }}
      />
    </svg>
  );
}
