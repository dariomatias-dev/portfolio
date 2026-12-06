"use client";

import { useEffect, useRef } from "react";

/** Dot colors; each dot's opacity goes through `globalAlpha`. */
const DOT = "rgb(241, 239, 247)";
const HOT = "rgb(165, 148, 255)";
/**
 * Touch screens have no pointer to follow, only the slow wave, so they redraw
 * at about 30 frames per second and leave the main thread to the page.
 */
const COARSE_FRAME_MS = 32;

/**
 * Interactive dot lattice. Dots sit on a grid, breathe with a slow travelling
 * wave and are displaced + tinted by the pointer. Pauses when off-screen or
 * while `paused` (the intro still covers it), and renders a single static
 * frame under prefers-reduced-motion.
 */
export function FieldCanvas({
  className,
  paused = false,
}: {
  className?: string;
  paused?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const wakeRef = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) wakeRef.current();
  }, [paused]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let gap = 28;
    let cols = 0;
    let rows = 0;
    let raf = 0;
    let running = false;
    let visible = false;
    let last = -Infinity;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      gap = w < 640 ? 22 : 28;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / gap) + 1;
      rows = Math.ceil(h / gap) + 1;
      if (!running) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      const time = t * 0.00035;
      const radius = 170;
      const ox = (w % gap) / 2;
      const oy = (h % gap) / 2;
      let fill = "";

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          let x = ox + i * gap;
          let y = oy + j * gap;

          const nx = x / w - 0.5;
          const ny = y / h - 0.5;
          const vignette = Math.max(0, 1 - (nx * nx * 2.2 + ny * ny * 3.2));

          const wave = Math.sin(i * 0.22 + j * 0.16 - time * 6) * 0.5 + 0.5;
          let alpha = (0.08 + wave * 0.16) * vignette;
          let size = 0.8 + wave * 0.35;
          let hot = 0;

          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = coarse ? radius : Math.sqrt(dx * dx + dy * dy);
          if (dist < radius) {
            const f = 1 - dist / radius;
            const ease = f * f;
            x += (dx / (dist || 1)) * ease * 14;
            y += (dy / (dist || 1)) * ease * 14;
            alpha = Math.min(1, alpha + ease * 0.75);
            size += ease * 1.3;
            hot = ease;
          }

          if (alpha < 0.01) continue;
          const color = hot > 0.15 ? HOT : DOT;
          if (color !== fill) {
            fill = color;
            ctx.fillStyle = color;
          }
          ctx.globalAlpha = alpha;
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      if (!coarse || t - last >= COARSE_FRAME_MS) {
        last = t;
        draw(t);
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduce || !visible || pausedRef.current) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    wakeRef.current = start;
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      if (pointer.x < -1000) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
    };
    const onLeave = () => {
      pointer.tx = -9999;
      pointer.ty = -9999;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    if (!coarse) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    resize();

    return () => {
      wakeRef.current = () => {};
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
