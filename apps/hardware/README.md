# Cyberlink Technology: hardware showcase landing page

A single-page site for Cyberlink Technology, Hyderabad. Visitors explore server hardware (memory, drives, RAID controllers, power supplies, network cards), read descriptions, features and specs, and send a quote request. Nothing is sold online.

Stack: Vite, React 18, TypeScript, Tailwind v4, Framer Motion, Lenis, Zustand (UI state only).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
```

Any other URL redirects to `/`.

## Replace the sample component data

`src/data/components.ts` holds the five components shown in the teardown section and the detail drawer: description, features, specs, compatible brands and popular parts. It is sample content. Check every spec before launch. Part numbers are only filled in where they are well known. Everything else says "On request".

Hotspot positions and the short panel text are in `src/data/site.ts`. Quote form options are in `src/data/quote.ts`.

## Connect the quote form (5 minutes)

The form posts JSON to the URL in `VITE_QUOTE_ENDPOINT`. Without it, or if the request fails, the visitor gets a "Send via WhatsApp" and "Send via Email" panel with the request pre-filled, so nothing is lost.

1. Copy `.env.example` to `.env.local`.
2. Pick a service:
   - **Web3Forms:** create a free access key for `sales@cyberlinktechno.com`, then set
     `VITE_QUOTE_ENDPOINT=https://api.web3forms.com/submit` and `VITE_QUOTE_ACCESS_KEY=<your key>`.
   - **Formspree:** create a form, then set `VITE_QUOTE_ENDPOINT=https://formspree.io/f/<your id>`. Leave the key empty.
3. Restart `npm run dev`, or rebuild for production.

The payload contains `to`, `subject`, `from_name`, `email`, a readable `message`, and the full `payload` object. Code: `src/lib/submitQuote.ts`.

## Images to add (public/images)

Until these exist, the site shows built-in illustrations.

| File | Size | Shot |
|---|---|---|
| hero.jpg | 1600x1200 | Three-quarter view of an open rack server on a bright bench |
| server-topdown.png | 2000x1200 | Top-down open server, dark background. Re-check hotspot positions in `src/data/site.ts` |
| cat-memory.png | 1000x900 | ECC server RAM, light tinted background (drawer image for Memory) |
| cat-drives.png | 1000x900 | HDD and SSD stack (drawer image for Drives) |
| product-raid.png | 1200x1200 | RAID controller card (drawer image for RAID) |
| cat-power.png | 1000x900 | Hot-plug power supply (drawer image for Power supply) |
| cat-networking.png | 1000x900 | Network card with SFP+ (drawer image for Network card) |
| about-technician.jpg | 1400x1600 | Technician testing server drives at a bright bench |
| logo.png | any | Transparent logo. Rebuild from a flat image with `node scripts/make-logo.mjs in.jpg public/logo.png` |

## Structure

```
src/components/layout   header, footer, mobile menu and bar, cursor, preloader, WhatsApp button
src/components/home     hero, inside-a-server teardown, about, closing band
src/components/quote    quote modal
src/components/components   component detail drawer
src/components/ui       Reveal, SplitText, Magnetic, Img, Logo, illustrations
src/data                components, site, quote options
src/lib                 ui store (openQuote), scroll helper, submitQuote
```

Any button can open the quote form pre-filled: `openQuote({ category, productName, spec })` from `src/lib/ui.ts`.

## Motion and accessibility

Framer Motion for animation, Lenis smooth scroll, custom cursor, tilt and the pinned teardown run on desktop only. All of it is off under `prefers-reduced-motion`. Overlays trap focus, close on Esc, and are labelled dialogs.
