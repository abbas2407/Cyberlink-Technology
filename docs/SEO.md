# SEO

## How it works

- Page titles, descriptions and URLs: `seo/pages.json`.
- Tags, structured data, `sitemap.xml`, `robots.txt`, `404.html`: `scripts/seo.mjs`, run by `npm run build`.
- Icons and web manifest: `apps/gateway/public/`.
- Canonical host: `https://www.cyberlinktechno.com` (the bare domain already redirects to it).

**New page:** add it to `seo/pages.json` and add its rewrite to `vercel.json`. The sitemap updates on build.
The tags are added at build time, so `npm run dev` does not show them.

## After deploying: Google Search Console

1. Verify the property. The meta tag is on the home page.
   If "HTML tag" fails, the code is probably a DNS token: at your DNS provider add a `TXT` record on `@`
   with `google-site-verification=B0hkVg3A4IRdIXTVswu5yC-VgSpwPHPkL3YyOBV9YFo`, then verify a **Domain** property.
2. Sitemaps → submit `https://www.cyberlinktechno.com/sitemap.xml`.
3. URL Inspection → "Request indexing" for each of the 7 URLs.
4. Check the Pages report after a few days. Indexing is not guaranteed and can take weeks.
5. Test pages in the [Rich Results Test](https://search.google.com/test/rich-results) and
   [Schema validator](https://validator.schema.org/).

No verification HTML file was created: its name and content must come from Search Console.

## Off-page SEO (manual work, none of it is done yet)

### Keep business details identical everywhere

| Field | Value |
|---|---|
| Name | Cyberlink Technology |
| Address | 411 Panchsheela Towers, Parklane, Hyderabad 500003 (**confirm**, see below) |
| Phone | +91 93914 40440, +91 93964 40440 |
| Email | sales@cyberlinktechno.com |
| Website | https://www.cyberlinktechno.com |

The Software contact section says "Panchseela Towers, Kalasiguda, Secunderabad". Pick one spelling and one
address, then use it on the site, in `scripts/seo.mjs` and in every listing.

### Listings (in this order)

1. Google Business Profile (most important for local search).
2. Bing Places and Bing Webmaster Tools.
3. LinkedIn company page.
4. Hardware: IndiaMART, TradeIndia, Justdial, Sulekha.
5. Software: SoftwareSuggest, Techjockey, Capterra, G2, one listing per product.

### Social profiles

The site links to none today. Once they exist, add their URLs to `SOCIAL_PROFILES` in `scripts/seo.mjs`
and link them in the footer.

### Backlinks worth earning

- Brands and distributors you resell: ask for a partner or reseller listing.
- Customers: a short case study, or a "powered by" link where they agree.
- Your own product apps (`fp`, `hrms`, `agent`, `app` on cyberlink.co.in): link back to the matching page.
- Local bodies: chambers of commerce, IT and trade associations in Telangana.
- Guest articles in hospitality, HR and IT trade publications.

Do not buy links, use link farms or post fake reviews. Google penalises these.

### Content ideas

- "How to choose DDR4 or DDR5 server memory"
- "Refurbished or new server parts: what to check"
- "PF, ESIC and TDS payroll checklist for small businesses"
- "Tracking field teams: attendance, routes and privacy"
- "Guest WiFi for hotels: what to set up"

Ask happy customers for Google reviews, and answer them.
