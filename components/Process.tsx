"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { steps } from "@/lib/kenprimo";
import { Button, Section, easeOut } from "./ui";

/* Dark timeline band for the Kenweb 360 growth process */
export function Process() {
  return (
    <Section id="kenweb">
      <div className="relative overflow-hidden rounded-[45px] bg-ink px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        {/* soft blue glow */}
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-blue/30 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: easeOut }}
          className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="tag text-[2.2rem] font-medium leading-tight sm:text-[2.6rem]">Kenweb 360</h2>
            <p className="mt-6 max-w-[560px] text-[1.05rem] leading-snug text-white/75 sm:text-lg">
              Our step-by-step growth process: brand, website and marketing working together, so every rupee and dirham pulls in the same direction.
            </p>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-[4.5rem] font-medium leading-none tracking-[-0.06em] text-white sm:text-[6rem]">
              360<span className="text-blue">°</span>
            </span>
            <span className="max-w-[9ch] text-sm uppercase leading-tight tracking-[0.14em] text-white/60">One team, every channel</span>
          </div>
        </motion.div>

        <ol className="relative mt-14 grid gap-10 lg:mt-20 lg:grid-cols-6 lg:gap-6">
          {/* connecting line: vertical on mobile, horizontal on desktop */}
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, ease: easeOut }}
            className="absolute left-0 right-0 top-[27px] hidden h-px origin-left bg-white/25 lg:block"
          />
          <span aria-hidden className="absolute bottom-0 left-[27px] top-0 w-px bg-white/20 lg:hidden" />

          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: easeOut }}
              className="group relative grid grid-cols-[56px_1fr] gap-x-5 lg:block"
            >
              <span
                className={`relative z-10 grid size-14 place-items-center rounded-full border text-lg font-medium transition-colors duration-300 ${
                  i === 0
                    ? "border-blue bg-blue text-white"
                    : "border-white/30 bg-ink text-white group-hover:border-blue group-hover:bg-blue"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="lg:mt-7">
                <h3 className="text-[1.35rem] font-medium leading-tight tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-snug text-white/65 transition-colors duration-300 group-hover:text-white/90">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="relative mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-10 sm:flex-row sm:items-center">
          <p className="max-w-[520px] text-[1.15rem] leading-snug text-white/80">
            Start with a free consultation. We&apos;ll map your Kenweb 360 roadmap in the first call.
          </p>
          <Button href="#contact" variant="light">
            Book a free consultation <ArrowUpRight size={20} />
          </Button>
        </div>
      </div>
    </Section>
  );
}
