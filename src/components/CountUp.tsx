"use client";

import { useEffect, useRef } from "react";

/**
 * A number that counts up from zero when it scrolls into view.
 * The final value is rendered on the server, so it reads correctly without
 * JavaScript, for reduced motion, and when it is already on screen at load.
 */
export default function CountUp({ value, index = 0, className = "" }: { value: number; index?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("anim")) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;

    el.textContent = "0";
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = setTimeout(() => {
          el.animate(
            [
              { transform: "scale(0.9)" },
              { transform: "scale(1)" },
            ],
            { duration: 500, easing: "ease-out" },
          );
          const start = performance.now();
          const duration = 1200;
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = String(Math.round(eased * value));
            if (t < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        }, index * 150);
      },
      { threshold: 0.3, rootMargin: "100000px 0px 0px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      el.textContent = String(value);
    };
  }, [value, index]);

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {value}
    </span>
  );
}
