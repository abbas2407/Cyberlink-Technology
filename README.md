# Cyberlink Technology

Three apps, one domain.

| Path | App | Folder |
|---|---|---|
| `/` | Gateway (choose a division) | `apps/gateway` |
| `/hardware` | Hardware & Services | `apps/hardware` |
| `/software` | Software | `apps/services` |

## Deploy (Vercel)

One project, Root Directory = repo root. `vercel.json` sets the build (`npm run build`) and the output folder (`dist`).
No environment variables are needed: links between the sites are relative paths.

## Local development

Run each app in its own terminal (`npm install` then `npm run dev` inside the folder). In dev each app runs at its own port
and `.env.development` points the cross-links at those ports. Production builds ignore that file.

## Full build

```
node scripts/build.mjs
```

Output is `dist/`, laid out as the table above.

## SEO

Titles, descriptions, sitemap and robots.txt come from the build. See [docs/SEO.md](docs/SEO.md).
