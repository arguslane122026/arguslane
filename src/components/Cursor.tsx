"use client";

import { useEffect, useRef } from "react";

const LINK = "a, button, summary, select, label[for], [role='button']";
const TEXT =
  "textarea, [contenteditable='true'], input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']):not([type='range']):not([type='color'])";

/**
 * Custom cursor from the UI kit: a dot that follows instantly and a ring that trails.
 * Over links and buttons the ring grows and fills; over text fields it becomes a caret
 * bar; while pressed it tightens. It inverts against light and dark (mix-blend difference).
 * Mouse devices only: touch and keyboard users keep their normal pointers and focus rings.
 * States are classes on <html>; sizes and transitions live in globals.css.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const target = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let raf = 0;

    const place = (el: HTMLDivElement | null, x: number, y: number) => {
      if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const tick = () => {
      // Ease the ring toward the pointer; stop once it has caught up.
      trail.x += (target.x - trail.x) * 0.2;
      trail.y += (target.y - trail.y) * 0.2;
      place(ring.current, trail.x, trail.y);
      raf =
        Math.abs(target.x - trail.x) + Math.abs(target.y - trail.y) > 0.1
          ? requestAnimationFrame(tick)
          : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      place(dot.current, target.x, target.y);
      if (still) {
        trail.x = target.x;
        trail.y = target.y;
        place(ring.current, trail.x, trail.y);
      } else if (!raf) {
        raf = requestAnimationFrame(tick);
      }
      root.classList.add("cursor-visible");

      const el = e.target instanceof Element ? e.target : null;
      const state = el?.closest(TEXT) ? "text" : el?.closest(LINK) ? "link" : "";
      if (root.dataset.cursor !== state) {
        if (state) root.dataset.cursor = state;
        else delete root.dataset.cursor;
      }
    };
    const onDown = () => root.classList.add("cursor-pressed");
    const onUp = () => root.classList.remove("cursor-pressed");
    const onLeave = () => root.classList.remove("cursor-visible");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      root.classList.remove("has-cursor", "cursor-visible", "cursor-pressed");
      delete root.dataset.cursor;
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
