"use client";

import { clients } from "@/lib/kenprimo";

export function Clients() {
  const row = [...clients, ...clients];
  return (
    <section aria-label="Clients" className="overflow-hidden border-y border-ink/10 py-8">
      <div className="marquee flex w-max items-center gap-16 whitespace-nowrap">
        {row.map((c, i) => (
          <span key={i} className="flex items-center gap-16 text-[1.6rem] font-medium tracking-[-0.03em] text-ink/40">
            {c}
            <span className="size-2 rotate-45 bg-yellow" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
}
