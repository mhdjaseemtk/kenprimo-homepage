"use client";

import { useState } from "react";
import { asset, contact, nav } from "@/lib/kenprimo";

const social = [
  { label: "WhatsApp", href: contact.whatsapp, d: "M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3zm4.6 12.6c-.2.6-1.1 1.1-1.6 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.6-.3h.5c.1 0 .3 0 .5.4l.7 1.7c.1.1.1.3 0 .4l-.3.5-.4.4c-.1.1-.3.3-.1.5.1.3.6 1 1.3 1.6.9.8 1.6 1 1.9 1.2.2.1.4.1.5-.1l.7-.9c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.2z" },
  { label: "Email", href: `mailto:${contact.email}`, d: "M3 6.5A1.5 1.5 0 014.5 5h15A1.5 1.5 0 0121 6.5v11a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5v-11zm2 .8v.3l7 4.6 7-4.6v-.3H5zm14 2.6l-6.5 4.2a1 1 0 01-1 0L5 9.9V17h14V9.9z" },
  { label: "Call", href: contact.phoneHref, d: "M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.6 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.6 3.6a1 1 0 01-.25 1z" },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="px-4 sm:px-8 lg:px-16">
      <div className="mx-auto mt-10 max-w-[1320px] rounded-t-[45px] bg-ink px-5 pb-10 pt-14 text-white sm:px-[60px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <img src={asset("/logo-light.svg")} alt="KENPRIMO" width={150} height={72} className="h-auto w-[140px]" />
          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[1.05rem] underline-offset-4" aria-label="Footer">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="underline decoration-white/30 hover:decoration-yellow">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-3">
            {social.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="grid size-10 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-blue hover:text-white">
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d={s.d} /></svg>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center">
          <div className="grid min-w-0 gap-4 break-words text-white/85">
            <span className="tag text-lg font-medium">Contact us:</span>
            <p>Email: <a href={`mailto:${contact.email}`} className="hover:text-white hover:underline">{contact.email}</a></p>
            <p>Phone: <a href={contact.phoneHref} className="hover:text-white hover:underline">{contact.phone}</a></p>
            <p>Address: {contact.address}</p>
          </div>
          <form className="flex min-w-0 flex-col gap-5 rounded-[14px] bg-ink-2 px-5 py-8 sm:flex-row sm:px-10 sm:py-14" onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }} aria-label="Newsletter">
            <input type="email" required placeholder="Email" aria-label="Email" className="w-full min-w-0 flex-1 rounded-[14px] border border-white bg-transparent px-6 py-5 text-lg text-white placeholder:text-white/60 outline-none focus:border-yellow" />
            <button type="submit" className="rounded-[14px] bg-blue px-8 py-5 text-lg text-white transition-colors hover:bg-white hover:text-ink">{subscribed ? "Subscribed ✓" : "Subscribe to news"}</button>
          </form>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/30 pt-8 text-white/80 sm:flex-row sm:justify-between">
          <span>© 2026 Kenprimo Techno Solutions. All Rights Reserved.</span>
          <span>Associate partner: Poppins Media Solutions · <a href="https://kenprimo.com/privacy.php" target="_blank" rel="noopener noreferrer" className="underline">Privacy Policy</a></span>
        </div>
      </div>
    </footer>
  );
}
