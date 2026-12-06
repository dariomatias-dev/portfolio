Animated icons vendored from [lucide-animated](https://lucide-animated.com) (MIT, © pqoqubbw),
built on Lucide icons and `motion`. Files are kept as published so they can be refreshed with:

    npx shadcn@latest add "https://lucide-animated.com/r/<name>.json"

Do not import them directly in sections: use `src/components/icons.tsx`, which plays the
animation when the surrounding link or button is hovered or focused, not only the glyph.

Local change: the root element is a `<span>` instead of a `<div>`, so icons can sit
inside paragraphs and links without invalid HTML (which broke hydration).
