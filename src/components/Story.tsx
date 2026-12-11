"use client";

import { useEffect, useRef } from "react";
import OutlineButton from "./OutlineButton";

/** Words wrapped in *asterisks* are highlighted in the accent colour. */
const chapters = [
  "In Greek myth, Argus was a giant with a hundred eyes. Some stayed open while others rested, so nothing crossed his gate unseen. We took his name for what enterprises need from AI: *full sight*, and a guardian worth trusting.",
  "For decades, software was something people operated, one form, one menu, one click at a time. Large language models changed the interface. Work can now be described in plain language, and software can *read, reason and act* on it.",
  "There are two ways to bring AI into a company. One adds it on top of how work already runs. The other rebuilds the work with AI inside it from the start. We call the second one *AI-native*, and it is where we focus.",
  "We believe language models are becoming a framework for the enterprise, much as databases and cloud platforms did before them. Not a feature inside one tool, but a *shared layer* that teams, systems and agents build on.",
  "A framework is only as sound as what it stands on. A model that does not know your rules gives confident answers about someone else's company. So your knowledge must be *captured, structured and owned by you*, and every action permissioned, evaluated and logged. That is what Atlas is for.",
  "We want people to drive this. Not watch it happen, and not hand the wheel to a model. People decide where AI should work, where it must stop and when a person takes over. We *map the road*, say plainly where AI does not belong, and *build the lanes* that keep people in control.",
];

type Word = { text: string; accent: boolean };

function parse(chapter: string): Word[] {
  const words: Word[] = [];
  let accent = false;
  for (const raw of chapter.split(" ")) {
    let w = raw;
    const opens = w.startsWith("*");
    if (opens) {
      accent = true;
      w = w.slice(1);
    }
    const closes = w.includes("*");
    w = w.replace("*", "");
    words.push({ text: w, accent });
    if (closes) accent = false;
  }
  return words;
}

const parsed = chapters.map(parse);

/**
 * Scroll-driven reading story: each chapter pins to the screen and its words
 * light up one by one as you scroll. Everything is visible for reduced motion.
 */
export default function Story() {
  const sections = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      sections.current.forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const span = Math.max(1, r.height - vh);
        const p = mq.matches ? 1 : Math.min(1, Math.max(0, -r.top / span));
        el.style.setProperty("--p", p.toFixed(4));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div id="story" className="relative bg-background">
      {parsed.map((words, c) => (
        <section
          key={c}
          ref={(el) => {
            sections.current[c] = el;
          }}
          className="relative h-[230vh] motion-reduce:h-auto"
          style={{ "--p": 0, "--n": words.length } as React.CSSProperties}
          aria-label={`Chapter ${c + 1}`}
        >
          <div className="sticky top-0 flex h-screen items-center motion-reduce:static motion-reduce:h-auto motion-reduce:py-24">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
              <p className="font-display text-[1.7rem] leading-[1.25] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.2]">
                {words.map((w, i) => (
                  <span
                    key={i}
                    className={`story-word ${w.accent ? "text-accent" : "text-ink"}`}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    {w.text}{" "}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </section>
      ))}

      {/* Closing */}
      <section className="border-t border-line px-5 py-28 sm:px-8 sm:py-40">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display max-w-4xl text-4xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
            let&apos;s build it with people in the <span className="text-accent">driver&apos;s seat.</span>
          </h2>
          <OutlineButton href="/contact" className="mt-12">
            Contact us
          </OutlineButton>
        </div>
      </section>
    </div>
  );
}
