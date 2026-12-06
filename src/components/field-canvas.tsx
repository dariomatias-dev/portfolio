"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive dot lattice. Dots sit on a grid, breathe with a slow travelling
 * wave and are displaced + tinted by the pointer. Pauses when off-screen and
 * renders a single static frame under prefers-reduced-motion.
 */
export function FieldCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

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
          const dist = Math.sqrt(dx * dx + dy * dy);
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
          ctx.fillStyle =
            hot > 0.15
              ? `rgba(165, 148, 255, ${alpha})`
              : `rgba(241, 239, 247, ${alpha})`;
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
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
    const io = new IntersectionObserver(([entry]) =>
      entry?.isIntersecting ? start() : stop(),
    );
    io.observe(canvas);
    if (!coarse) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    resize();

    return () => {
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
