"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { industries } from "@/lib/kenprimo";
import { Section, SectionTitle, easeOut } from "./ui";

/* Vebzee-style interactive list, used for the industries Kenprimo serves */
export function Pillars() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <Section id="industries">
      <SectionTitle title="Industries">
        Marketing that speaks your industry&apos;s language. We help clients find their ideal customers and build a strong online presence.
      </SectionTitle>

      <div className="border-b border-ink/15" onMouseLeave={() => setActive(null)}>
        {industries.map((item, index) => {
          const on = active === index;
          return (
            <motion.article
              key={item.title}
              onMouseEnter={() => setActive(index)}
              onClick={() => setActive((c) => (c === index ? null : index))}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              layout
              transition={{ duration: 0.45, delay: 0.06 + index * 0.06, ease: easeOut }}
              className={`cursor-pointer border-t border-ink/15 px-3 py-5 sm:px-6 sm:py-6 lg:py-7 ${on ? "rounded-[20px] bg-blue text-white lg:px-8" : "lg:px-0"}`}
            >
              <div className="flex items-center justify-between gap-6">
                <div className="grid min-w-0 flex-1 grid-cols-[52px_minmax(0,1fr)] items-center gap-x-4 sm:grid-cols-[80px_minmax(0,1fr)] lg:grid-cols-[110px_minmax(0,1fr)]">
                  <p className="text-[1.9rem] leading-none tracking-[-0.04em]">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="text-[clamp(1.9rem,4.6vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.06em]">{item.title}</h3>
                </div>
                <AnimatePresence initial={false} mode="wait">
                  {on ? (
                    <motion.p
                      key="d"
                      initial={{ opacity: 0, x: 22 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 18 }}
                      transition={{ duration: 0.28, ease: easeOut }}
                      className="hidden max-w-[42ch] text-[1.2rem] leading-[1.3] text-white/95 lg:block"
                    >
                      {item.detail}
                    </motion.p>
                  ) : (
                    <motion.span key="p" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[3rem] leading-none" aria-hidden="true">
                      +
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <AnimatePresence initial={false}>
                {on ? (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 max-w-[60ch] text-[1.08rem] leading-[1.35] text-white/90 lg:hidden"
                  >
                    {item.detail}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
