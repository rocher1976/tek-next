"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Slow drift of hero photos while scrolling. Moves a separate image layer
// with a GPU transform, so the photo never leaves a gap under the hero.
export default function ParallaxHero() {
  const pathname = usePathname();

  useEffect(() => {
    const layers = Array.from(document.querySelectorAll(".hero-media"));
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!layers.length || prefersReducedMotion) return undefined;

    let ticking = false;

    function update() {
      const viewport = window.innerHeight;
      layers.forEach((el) => {
        const box = el.parentElement.getBoundingClientRect();
        if (box.bottom < 0 || box.top > viewport) return;
        // The layer is taller than its section (see .hero-media), so a
        // shift of up to 10% of the section height never shows an edge.
        const limit = box.height * 0.1;
        const raw = (viewport / 2 - (box.top + box.height / 2)) * 0.18;
        const offset = Math.max(-limit, Math.min(limit, raw));
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
