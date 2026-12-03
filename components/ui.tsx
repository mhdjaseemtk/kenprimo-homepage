"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-24 ${className}`}>
      <div className="mx-auto max-w-[1320px]">{children}</div>
    </section>
  );
}

/* Positivus-style section title: highlighted tag + description */
export function SectionTitle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: easeOut }}
      className="mb-12 flex flex-col items-start gap-6 sm:mb-16 sm:flex-row sm:items-center sm:gap-10"
    >
      <h2 className="tag text-[2.2rem] font-medium leading-tight sm:text-[2.6rem]">{title}</h2>
      <p className="max-w-[580px] text-[1.05rem] leading-snug text-ink/80 sm:text-lg">{children}</p>
    </motion.div>
  );
}

/* Vebzee-style underlined link with arrow */
export function LinkArrow({ href, label, inverted = false }: { href: string; label: string; inverted?: boolean }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-3 border-b pb-3 transition-transform duration-300 hover:-translate-y-0.5 ${
        inverted ? "border-white text-white" : "border-ink text-ink"
      }`}
    >
      <span className="text-[1.25rem] font-medium tracking-[-0.04em] sm:text-[1.35rem]">{label}</span>
      <span className="rounded-full p-1 text-blue transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
        <ArrowUpRight size={22} strokeWidth={2} />
      </span>
    </a>
  );
}

export function Button({ href, children, variant = "dark" }: { href: string; children: ReactNode; variant?: "dark" | "light" | "outline" | "yellow" }) {
  const styles = {
    dark: "bg-ink text-white hover:bg-blue",
    light: "bg-white text-ink hover:bg-blue hover:text-white",
    outline: "border border-ink text-ink hover:bg-ink hover:text-white",
    yellow: "bg-yellow text-ink hover:bg-white",
  }[variant];
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-[14px] px-8 py-5 text-lg font-medium transition-colors duration-300 ${styles}`}
    >
      {children}
    </a>
  );
}

export function ArrowBadge({ tone }: { tone: "dark" | "light" }) {
  return (
    <span
      className={`grid size-[41px] shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
        tone === "dark" ? "bg-ink text-white group-hover:bg-blue" : "bg-white text-ink"
      }`}
    >
      <ArrowUpRight size={22} strokeWidth={2.4} />
    </span>
  );
}
