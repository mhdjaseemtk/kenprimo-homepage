"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { asset, nav } from "@/lib/kenprimo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/85 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_rgba(10,22,40,0.1)]" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-4 sm:px-8 lg:h-24 lg:px-0">
        <a href="#top" aria-label="KENPRIMO home" className="shrink-0">
          <img src={asset("/logo.svg")} alt="KENPRIMO" width={124} height={59} className="h-auto w-[104px] sm:w-[124px]" />
        </a>

        <nav className="hidden items-center gap-9 text-[1.05rem] lg:flex" aria-label="Main">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:bg-blue after:transition-transform hover:after:scale-x-100">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden rounded-[14px] border border-ink px-7 py-4 text-[1.05rem] transition-colors hover:bg-ink hover:text-white sm:inline-flex">
            Let&apos;s talk
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-12 place-items-center rounded-full border border-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-t border-ink/10 bg-white px-4 pb-8 sm:px-8 lg:hidden"
            aria-label="Mobile"
          >
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-ink/10 py-4 text-2xl tracking-[-0.03em]">
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-6 inline-flex rounded-[14px] bg-ink px-7 py-4 text-lg text-white">
              Let&apos;s talk
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
