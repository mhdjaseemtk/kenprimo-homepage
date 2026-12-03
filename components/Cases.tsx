"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cases } from "@/lib/kenprimo";
import { Section, SectionTitle, easeOut } from "./ui";

export function Cases() {
  return (
    <Section id="work">
      <SectionTitle title="Our Clients">
        From luxury automotive to Islamic banking and healthcare, brands across Asia, the Middle East and Europe trust KENPRIMO.
      </SectionTitle>

      <div className="grid gap-px overflow-hidden rounded-[45px] bg-white/15 text-white sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((c, i) => (
          <motion.a
            key={c.client}
            href="#contact"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: easeOut }}
            className="group relative flex min-h-[280px] flex-col justify-between gap-8 bg-ink p-10 transition-colors duration-300 hover:bg-ink-2 sm:p-12"
          >
            <div>
              <p className="text-sm uppercase tracking-[0.12em] text-[#60a5fa]">{c.tag}</p>
              <h3 className="mt-3 text-[1.9rem] font-medium leading-tight tracking-[-0.04em]">{c.client}</h3>
              <p className="mt-4 text-[1.05rem] leading-snug text-white/70">{c.text}</p>
            </div>
            <span className="inline-flex items-center gap-3 text-white">
              View case
              <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
