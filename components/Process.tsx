"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { steps } from "@/lib/kenprimo";
import { Button, Section, easeOut } from "./ui";

const R = 42; // node orbit radius, % of the wheel

/* Kenweb 360 as a 360° wheel: six steps around a circle, details beside it */
export function Process() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const n = steps.length;

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 4500);
    return () => clearInterval(t);
  }, [auto, n]);

  const go = (i: number) => {
    setAuto(false);
    setActive((i + n) % n);
  };

  const circumference = 2 * Math.PI * R;
  const progress = (active + 1) / n;

  return (
    <Section id="kenweb">
      <div className="relative overflow-hidden rounded-[45px] bg-ink px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        <div aria-hidden className="pointer-events-none absolute -left-40 -bottom-40 size-[520px] rounded-full bg-blue/25 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: easeOut }}
          className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10"
        >
          <h2 className="tag text-[2.2rem] font-medium leading-tight sm:text-[2.6rem]">Kenweb 360</h2>
          <p className="max-w-[580px] text-[1.05rem] leading-snug text-white/75 sm:text-lg">
            Our step-by-step growth process: brand, website and marketing working together, so every rupee and dirham pulls in the same direction.
          </p>
        </motion.div>

        <div className="relative mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-20">
          {/* the wheel */}
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden>
              <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.35" strokeDasharray="1 1.4" />
              <motion.circle
                cx="50"
                cy="50"
                r={R}
                fill="none"
                stroke="#2563eb"
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset: circumference * (1 - progress) }}
                transition={{ duration: 0.8, ease: easeOut }}
              />
            </svg>

            {/* centre */}
            <div className="absolute inset-[24%] grid place-items-center rounded-full border border-white/15 bg-white/[0.03] text-center">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/55">Kenweb</p>
                <p className="text-[3.2rem] font-medium leading-none tracking-[-0.06em] sm:text-[4.6rem]">
                  360<span className="text-blue">°</span>
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-white/45 sm:text-sm">One team, every channel</p>
              </div>
            </div>

            {/* step nodes */}
            {steps.map((s, i) => {
              const a = (-90 + (360 / n) * i) * (Math.PI / 180);
              const on = i === active;
              const done = i < active;
              return (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Step ${i + 1}: ${s.title}`}
                  aria-pressed={on}
                  style={{ left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%` }}
                  className={`absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-base font-medium transition-all duration-500 sm:size-16 sm:text-lg ${
                    on
                      ? "scale-110 border-blue bg-blue text-white shadow-[0_0_0_8px_rgba(37,99,235,0.25)]"
                      : done
                        ? "border-blue bg-ink text-white"
                        : "border-white/30 bg-ink text-white/80 hover:border-white"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </button>
              );
            })}
          </div>

          {/* details */}
          <div>
            <p className="text-sm uppercase tracking-[0.16em] text-white/50">
              Step {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </p>
            <div className="mt-4 min-h-[210px] sm:min-h-[190px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: easeOut }}
                >
                  <h3 className="text-[2.4rem] font-medium leading-[1.02] tracking-[-0.05em] sm:text-[3.4rem]">{steps[active].title}</h3>
                  <p className="mt-5 max-w-[46ch] text-[1.1rem] leading-snug text-white/75 sm:text-[1.2rem]">{steps[active].text}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous step"
                className="grid size-14 place-items-center rounded-full border border-white/30 transition-colors hover:border-white hover:bg-white hover:text-ink"
              >
                <ArrowLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next step"
                className="grid size-14 place-items-center rounded-full bg-blue transition-colors hover:bg-white hover:text-ink"
              >
                <ArrowRight size={22} />
              </button>
              <div className="ml-2 flex flex-1 gap-1.5">
                {steps.map((s, i) => (
                  <span key={s.title} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-blue" : "bg-white/15"}`} />
                ))}
              </div>
            </div>

            <div className="mt-12 border-t border-white/15 pt-8">
              <Button href="#contact" variant="light">
                Book a free consultation <ArrowUpRight size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
