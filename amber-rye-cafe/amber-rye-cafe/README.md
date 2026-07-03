# Amber & Rye — Café Website

A single-page website built for **Task 3: Local Business Website & Live Pitch Project**.

Business concept: a neighborhood café/bakery ("Amber & Rye") — warm & cozy design direction, built in plain HTML/CSS/JS (no frameworks, no build step).

## What's included

- `index.html` — full site structure (hero, story, menu, gallery, reviews, hours/map, reservation form)
- `style.css` — warm amber/sage/espresso palette, Fraunces + Inter type pairing, fully responsive
- `script.js` — mobile nav toggle, menu category filtering, reservation form handling
- `assets/` — placeholder images (swap these with real photos, see below)

## Run it locally

No build tools needed. Just open `index.html` in a browser, or serve it:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Then visit `http://localhost:8000`.

## Before you pitch this to a real business

1. **Replace placeholder images** in `/assets` — `interior.jpg` (portrait, ~900×1125) and `gallery-1.jpg` through `gallery-5.jpg` (square, ~600×600). Use real photos of the business.
2. **Update the map** — in `index.html`, find the `<iframe>` in the Visit section and replace the `src` with the business's real Google Maps embed link (Google Maps → Share → Embed a map).
3. **Swap business details** — name, address, phone, hours, menu items/prices, and review quotes throughout `index.html`.
4. **Connect the reservation form** — it currently only validates and shows a confirmation message client-side (see `script.js`). To actually receive submissions, wire it to:
   - [Formspree](https://formspree.io) (easiest, no backend needed — just change the form's action)
   - [EmailJS](https://www.emailjs.com) (sends straight to an inbox)
   - Or your own backend endpoint
5. **Add real social links** — currently placeholder `#` hrefs in the Visit section.

## Deployment (for your live demo link)

**GitHub Pages** (free, matches the "GitHub repo" deliverable):
```bash
git init
git add .
git commit -m "Amber & Rye café site"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
Then: repo Settings → Pages → Deploy from branch `main` / root.

**Netlify / Vercel**: drag-and-drop the folder onto their dashboard for an instant live URL.

## Pitch talking points (for the "short pitch explanation" deliverable)

- **Reservation form** removes friction for larger groups — no more phone tag.
- **Menu tabs** keep the page scannable instead of one long scroll, encouraging visitors to explore Bakery/Brunch they might not have searched for.
- **Embedded map + hours** answer "are they open right now?" without leaving the page — the #1 reason local searches bounce.
- **Mobile-first responsive layout** — most local searches happen on phones; nothing here breaks below 400px wide.
- **Fast, dependency-free** — no CMS or framework overhead, so it loads instantly and is cheap to host.
