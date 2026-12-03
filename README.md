# KENPRIMO — Homepage redesign

Phase 1 Web Designer test: a modern, clean, professional homepage concept for kenprimo.com, filled with Kenprimo's real content and recoloured to the Kenprimo logo palette.

**Live:** https://mhdjaseemtk.github.io/kenprimo-homepage/

## Review files
- `Kenprimo-Homepage-desktop.pdf`, `Kenprimo-Homepage-mobile.pdf` — full-page design exports
- `screenshots/` — desktop and mobile PNGs

## Design
Built by combining two open-source starting points and redesigning them for Kenprimo:
- **Vebzee** (Next.js + Framer Motion): animated editorial hero, interactive hover list (used for Industries), "Who we are" block and FAQ.
- **Positivus** (Astro theme): neo-brutalist cards with offset shadows, highlighted section tags, the Kenweb 360 process accordion, dark client and testimonial blocks, contact form and footer, and the line illustrations (recoloured).

Palette from the Kenprimo logo mark: navy `#0A1628`, yellow `#FCB240`, blue `#3C71B8`, plus green and red accents. Type: Space Grotesk.

Sections: hero, client marquee, who we are (Brand / Digital / Marketing), services, industries, proposal CTA, clients and case studies, Kenweb 360 process, testimonials, FAQ, contact with five global offices, footer.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000/kenprimo-homepage
npx next build     # static export in out/ (copied to docs/ for GitHub Pages)
```

The first, hand-coded HTML/CSS version is kept in `legacy-v1/`.

## Credits
- Positivus Astro theme by Manul Thanura — MIT License — https://github.com/manulthanura/Positivus (illustrations and fonts reused)
- Vebzee by hafzism — https://github.com/hafzism/vebzee
- Kenprimo logo and content © Kenprimo Techno Solutions, used for this design test.
