# Ästhetik & Laserzentrum Brake – website (mockup)

A one-page website for Dr. med. (Uni Yazd) Majid Taghvaei, aesthetic medicine and laser in Brake (Unterweser), Germany. Plain static HTML/CSS/JS: no framework and no build step.

## Structure
```
index.html        whole page (German text in the HTML, English in data-en attributes)
css/style.css     all styles (design tokens at the top in :root)
js/site.js        all logic: language switch, treatment cards, drawer, reviews slider, 3-step form, nav, timeline
js/lenis.min.js   smooth scrolling (local copy)
fonts/            Fraunces + Jost (local woff2, no Google Fonts requests)
img/              all images (WebP)
docs/FACTS.md     researched facts about the practice, with sources
docs/lobby-reference.png   the practice's real lobby, the style reference
vercel.json       caching headers
```

## Run locally
```
python -m http.server 8000
```
Then open http://localhost:8000 (English: http://localhost:8000/?lang=en).

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, choose New Project and import the repository.
3. Use Framework Preset "Other", leave the Build Command empty, and set the Output Directory to `.` (the root).
4. Deploy.

## Before going live (to confirm with the client)
- **Text markers:** the 9 spots marked `[zu bestätigen]` / `[to be confirmed]` in the page, Impressum and Datenschutz.
- **Legal texts:** Impressum and Datenschutz are drafts and must be checked by a lawyer.
- **Images:** they are AI-generated stand-ins based on the practice's real photos. The doctor must approve every image that shows him, or the images are replaced by a real photo shoot.
- **Doctor title:** the nav shows "Dr. Majid Taghvaei". A non-EU doctorate is usually required to carry the university name ("Dr. med. (Uni Yazd)"), so confirm this before going live. The full title is used in the doctor section, the Impressum and the meta tags.
- **Contact form:** it is a front-end demo with no sending yet. Connect it to a form service or API (e.g. Formspree, Resend or a Vercel function).
- **Reviews:** these are the 4 real Google reviews (excerpts, as of 21.12.2026). Update them if more come in.
- **German medical advertising law (HWG):** the page has no prices, no before/after images, no drug brand names in headings and no promises of results. Keep it that way.
