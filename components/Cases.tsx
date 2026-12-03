"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cases } from "@/lib/kenprimo";
import { Button, Section, SectionTitle, easeOut } from "./ui";
import { asset } from "@/lib/kenprimo";

export function Cases() {
  return (
    <Section id="work">
      <SectionTitle title="Our Clients">
        From luxury automotive to Islamic banking and healthcare, brands across Asia, the Middle East and Europe trust KENPRIMO.
      </SectionTitle>

      <ul className="border-b border-ink">
        {cases.map((c, i) => {
          const [sector, place] = c.tag.split(" · ");
          return (
            <motion.li
              key={c.client}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: easeOut }}
              className="border-t border-ink"
            >
              <a
                href="#contact"
                className="group relative isolate grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 overflow-hidden px-2 py-8 transition-colors duration-300 hover:text-white sm:px-6 lg:grid-cols-[48px_200px_minmax(0,1.1fr)_minmax(0,1fr)_auto] lg:gap-x-8 lg:py-8"
              >
                {/* blue fill that slides up on hover */}
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-blue transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                />
                <span className="hidden text-lg font-medium text-ink/40 transition-colors duration-300 group-hover:text-white/70 lg:block">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="col-span-2 aspect-[16/9] overflow-hidden rounded-[20px] bg-ink lg:col-span-1 lg:aspect-[3/2]">
                  <img
                    src={asset(c.img)}
                    alt={`${c.client} project`}
                    loading="lazy"
                    className="size-full object-cover grayscale-[35%] transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:grayscale-0"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-[2rem] font-medium leading-[1.05] tracking-[-0.045em] sm:text-[2.5rem] lg:text-[2.6rem]">
                    {c.client}
                  </h3>
                  <p className="mt-3 flex flex-wrap gap-2 text-sm">
                    <span className="rounded-full border border-current px-3 py-1">{sector}</span>
                    <span className="rounded-full border border-current px-3 py-1">{place}</span>
                  </p>
                </div>

                <p className="col-span-2 max-w-[440px] text-[1.05rem] leading-snug text-ink/70 transition-colors duration-300 group-hover:text-white/85 lg:col-span-1">
                  {c.text}
                </p>

                <span className="col-start-2 row-start-2 grid size-14 place-items-center rounded-full border border-ink transition-all duration-300 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-blue lg:col-start-5 lg:row-start-1">
                  <ArrowUpRight size={24} strokeWidth={2} />
                </span>
              </a>
            </motion.li>
          );
        })}
      </ul>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: easeOut }}
        className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[30px] bg-ink p-8 text-white sm:flex-row sm:items-center sm:p-10"
      >
        <p className="max-w-[620px] text-[1.4rem] font-medium leading-snug tracking-[-0.03em] sm:text-[1.7rem]">
          Your brand could be next. Let’s build something people remember.
        </p>
        <Button href="#contact" variant="light">
          Start a project <ArrowUpRight size={20} />
        </Button>
      </motion.div>
    </Section>
  );
}
