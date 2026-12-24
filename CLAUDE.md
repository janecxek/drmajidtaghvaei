# Project notes for Claude Code

Static one-page website for **Ästhetik & Laserzentrum Brake** (Dr. med. (Uni Yazd) Majid Taghvaei, aesthetic medicine and laser, Brake/Unterweser, Germany). No framework and no build step: `index.html`, `css/style.css`, `js/site.js`. It is hosted on Vercel as static files. Read `README.md` and `docs/FACTS.md` first.

## How it is built
- **Languages DE/EN:**
  - German text lives in the HTML.
  - The English version of each element is in its `data-en` attribute (HTML allowed, escaped).
  - JS data (treatments, concerns, form options, WhatsApp texts) is stored as `[de, en]` pairs or `{de, en}` objects in `js/site.js`.
  - `applyLang()` switches everything. `?lang=en` sets the start language. Storage access is wrapped in try/catch.
  - Every new text needs both languages.
- **Data in `js/site.js`:**
  - `T`: the treatments by category;
  - `C`: the 8 concern cards and which treatments they list;
  - `CONCERNS`, `CHANNELS`, `TIMES`: the 3-step form;
  - `WA`: the WhatsApp number; `waTopic()` builds the prefilled messages.
- **Sections in order:** `hero`, `praxis-intro`, `behandlungen` (unfolding concern cards on a horizontal track + treatment drawer), `arzt`, `ablauf` (timeline), `praxis`, `bewertungen` (a slider on mobile), `faq`, `kontakt` (the 3-step lead form), plus the Impressum and Datenschutz overlays.
- **Design tokens** sit at the top of `css/style.css`:
  - colours: white/marble `#f6f4f0`, ink `#111`, one muted gold `#a8834a` for hairlines only;
  - fonts: Fraunces (headings, weight 450–500) and Jost (UI/body), both local woff2.
- **Motion:** Lenis smooth scroll, one gentle reveal, the glass nav after 80 px, accordions, the card track (one requestAnimationFrame loop drives width and scroll together, with scroll-snap off during the animation) and the one-time timeline line. Keep it calm, respect `prefers-reduced-motion`, and animate only transform/opacity where possible.
- **Hero:** there is no overlay on the photo. Text sits on the calm wall area of `img/hero.webp` (desktop) and `img/hero-m2.webp` (phones and portrait tablets).

## Rules to keep
- **German medical advertising law (HWG):** no treatment prices or discounts, no before/after images, no drug or brand names in headings (e.g. "Faltenbehandlung mit Botulinumtoxin", never "Botox"), no promises ("dauerhaft", "garantiert", "ohne Risiko", "hält X Monate"), and only real reviews. Use the doctor's title exactly as in `docs/FACTS.md`. Never invent facts; mark unknowns `[zu bestätigen]`.
- **Images:** do not add AI images of the doctor or the practice without the client's approval.
- **Responsive:** check 320, 375, 390, 430, 768, 1024, 1440 and 1920 wide. There must be no horizontal page scroll, tap targets must be at least 44 px, and the text must have AA contrast. Mobile changes go in media queries without changing desktop.

## Check after a change
Serve with `python -m http.server 8000` and test both `/` and `/?lang=en`. Then test:
- the treatment cards (open/close/slide) and the drawer;
- the reviews slider on mobile;
- the whole form flow;
- the mobile menu;
- the console for errors.
