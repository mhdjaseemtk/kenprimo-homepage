"use client";

import { asset, contact, nav } from "@/lib/kenprimo";

const social = [
  { label: "LinkedIn", d: "M4 9h4v11H4zM6 3a2 2 0 110 4 2 2 0 010-4zM10 9h4v1.6c.6-1 2-1.9 3.8-1.9 3.2 0 4.2 2 4.2 5.2V20h-4v-5.3c0-1.5-.3-2.7-1.9-2.7s-2.1 1.2-2.1 2.7V20h-4z" },
  { label: "Facebook", d: "M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v7h4v-7h3l1-4h-4V8z" },
  { label: "Instagram", d: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5a1 1 0 100 2 1 1 0 000-2z" },
];

export function Footer() {
  return (
    <footer className="px-4 sm:px-8 lg:px-16">
      <div className="mx-auto mt-10 max-w-[1320px] rounded-t-[45px] bg-ink px-6 pb-10 pt-14 text-white sm:px-[60px]">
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
              <a key={s.label} href="#" aria-label={s.label} className="grid size-10 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-blue hover:text-white">
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><path d={s.d} /></svg>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div className="grid gap-4 text-white/85">
            <span className="tag text-lg font-medium">Contact us:</span>
            <p>Email: {contact.email}</p>
            <p>Phone: {contact.phone}</p>
            <p>Address: {contact.address}</p>
          </div>
          <form className="flex flex-col gap-5 rounded-[14px] bg-ink-2 px-6 py-10 sm:flex-row sm:px-10 sm:py-14" onSubmit={(e) => e.preventDefault()} aria-label="Newsletter">
            <input type="email" placeholder="Email" aria-label="Email" className="flex-1 rounded-[14px] border border-white bg-transparent px-6 py-5 text-lg text-white placeholder:text-white/60 outline-none focus:border-yellow" />
            <button type="submit" className="rounded-[14px] bg-blue px-8 py-5 text-lg text-white transition-colors hover:bg-white hover:text-ink">Subscribe to news</button>
          </form>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/30 pt-8 text-white/80 sm:flex-row sm:justify-between">
          <span>© 2026 Kenprimo Techno Solutions. All Rights Reserved.</span>
          <span>Associate partner: Poppins Media Solutions · <a href="#" className="underline">Privacy Policy</a></span>
        </div>
      </div>
    </footer>
  );
}
