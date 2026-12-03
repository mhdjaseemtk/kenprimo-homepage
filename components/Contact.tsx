"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { asset, contact, offices } from "@/lib/kenprimo";
import { Section, SectionTitle, easeOut } from "./ui";

export function Contact() {
  const [kind, setKind] = useState<"hi" | "quote">("quote");
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${kind === "quote" ? "Quote request" : "Hello"} from ${f.get("name") || "website visitor"}`;
    const body = `${f.get("message")}\n\n${f.get("name") || ""}\n${f.get("email")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const field = "w-full rounded-[14px] border border-ink bg-white px-6 py-4 text-lg outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/15";

  return (
    <Section id="contact">
      <SectionTitle title="Contact Us">Connect with us: let&apos;s discuss your digital marketing needs. Free consultation, no obligation.</SectionTitle>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: easeOut }}
        className="relative overflow-hidden rounded-[45px] bg-gray px-6 py-12 sm:px-[100px] sm:py-[60px]"
      >
        <form className="relative z-10 grid max-w-[556px] gap-6" onSubmit={submit} aria-label="Contact form">
          <fieldset className="flex flex-wrap gap-8 text-lg">
            {(["hi", "quote"] as const).map((k) => (
              <label key={k} className="flex cursor-pointer items-center gap-3">
                <input type="radio" name="kind" className="peer sr-only" checked={kind === k} onChange={() => setKind(k)} />
                <span className="grid size-7 place-items-center rounded-full border border-ink bg-white">
                  <span className={`size-4 rounded-full ${kind === k ? "bg-yellow" : ""}`} />
                </span>
                {k === "hi" ? "Say Hi" : "Get a Quote"}
              </label>
            ))}
          </fieldset>
          <label className="grid gap-1.5">Name<input name="name" autoComplete="name" className={field} placeholder="Your name" /></label>
          <label className="grid gap-1.5">Email*<input name="email" type="email" autoComplete="email" required className={field} placeholder="you@company.com" /></label>
          <label className="grid gap-1.5">Message*<textarea name="message" required rows={5} className={field} placeholder="Tell us about your business and goals" /></label>
          <button type="submit" className="rounded-[14px] bg-ink px-8 py-5 text-lg text-white transition-colors hover:bg-blue">Send Message</button>
          {sent ? <p role="status" className="font-medium text-blue">Thanks! Your email app should open with your message ready to send.</p> : null}
          <p className="text-ink/70">
            Prefer to talk? Call <a href={contact.phoneHref} className="font-medium text-ink underline decoration-yellow decoration-[3px] underline-offset-4">{contact.phone}</a>, message us on <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline underline-offset-4">WhatsApp</a> or email{" "}
            <a href={`mailto:${contact.email}`} className="font-medium text-ink underline decoration-yellow decoration-[3px] underline-offset-4">{contact.email}</a>
          </p>
        </form>
        <img src={asset("/illustrations/contact-pic.png")} alt="" aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/2 hidden h-[560px] w-auto -translate-y-1/2 lg:block xl:-right-16" />
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {offices.map((o, i) => (
          <motion.div
            key={o.city}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: easeOut }}
            className={`brut !rounded-[28px] p-6 ${i === 0 ? "bg-ink text-white sm:col-span-2 lg:col-span-1" : "bg-white"}`}
          >
            {o.tag ? <span className="tag mb-3 text-xs uppercase tracking-[0.1em]">{o.tag}</span> : null}
            <h4 className="text-xl font-medium tracking-[-0.03em]">{o.city}</h4>
            <p className={`mt-2 text-[0.95rem] leading-snug ${i === 0 ? "text-white/75" : "text-ink/65"}`}>
              {o.lines.join(" ")}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
