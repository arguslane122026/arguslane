"use client";

import { useEffect } from "react";

const SELECTOR = "[data-draw]";

/** Slides a hatched rule open from the left, or jumps to the end when `instant`. */
function play(el: HTMLElement, instant: boolean) {
  // Unmasked rather than scaled, so the diagonal hatching never distorts.
  el.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], {
    duration: instant ? 0 : 1100,
    easing: "cubic-bezier(0.65, 0, 0.35, 1)",
    fill: "both",
  });
}

/**
 * Scroll animation, mounted once in the root layout. Elements opt in with
 * `data-draw` (the hatched rule that opens a section), so they can stay server
 * components. There are deliberately no fade transitions on the site.
 *
 * Elements start hidden through CSS under `html.anim` (set before first paint unless
 * the visitor prefers reduced motion). They are revealed with the Web Animations API,
 * which never touches React-managed attributes, so hydration stays clean. Anything
 * already on screen when it appears is shown at once, so nothing animates on load,
 * refresh or page change; content arriving later (client navigation, streaming) is
 * picked up by a MutationObserver.
 */
export default function Animate() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("anim")) return;
    root.classList.add("anim-live");

    const seen = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          play(e.target as HTMLElement, false);
        });
      },
      // The huge top margin counts anything already scrolled past as "in view",
      // so jumping down the page (a #link, End key) never leaves content hidden above.
      { threshold: 0.15, rootMargin: "100000px 0px -6% 0px" },
    );

    const register = (el: HTMLElement) => {
      if (seen.has(el)) return;
      seen.add(el);
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) play(el, true);
      else io.observe(el);
    };

    const scan = (node: ParentNode) => {
      if (node instanceof HTMLElement && node.matches(SELECTOR)) register(node);
      node.querySelectorAll<HTMLElement>(SELECTOR).forEach(register);
    };

    scan(document);

    let raf = 0;
    const added: Element[] = [];
    const mo = new MutationObserver((records) => {
      records.forEach((r) => r.addedNodes.forEach((n) => n instanceof Element && added.push(n)));
      if (!raf && added.length) {
        // Wait for layout so on-screen checks are accurate.
        raf = requestAnimationFrame(() => {
          raf = 0;
          added.splice(0).forEach((n) => n.isConnected && scan(n));
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return null;
}
