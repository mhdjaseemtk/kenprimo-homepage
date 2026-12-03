"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Factory, HeartPulse, Plane, ShoppingBag, Truck, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { industries } from "@/lib/kenprimo";
import { Section, SectionTitle, easeOut } from "./ui";

const icons: Record<string, LucideIcon> = {
  "Food & Beverage": UtensilsCrossed,
  Health: HeartPulse,
  Manufacturing: Factory,
  Travel: Plane,
  Logistics: Truck,
  "Retail & Shops": ShoppingBag,
};

/* Bento-style tile grid for the industries Kenprimo serves */
export function Pillars() {
  return (
    <Section id="industries">
      <SectionTitle title="Industries">
        Marketing that speaks your industry&apos;s language. We help clients find their ideal customers and build a strong online presence.
      </SectionTitle>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {industries.map((item, i) => {
          const Icon = icons[item.title] ?? ShoppingBag;
          const dark = i === 0 || i === 4;
          return (
            <motion.a
              key={item.title}
              href="#contact"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: easeOut }}
              className={`group relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[32px] p-8 transition-colors duration-500 sm:p-9 ${
                dark ? "bg-ink text-white hover:bg-blue" : "bg-gray text-ink hover:bg-blue hover:text-white"
              }`}
            >
              {/* big outline icon in the corner */}
              <Icon
                aria-hidden
                strokeWidth={1}
                className={`pointer-events-none absolute -bottom-8 -right-8 size-44 transition-transform duration-700 group-hover:-rotate-12 group-hover:scale-110 ${
                  dark ? "text-white/10" : "text-ink/[0.06] group-hover:text-white/15"
                }`}
              />
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`grid size-14 place-items-center rounded-2xl transition-colors duration-500 ${
                    dark ? "bg-blue text-white group-hover:bg-white group-hover:text-blue" : "bg-white text-blue"
                  }`}
                >
                  <Icon size={26} strokeWidth={1.8} />
                </span>
                <span className="text-sm font-medium opacity-50">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="relative">
                <h3 className="text-[1.9rem] font-medium leading-tight tracking-[-0.04em]">{item.title}</h3>
                <p className={`mt-3 max-w-[34ch] text-[1.02rem] leading-snug ${dark ? "text-white/70" : "text-ink/70"} group-hover:text-white/90`}>
                  {item.detail}
                </p>
                <span className="mt-6 inline-flex items-center gap-3 text-[1.02rem] font-medium">
                  <span
                    className={`grid size-[41px] place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
                      dark ? "bg-white text-ink" : "bg-ink text-white group-hover:bg-white group-hover:text-blue"
                    }`}
                  >
                    <ArrowUpRight size={22} strokeWidth={2.4} />
                  </span>
                  Let&apos;s talk
                </span>
              </div>
            </motion.a>
          );
        })}
      </div>
    </Section>
  );
}
