"use client";

import { motion } from "framer-motion";
import { asset, contact } from "@/lib/kenprimo";
import { Button, easeOut } from "./ui";

export function Proposal() {
  return (
    <section className="px-4 py-6 sm:px-8 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: easeOut }}
        className="relative mx-auto mt-6 grid max-w-[1320px] items-center overflow-visible rounded-[45px] bg-gray px-8 py-12 sm:px-14 lg:grid-cols-[1fr_auto] lg:py-14"
      >
        <div className="max-w-[520px]">
          <h3 className="text-[2rem] font-medium leading-tight tracking-[-0.03em] sm:text-[2.4rem]">Let&apos;s grow your business online</h3>
          <p className="mt-5 text-lg leading-snug text-ink/80">
            Would you like to find out how we could help? Book a free consultation, and we&apos;ll show you exactly where your next customers are coming from.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button href="#contact">Get your free proposal</Button>
            <a href={contact.phoneHref} className="text-lg underline decoration-yellow decoration-[3px] underline-offset-4">or call {contact.phone}</a>
          </div>
        </div>
        <img src={asset("/illustrations/proposal-pic.png")} alt="" aria-hidden="true" className="absolute -top-8 right-16 xl:right-24 hidden h-[calc(100%+64px)] w-auto lg:block" />
      </motion.div>
    </section>
  );
}
