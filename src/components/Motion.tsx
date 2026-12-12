"use client";

/**
 * Site-wide motion layer. Mounted once in the root layout; it re-scans the page
 * on every route change. Components opt in with data attributes, so they can
 * stay server components:
 *
 *   data-reveal              fade + rise when scrolled into view
 *   data-reveal-group        same, staggered across the element's direct children
 *   data-stagger="0.05"      (optional, on a group) seconds between children
 *   data-reveal-rule         accent bar that grows from the left
 *   data-scrub-line="x|y"    line that draws in step with scrolling
 *   data-hero-content        hero copy that eases up and fades as you scroll past
 *   data-scroll-zoom         background (video) that slowly zooms while scrolling past
 *   data-spotlight           card with a soft glow that follows the cursor
 *   data-glow-area           section whose [data-glow] child trails the cursor
 *   data-magnetic            button that leans slightly toward the cursor
 *
 * Hidden-before-reveal states live in globals.css under `html.motion`, a class
 * set by an inline script in layout.tsx before first paint. Users who prefer
 * reduced motion never get that class, so they see everything statically.
 */

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EASE = "power3.out";

function setupScroll() {
  const q = <T extends Element = HTMLElement>(sel: string) =>
    gsap.utils.toArray<T>(sel);

  q("[data-reveal]").forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: EASE,
        delay: Number(el.dataset.revealDelay ?? 0),
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      },
    );
  });

  q("[data-reveal-group]").forEach((group) => {
    const items = Array.from(group.children);
    if (!items.length) return;
    gsap.fromTo(
      items,
      { autoAlpha: 0, y: 32 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: EASE,
        stagger: Number(group.dataset.stagger ?? 0.09),
        scrollTrigger: { trigger: group, start: "top 85%", once: true },
      },
    );
  });

  q("[data-reveal-rule]").forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.1,
        ease: "power3.inOut",
        delay: 0.15,
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      },
    );
  });

  q("[data-scrub-line]").forEach((el) => {
    const vertical = el.dataset.scrubLine === "y";
    gsap.fromTo(
      el,
      vertical ? { scaleY: 0 } : { scaleX: 0 },
      {
        ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: vertical ? "top 75%" : "top 85%",
          end: vertical ? "bottom 60%" : "top 45%",
          scrub: 0.6,
        },
      },
    );
  });

  q("[data-hero-content]").forEach((el) => {
    gsap.to(el, {
      y: -70,
      autoAlpha: 0.15,
      ease: "none",
      scrollTrigger: {
        trigger: el.closest("section") ?? el,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  q("[data-scroll-zoom]").forEach((el) => {
    gsap.fromTo(
      el,
      { scale: 1 },
      {
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: el.closest("section") ?? el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });

  // Thin reading-progress bar at the very top of the viewport.
  const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
  if (bar) {
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: "max",
          scrub: 0.3,
        },
      },
    );
  }
}

/** Cursor effects. Returns a cleanup function. Only runs on fine pointers. */
function setupPointer(): () => void {
  const cleanups: Array<() => void> = [];

  // Spotlight: write cursor position into CSS vars; the glow itself is CSS.
  const onMove = (e: PointerEvent) => {
    const card = (e.target as Element | null)?.closest<HTMLElement>(
      "[data-spotlight]",
    );
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  cleanups.push(() => document.removeEventListener("pointermove", onMove));

  // Glow that eases after the cursor inside a section.
  document.querySelectorAll<HTMLElement>("[data-glow-area]").forEach((area) => {
    const glow = area.querySelector<HTMLElement>("[data-glow]");
    if (!glow) return;
    gsap.set(glow, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const toX = gsap.quickTo(glow, "x", { duration: 0.9, ease: EASE });
    const toY = gsap.quickTo(glow, "y", { duration: 0.9, ease: EASE });
    const move = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      toX(e.clientX - r.left);
      toY(e.clientY - r.top);
    };
    const enter = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      gsap.set(glow, { x: e.clientX - r.left, y: e.clientY - r.top });
      gsap.to(glow, { autoAlpha: 1, duration: 0.6 });
    };
    const leave = () => gsap.to(glow, { autoAlpha: 0, duration: 0.6 });
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerenter", enter);
    area.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerenter", enter);
      area.removeEventListener("pointerleave", leave);
    });
  });

  // Magnetic buttons: a small, capped pull toward the cursor.
  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const toX = gsap.quickTo(el, "x", { duration: 0.4, ease: EASE });
    const toY = gsap.quickTo(el, "y", { duration: 0.4, ease: EASE });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      toX((e.clientX - (r.left + r.width / 2)) * 0.25);
      toY((e.clientY - (r.top + r.height / 2)) * 0.35);
    };
    const leave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)" });
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-live");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      root.classList.remove("motion");
      return;
    }
    root.classList.add("motion");

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let stopPointer = () => {};
    const ctx = gsap.context(() => {
      setupScroll();
      if (finePointer.matches) stopPointer = setupPointer();
    });

    // Videos and web fonts change layout after load; re-measure trigger points.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      stopPointer();
      ctx.revert();
    };
  }, [pathname]);

  return (
    <div
      data-scroll-progress
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-primary to-accent"
    />
  );
}
