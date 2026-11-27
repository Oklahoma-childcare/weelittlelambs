# Wee Little Lambs — Grove, Oklahoma

A complete five-page responsive, static website for Wee Little Lambs in Grove, Oklahoma. This is an independent informational site, not an official operator-managed site.

## Pages
- `/` — Home
- `/our-heart/` — Our Heart
- `/care-and-ages/` — Care & Ages
- `/questions/` — Questions
- `/contact/` — Contact

## Local and Network preview
Requires Node.js 18+. No npm install or third-party dependencies required.

```powershell
npm run dev
```

The terminal prints the actual Local and Network URLs, e.g. `Local: http://localhost:5173/` and `Network: http://192.168.1.10:5173/`. Use the Network URL on another device on the **same Wi-Fi**. Ensure your firewall permits inbound connections to the chosen port. Do not share the development server on the public internet.

## Build / deploy

```powershell
npm run build
```

This copies the complete site to `dist/`. Vercel framework: **Other**; build command: `npm run build`; output directory: `dist`; root directory: the folder containing `package.json`. The bundled `vercel.json` already uses these settings. No SPA rewrite is necessary because every page has its own `index.html`.

## Editing

- Business contacts are repeated across each of the five page HTML files. For cross-site updates, edit all page footers and related SEO data.
- `site.css` owns all colors, layout, and mobile styles.
- `site.js` owns the mobile menu.
- The supplied logo is used **unaltered** in `assets/wee-little-lambs-logo.png`.
- Photographs are illustrative stock images loaded from Pexels; they are *not* photos of the actual center. If remote images are blocked, gradient fallback typography remains.
- Facebook link in every footer is `https://www.facebook.com/WLLChristianChildcare/` from the master spreadsheet. Independent ownership verification was limited.
- No Instagram was listed or verified, so none is displayed.
- Never publish licensed capacity.
- Source data is not proof of current operating hours, director, star-level, fees, ages, or enrollment. Confirm changes with the provider.

See `UNVERIFIED-ITEMS-AUDIT.md` for sources and unresolved discrepancies.
