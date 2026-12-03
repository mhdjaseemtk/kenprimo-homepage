"use client";

import { motion } from "framer-motion";
import { Mark } from "./Mark";
import { LinkArrow, easeOut } from "./ui";
import { asset } from "@/lib/kenprimo";

const t = { duration: 0.7, ease: easeOut };
const big = "text-[clamp(4.2rem,7vw,6.6rem)] font-medium leading-[0.96] tracking-[-0.07em] text-ink";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-14 pt-10 sm:px-8 sm:pt-14 lg:px-16 lg:pb-20 lg:pt-16">
      <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[1.45fr_0.55fr] lg:items-center lg:gap-10">
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-ink px-4 py-2 text-sm uppercase tracking-[0.12em]"
          >
            <span className="size-2 rounded-full bg-blue shadow-[0_0_0_4px_rgba(37,99,235,0.25)]" />
            Brand · Digital · Marketing
          </motion.p>

          {/* Desktop: Vebzee-style animated three-line headline */}
          <h1 className="hidden lg:block">
            <motion.span initial={{ opacity: 0, x: -90 }} animate={{ opacity: 1, x: 0 }} transition={t} className={`${big} block`}>
              Your partner in
            </motion.span>{" "}
            <span className="mt-3 flex items-center gap-5">
              <motion.span
                initial={{ opacity: 0, x: -110, rotate: -210 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ ...t, delay: 0.12 }}
                className="shrink-0"
              >
                <Mark className="h-[5.6rem] w-auto" />
              </motion.span>
              <motion.span initial={{ opacity: 0, x: -70 }} animate={{ opacity: 1, x: 0 }} transition={{ ...t, delay: 0.2 }} className={big}>
                all things
              </motion.span>{" "}
              <span className="inline-flex overflow-hidden rounded-[14px]">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ ...t, delay: 0.28 }}
                  className={`${big} bg-blue px-4 pb-2 pt-1 !text-white`}
                >
                  digital.
                </motion.span>
              </span>
            </span>
          </h1>

          {/* Mobile headline */}
          <motion.div
            role="heading"
            aria-level={1}
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={t}
            className="text-[clamp(3rem,13vw,4.8rem)] font-medium leading-[0.95] tracking-[-0.07em] lg:hidden"
          >
            <span className="block">Your partner</span>
            <span className="flex items-center gap-3">
              <Mark className="h-[0.85em] w-auto" /> in all things
            </span>
            <span className="mt-2 inline-block rounded-[12px] bg-blue px-3 pb-1 text-white">digital.</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="relative max-w-[30rem] pb-2 lg:justify-self-end lg:pb-4"
        >
          <motion.img
            src={asset("/illustrations/hero.svg")}
            alt=""
            aria-hidden="true"
            animate={{ y: [0, -10, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none mb-6 hidden w-[240px] lg:block"
          />
          <p className="text-[1.15rem] leading-[1.45] tracking-[-0.03em] text-ink/65 sm:text-[1.25rem] lg:text-[1.35rem]">
            We blend strategy, design and technology to build brands people care about, digital products that perform and marketing that brings in real customers.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <LinkArrow href="#services" label="Browse our services" />
          </div>
        </motion.div>
      </div>

      {/* Proof row */}
      <motion.ul
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mx-auto mt-14 grid max-w-[1320px] grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-20"
      >
        {[
          { k: "#1", v: "Digital Marketing Company", s: "Ranked by GoodFirms" },
          { k: "#1", v: "Digital Marketing Agency", s: "Ranked by DesignRush" },
          { k: "5", v: "Countries, one team", s: "India · UAE · Malaysia · Singapore · UK" },
        ].map((p, i) => (
          <li key={p.v} className={`brut flex items-center gap-5 !rounded-[28px] px-6 py-5 ${i === 0 ? "bg-blue text-white" : i === 1 ? "bg-gray" : "bg-ink text-white"}`}>
            <span className="text-[2.6rem] font-medium leading-none tracking-[-0.05em]">{p.k}</span>
            <span className="leading-tight">
              <b className="block font-medium">{p.v}</b>
              <small className={`text-sm ${i !== 1 ? "text-white/75" : "text-ink/70"}`}>{p.s}</small>
            </span>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
