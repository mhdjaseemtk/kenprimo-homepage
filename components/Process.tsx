"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { steps } from "@/lib/kenprimo";
import { Section, SectionTitle, easeOut } from "./ui";

/* Positivus-style accordion for the Kenweb 360 working process */
export function Process() {
  const [open, setOpen] = useState<number>(0);

  return (
    <Section id="kenweb">
      <SectionTitle title="Kenweb 360">
        Our step-by-step growth process: brand, website and marketing working together, so every rupee and dirham pulls in the same direction.
      </SectionTitle>

      <div className="grid gap-6 sm:gap-7">
        {steps.map((step, i) => {
          const on = open === i;
          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: easeOut }}
              className={`brut overflow-hidden transition-colors duration-500 ${on ? "bg-blue text-white" : "bg-gray"}`}
            >
              <button
                type="button"
                onClick={() => setOpen(on ? -1 : i)}
                aria-expanded={on}
                className="flex w-full items-center justify-between gap-6 px-7 py-7 text-left sm:px-[60px] sm:py-10"
              >
                <span className="flex items-center gap-5 sm:gap-7">
                  <span className="text-[2.6rem] font-medium leading-none tracking-[-0.04em] sm:text-[3.75rem]">0{i + 1}</span>
                  <span className="text-[1.3rem] font-medium leading-tight sm:text-[1.875rem]">{step.title}</span>
                </span>
                <span className="relative grid size-[44px] shrink-0 place-items-center rounded-full border border-ink bg-gray sm:size-[58px]">
                  <span className="absolute h-[4px] w-5 rounded bg-ink sm:w-7" />
                  <motion.span animate={{ scaleY: on ? 0 : 1 }} className="absolute h-5 w-[4px] rounded bg-ink sm:h-7" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {on ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: easeOut }}
                  >
                    <div className="mx-7 border-t border-white/60 sm:mx-[60px]" />
                    <p className="px-7 pb-8 pt-6 text-[1.05rem] leading-snug sm:px-[60px] sm:pb-12 sm:text-lg">{step.text}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
