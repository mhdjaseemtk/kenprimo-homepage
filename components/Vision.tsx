"use client";

import { motion } from "framer-motion";
import { pillars } from "@/lib/kenprimo";
import { easeOut } from "./ui";

const accents = ["bg-blue", "bg-blue", "bg-blue"];

export function Vision() {
  return (
    <section id="company" className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeOut }}
          className="text-[0.95rem] font-medium uppercase tracking-[0.04em]"
        >
          /Who we are/
        </motion.p>

        <div>
          <motion.h2
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: easeOut }}
            className="text-[clamp(2.1rem,3.9vw,3.7rem)] font-medium leading-[0.98] tracking-[-0.06em]"
          >
            We put <span className="tag">care</span> at the centre of your business, and apply it systematically across brand, digital and marketing.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.58, delay: 0.08, ease: easeOut }}
            className="mt-8 max-w-[52ch] text-[1.2rem] leading-[1.4] tracking-[-0.02em] text-ink/65 sm:mt-10"
          >
            KENPRIMO (Kenprimo Techno Solutions) is a digital agency headquartered in Kochi, Kerala, with teams in Dubai, Kuala Lumpur, Singapore and London.
          </motion.p>

          <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8 lg:mt-20">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: 0.16 + i * 0.08, ease: easeOut }}
              >
                <span className={`block h-1.5 w-14 rounded-full ${accents[i]}`} />
                <p className="mt-5 text-[clamp(2.6rem,4vw,3.6rem)] font-medium leading-none tracking-[-0.055em]">{p.title}</p>
                <p className="mt-4 text-[1.05rem] leading-[1.35] tracking-[-0.02em] text-ink/60">{p.lede}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
