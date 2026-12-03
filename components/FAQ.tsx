"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/lib/kenprimo";
import { LinkArrow, easeOut } from "./ui";

/* Vebzee-style FAQ */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="px-4 py-12 sm:px-8 sm:py-14 lg:px-16 lg:py-20">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1fr_1.65fr] lg:gap-16">
        <motion.aside
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeOut }}
        >
          <h2 className="text-[clamp(2.9rem,4.4vw,4.7rem)] font-medium leading-[0.94] tracking-[-0.065em]">Common Qs</h2>
          <p className="mt-8 max-w-[35ch] text-[1.18rem] leading-[1.34] text-ink/65">
            Quick answers about working with KENPRIMO. Can&apos;t find what you&apos;re looking for? Talk to us.
          </p>
          <div className="mt-12">
            <LinkArrow href="#contact" label="Contact us" />
          </div>
        </motion.aside>

        <div className="border-b border-ink/15">
          {faqs.map((item, index) => {
            const on = open === index;
            return (
              <div key={item.q} className={index === 0 ? "" : "border-t border-ink/15"}>
                <button
                  type="button"
                  onClick={() => setOpen(on ? null : index)}
                  aria-expanded={on}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left sm:py-8"
                >
                  <span className="text-[clamp(1.3rem,1.8vw,1.6rem)] leading-[1.1] tracking-[-0.04em]">{item.q}</span>
                  <motion.span animate={{ rotate: on ? 180 : 0 }} className={on ? "text-blue" : ""}>
                    <ChevronDown size={32} strokeWidth={1.9} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: easeOut }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[88%] pb-8 text-[1.1rem] leading-[1.4] text-ink/65">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
