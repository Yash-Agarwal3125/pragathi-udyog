# Pragathi Udyog website

## Project
Website for **Pragathi Udyog**, an authorised **RAK** dealership in **Sikar, Rajasthan**.
Site is **primarily for phones**: design, build and test mobile-first (~390px wide), desktop is secondary.

## Final site structure (once a concept is chosen)
- Landing page (home) + a separate tab/page for each product category the shop sells.
- Contact info (address, phone, WhatsApp, hours) at the **end of every page**.

## Current phase: full website (client chose Marble & Gold, Burgundy & Rose scheme)
- Real site lives in `site/` (`site/index.html`, one page per product category, `site.css`, `site.js`). Live: https://yash-agarwal3125.github.io/pragathi-udyog/site/
- Landing is image-led with almost no text: slow linear auto-scrolling carousel of finished spaces (CSS transform only, **no fades/zoom/per-card effects**, it was jittery on phones), RAK logo, product tiles. Do not add animation to the carousel.
- Contact details and the product list are defined once at the top of `site/site.js` (`CONTACT`, `CATS`). Swap placeholders there. Contact footer is injected at the end of every page.
- `site/img/rak-logo*.svg` are PLACEHOLDERS; replace with the official RAK logo files supplied by the client/RAK.
- Test checklist before pushing: phone widths 390/360/320, contrast of text vs background (esp. text over photos), tap targets >= 44px, no sideways scroll, console clean, carousel steady. Bump `?v=N` on css/js links in each page when changing them.

## Earlier phase: design-concept demo (kept at repo root)
- `index.html` is a hub listing every design (8) with 4 colour schemes each; dots open a scheme via `?t=N`. Every page has a palette picker (top right, driven by `window.THEMES` + `html[data-t]` CSS vars) and a **back button** ("All designs") top left.
- One page per design, `concept-N-name.html`. Polished, no mistakes, with animations/effects where the design calls for them. To add a scheme: add a `html[data-t="N"]{--vars}` block and a `THEMES` entry, and the matching dot in `index.html`.
- Placeholder (boilerplate) photos only: `img/` (Unsplash). Contact details are placeholders (`+91 98XXX XXXXX`, `wa.me/910000000000`) until the client supplies real ones.
- Product categories are an assumption (floor tiles, wall tiles, sanitaryware, faucets & fittings, slabs). Confirm with the client.

## Tech and hosting
- Plain static HTML/CSS/JS, no build step. Shared files: `common.css`, `common.js`.
- Hosted on GitHub Pages from `main` (root): https://yash-agarwal3125.github.io/pragathi-udyog/
- Repo: https://github.com/Yash-Agarwal3125/pragathi-udyog. Push to `main` to deploy (takes ~1 min).

## Rules
1. Mobile first. Test every change at phone size (resize the Chrome window to ~390x844) before saying it's done.
2. Test with **Claude in Chrome**: load the `claude-in-chrome` skill first, call `tabs_context_mcp`, open a new tab, check the console for errors, and screenshot each page. Use it for design/colour inspiration too.
3. Load the **ponytail** skill for builds (fewest files, native CSS/HTML over libraries, no unrequested abstractions) but never cut polish, accessibility basics, or responsiveness the client asked for.
4. Use `ponytail:ponytail-review` / `code-review` before big pushes; use `dataviz` only if charts are ever added.
5. Commit and push only when asked. Never commit secrets. Keep contact info consistent across pages.
6. Respect `prefers-reduced-motion`. Tap targets >= 44px. Use `tel:` and `wa.me` links for contact.
