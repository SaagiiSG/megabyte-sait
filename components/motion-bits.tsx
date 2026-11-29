"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

// Browser-only: the 3D canvas reads the DOM and has nothing to render on the server.
const GlassLogo = dynamic(() => import("@/components/glass-logo").then((m) => m.GlassLogo), { ssr: false });

const EASE = [0.22, 1, 0.36, 1] as const;

export function Scene() {
  const reduced = useReducedMotion() ?? false;
  return <GlassLogo reduced={reduced} />;
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 36, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// Real numbers only, all from SAIT's story about the club.
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const value = useMotionValue(0);
  const [shown, setShown] = useState(0);
  useEffect(() => value.on("change", (v) => setShown(Math.round(v))), [value]);
  useEffect(() => {
    if (inView) animate(value, to, { duration: 1.6, ease: EASE });
  }, [inView, to, value]);
  return (
    <span ref={ref} className="tabular-nums">
      {shown}
      {suffix}
    </span>
  );
}

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [10, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

// The signature moment: the glass </> pulls apart and this quote fills the space between the brackets.
export function TagQuote({ quote, name, role }: { quote: string; name: string; role: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = quote.split(" ");
  const credit = useTransform(scrollYProgress, [0.6, 0.72], [0, 1]);
  return (
    <section id="tag" ref={ref} className="relative h-[280vh]">
      <div className="sticky top-0 flex h-svh items-center justify-center px-6">
        <figure className="max-w-[46rem] text-center sm:max-w-[min(52vw,46rem)]">
          <blockquote className="font-sans text-[clamp(1.5rem,3.4vw,2.9rem)] leading-[1.18] font-medium tracking-tight text-white text-balance">
            {words.map((w, i) => {
              const start = 0.12 + (i / words.length) * 0.45;
              return <Word key={i} word={w} progress={scrollYProgress} range={[start, start + 0.06]} />;
            })}
          </blockquote>
          <motion.figcaption style={{ opacity: credit }} className="mt-8 font-mono text-sm tracking-[0.2em] text-brand-blush uppercase">
            {name} · {role}
          </motion.figcaption>
        </figure>
      </div>
    </section>
  );
}
