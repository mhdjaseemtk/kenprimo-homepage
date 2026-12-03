"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Factory, HeartPulse, Plane, ShoppingBag, Truck, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { useRef } from "react";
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

const tones = [
  { card: "bg-blue text-white", sub: "text-white/80", chip: "bg-white text-blue" },
  { card: "bg-ink text-white", sub: "text-white/65", chip: "bg-blue text-white" },
  { card: "bg-gray text-ink", sub: "text-ink/65", chip: "bg-ink text-white" },
];

/* Swipeable row of tall industry cards */
export function Pillars() {
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * 380, behavior: "smooth" });

  return (
    <Section id="industries" className="overflow-x-clip">
      <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-start">
        <SectionTitle title="Industries">
          Marketing that speaks your industry&apos;s language. We help clients find their ideal customers and build a strong online presence.
        </SectionTitle>
        <div className="mb-10 flex gap-3 lg:mb-0 lg:mt-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous industries"
            className="grid size-14 place-items-center rounded-full border border-ink transition-colors hover:bg-ink hover:text-white"
          >
            <ArrowLeft size={22} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="More industries"
            className="grid size-14 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-blue"
          >
            <ArrowRight size={22} />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 sm:scroll-px-8 lg:scroll-px-16 gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:-mx-16 lg:px-16 [&::-webkit-scrollbar]:hidden"
      >
        {industries.map((item, i) => {
          const Icon = icons[item.title] ?? ShoppingBag;
          const t = tones[i % tones.length];
          return (
            <motion.a
              key={item.title}
              href="#contact"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: easeOut }}
              className={`group relative flex h-[440px] w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[36px] p-8 transition-transform duration-500 hover:-translate-y-2 sm:w-[340px] ${t.card}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[3.2rem] font-medium leading-none tracking-[-0.06em] opacity-30">{String(i + 1).padStart(2, "0")}</span>
                <span className={`grid size-12 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45 ${t.chip}`}>
                  <ArrowRight size={20} className="-rotate-45" />
                </span>
              </div>

              <Icon
                aria-hidden
                strokeWidth={1.1}
                className="mx-auto size-28 opacity-90 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110"
              />

              <div>
                <h3 className="text-[2rem] font-medium leading-tight tracking-[-0.04em]">{item.title}</h3>
                <p className={`mt-3 text-[1.02rem] leading-snug ${t.sub}`}>{item.detail}</p>
              </div>
            </motion.a>
          );
        })}
        <div className="w-px shrink-0" aria-hidden />
      </div>
    </Section>
  );
}
