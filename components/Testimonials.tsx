"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/kenprimo";
import { Mark } from "./Mark";
import { Section, SectionTitle } from "./ui";

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);
  const t = testimonials[i];

  return (
    <Section>
      <SectionTitle title="Testimonials">Hear from our satisfied clients: read our testimonials to learn more about working with KENPRIMO.</SectionTitle>

      <div className="relative overflow-hidden rounded-[45px] bg-ink px-6 py-14 text-white sm:px-16 sm:py-20">
        <Mark className="pointer-events-none absolute -right-10 -top-10 h-[320px] w-auto opacity-[0.08]" />
        <div className="relative mx-auto max-w-[760px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
            >
              <div className="relative rounded-[45px] border border-yellow px-8 py-10 sm:px-14 sm:py-12">
                <blockquote className="text-[1.2rem] leading-[1.5] sm:text-[1.45rem]">“{t.quote}”</blockquote>
                <span className="absolute -bottom-[13px] left-16 size-6 rotate-45 border-b border-r border-yellow bg-ink" />
              </div>
              <figcaption className="ml-10 mt-10 sm:ml-20">
                <b className="block text-xl font-medium text-yellow">{t.name}</b>
                <span className="text-white/80">{t.role}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-12 flex items-center justify-center gap-4">
            {testimonials.map((_, d) => (
              <button
                key={d}
                type="button"
                aria-label={`Show testimonial ${d + 1}`}
                onClick={() => setI(d)}
                className={`size-4 rotate-45 transition-colors ${d === i ? "bg-yellow" : "bg-white/40"}`}
                style={{ clipPath: "polygon(50% 0,100% 50%,50% 100%,0 50%)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
