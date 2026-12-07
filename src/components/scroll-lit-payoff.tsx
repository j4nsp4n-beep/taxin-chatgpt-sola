"use client";

import { useEffect, useRef } from "react";

const SCROLL_TIMELINE_SUPPORT = "animation-timeline: view()";

export function ScrollLitPayoff() {
  const rootRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const text = root?.querySelector("span");

    if (!root || !text || CSS.supports(SCROLL_TIMELINE_SUPPORT)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const forcedColors = window.matchMedia("(forced-colors: active)");
    let frame = 0;
    let active = false;

    const update = () => {
      frame = 0;
      if (!active) return;

      const rect = root.getBoundingClientRect();
      const coverProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const progress = Math.min(1, Math.max(0, (coverProgress - 0.2) / 0.4));

      text.style.setProperty("--scroll-lit-progress", `${(progress * 100).toFixed(3)}%`);
    };

    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    const start = () => {
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      schedule();
    };

    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== 0) window.cancelAnimationFrame(frame);
      frame = 0;
      text.style.removeProperty("--scroll-lit-progress");
    };

    const sync = () => {
      const shouldAnimate = !reducedMotion.matches && !forcedColors.matches;
      if (shouldAnimate === active) {
        if (active) schedule();
        return;
      }

      active = shouldAnimate;
      root.toggleAttribute("data-scroll-lit-fallback", active);
      if (active) start();
      else stop();
    };

    reducedMotion.addEventListener("change", sync);
    forcedColors.addEventListener("change", sync);
    sync();

    return () => {
      reducedMotion.removeEventListener("change", sync);
      forcedColors.removeEventListener("change", sync);
      stop();
      root.removeAttribute("data-scroll-lit-fallback");
    };
  }, []);

  return (
    <p ref={rootRef} className="scroll-lit text-center text-3xl font-extrabold leading-tight md:text-5xl">
      <span>Ekipa vpraša sistem, ne vas.</span>
    </p>
  );
}
