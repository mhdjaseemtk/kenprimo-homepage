# KENPRIMO: Homepage (Phase 2)

A fully responsive homepage for [kenprimo.com](https://kenprimo.com), built for the Phase 2 Web Designer assessment.

**Live demo:** https://mhdjaseemtk.github.io/kenprimo-homepage/

## Built with

| Requirement | Where it's used |
|---|---|
| **HTML5** | `index.html`: semantic sections (`header`, `main`, `section`, `footer`), one `h1`, labelled forms and buttons |
| **CSS3** | `css/style.css`: custom properties, Grid, Flexbox, keyframe animations (marquee, hero, float) |
| **JavaScript + jQuery 3.7.1** | `js/main.js`: sticky header state, active nav link, scroll reveal, Industries slider, Kenweb 360 step wheel, testimonials slider, form validation, newsletter and back-to-top |
| **Bootstrap 5.3.3** | Grid (`row`/`col-*`), responsive navbar, offcanvas mobile menu, accordion FAQ, form controls and validation states, display utilities |
| **Media queries** | Breakpoints at 1399px, 991px, 767px and 575px, plus `prefers-reduced-motion` |

No Tailwind CSS, no frameworks and no build step. Open `index.html` in a browser, or serve the folder with any static server.

## Structure

```
index.html
css/style.css          custom styles and media queries
js/main.js             jQuery interactions
assets/
  vendor/              bootstrap.min.css, bootstrap.bundle.min.js, jquery.min.js
  fonts/               Space Grotesk (woff)
  img/                 logo, illustrations, client project photos
```

## Sections

Header and mobile menu, hero, client marquee, Who we are, Services, Industries slider, proposal CTA, Our Clients, Kenweb 360 process wheel, testimonials, FAQ, contact form with five offices, and footer.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Credits

Content and client work are from kenprimo.com. The layout was inspired by the open-source Positivus (MIT) and Vebzee templates. The illustrations come from Positivus and were recoloured to the site's blue.

The Phase 1 design submission is kept on the [`phase1-submission`](https://github.com/mhdjaseemtk/kenprimo-homepage/tree/phase1-submission) branch.
