"use client";

import { motion } from "framer-motion";
import { services, asset, type Tone } from "@/lib/kenprimo";
import { ArrowBadge, Section, SectionTitle, easeOut } from "./ui";

const toneBg: Record<Tone, string> = {
  gray: "bg-gray",
  yellow: "bg-blue text-white",
  ink: "bg-ink text-white",
  blue: "bg-blue text-white",
};

export function Services() {
  return (
    <Section id="services">
      <SectionTitle title="Services">
        At our digital agency, we offer a range of services to help businesses grow and succeed online. From brand to code to campaigns, it is all under one roof.
      </SectionTitle>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        {services.map((s, i) => {
          const dark = s.tone === "ink" || s.tone === "blue" || s.tone === "yellow";
          return (
            <motion.a
              key={s.top}
              href="#contact"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.08, ease: easeOut }}
              whileHover={{ y: -6 }}
              className={`brut group grid min-h-[310px] grid-cols-1 gap-6 p-8 sm:grid-cols-[1fr_auto] sm:p-[50px] ${toneBg[s.tone]}`}
            >
              <div className="flex flex-col justify-between gap-8">
                <h3 className="flex flex-col gap-1 text-[1.75rem] font-medium leading-tight sm:text-[2rem]">
                  <span className={s.tone === "yellow" ? "tag-light" : "tag"}>{s.top}</span>
                  <span className={s.tone === "yellow" ? "tag-light" : "tag"}>{s.bottom}</span>
                </h3>
                <ul className={`grid gap-1.5 text-[0.98rem] ${dark ? "text-white/80" : "text-ink/75"}`}>
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className={`size-1.5 rounded-full ${dark ? "bg-white" : "bg-ink"}`} />
                      {it}
                    </li>
                  ))}
                </ul>
                <span className="flex items-center gap-4 text-lg">
                  <ArrowBadge tone={dark ? "light" : "dark"} />
                  <span className="hidden sm:inline">Learn more</span>
                </span>
              </div>
              <div className={`order-first flex items-center justify-center self-center rounded-[28px] sm:order-none ${dark ? "bg-white p-5" : ""}`}>
                <img src={asset(s.img)} alt="" aria-hidden="true" className="h-[120px] w-auto sm:h-[170px]" />
              </div>
            </motion.a>
          );
        })}
      </div>
    </Section>
  );
}
