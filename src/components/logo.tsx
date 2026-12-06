/**
 * Mark: the "D" is the shape itself, no tile. A violet gradient silhouette
 * cut by the same diagonal as the hero name, followed by the square that
 * ends "Matias.". On hover (any `group` ancestor) the two halves part and
 * the square turns.
 */
export const D =
  "M5.5 4H13a12 12 0 0 1 0 24H5.5A2.5 2.5 0 0 1 3 25.5v-19A2.5 2.5 0 0 1 5.5 4Z";

/** Gradient and the two diagonal halves, shared with <AnimatedLogo> so the
 *  static mark takes over from the entrance without a visible switch. */
export function LogoDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient
        id={`${id}-g`}
        x1="3"
        y1="4"
        x2="25"
        y2="28"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#e6e1ff" />
        <stop offset="0.45" stopColor="#a594ff" />
        <stop offset="1" stopColor="#5a4bc4" />
      </linearGradient>
      <clipPath id={`${id}-a`}>
        <path d="M0 0H16.6L8.4 32H0Z" />
      </clipPath>
      <clipPath id={`${id}-b`}>
        <path d="M17.6 0H32V32H9.4Z" />
      </clipPath>
    </defs>
  );
}

export function Logo({
  className,
  id = "logo",
}: {
  className?: string;
  id?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <LogoDefs id={id} />
      <path d={D} fill={`url(#${id}-g)`} clipPath={`url(#${id}-a)`} />
      <g className="transition-transform duration-500 ease-out-expo group-hover:translate-x-[0.8px] group-hover:-translate-y-[0.8px]">
        <path d={D} fill={`url(#${id}-g)`} clipPath={`url(#${id}-b)`} />
      </g>
      <rect
        x="26.6"
        y="24.4"
        width="3.6"
        height="3.6"
        rx="0.8"
        fill="#f1eff7"
        className="logo-spark transition-transform duration-700 ease-out-expo group-hover:rotate-90"
        style={{ transformBox: "view-box", transformOrigin: "28.4px 26.2px" }}
      />
    </svg>
  );
}
