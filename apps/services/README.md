# Cyberlink Technology: services site

Vite + React + TypeScript + Tailwind 4 + framer-motion.

```
npm run dev       # dev server
npm run build     # production build (single index.html)
npx tsc --noEmit  # type-check
```

Env (see `.env.example`): `VITE_GATEWAY_URL`, `VITE_HARDWARE_URL`.

## Content

- Software section: `src/data/software.ts` (products, features, "Built for", tech chips, links).
- Hardware and support content lives in the hardware app (`apps/hardware`): "The Infrastructure Engine" (`InfrastructureEngine.tsx`) and "What we supply / What we support" (`ServicesBlock.tsx`). The nav link "Hardware & Services" points there via `VITE_HARDWARE_URL`.

## Still to supply

- **HotelWifi features and tech stack**: `features: []` and `stack: []` in `src/data/software.ts` (marked TODO).
- **Product URLs**: `href` in `src/data/software.ts`. Current values are the live URLs already used in the old code.
- **Screenshots**: drop these files into `src/images/screenshots/`. They replace the placeholders automatically.
  - `fieldpulse.png`
  - `hotelwifi.png`
  - `cyberlinkhr.png`
  - `agentpro.png`
