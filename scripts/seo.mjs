// SEO for the built site. Page titles and descriptions live in seo/pages.json.
// Writes one HTML file per indexable page, plus sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const { origin, pages } = JSON.parse(readFileSync(new URL('../seo/pages.json', import.meta.url), 'utf8'))

const SITE_NAME = 'Cyberlink Technology'
const GOOGLE_VERIFICATION = 'B0hkVg3A4IRdIXTVswu5yC-VgSpwPHPkL3YyOBV9YFo'
// Add real profile URLs here (LinkedIn, Facebook, ...). They appear in the structured data.
const SOCIAL_PROFILES = []

const url = (path) => origin + path
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const organization = {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': url('/#organization'),
  name: SITE_NAME,
  url: url('/'),
  logo: url('/logo.png'),
  image: url('/og.png'),
  telephone: ['+91 93914 40440', '+91 93964 40440'],
  email: 'sales@cyberlinktechno.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '411 4th Floor, Panchasheela Towers, Park Ln, Kalasiguda',
    addressLocality: 'Secunderabad',
    addressRegion: 'Telangana',
    postalCode: '500003',
    addressCountry: 'IN',
  },
  ...(SOCIAL_PROFILES.length && { sameAs: SOCIAL_PROFILES }),
}

const crumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.crumb, item: url(p.path) })),
})

function schema(page) {
  const home = { crumb: 'Home', path: '/' }
  const graph = [
    organization,
    {
      '@type': 'WebPage',
      '@id': url(page.path),
      url: url(page.path),
      name: page.title,
      description: page.description,
      isPartOf: { '@id': url('/#website') },
      about: { '@id': url('/#organization') },
    },
    { '@type': 'WebSite', '@id': url('/#website'), url: url('/'), name: SITE_NAME, publisher: { '@id': url('/#organization') } },
  ]
  if (page.key === 'hardware') graph.push(crumbs([home, { crumb: 'Hardware & Services', path: page.path }]))
  if (page.key === 'software') graph.push(crumbs([home, { crumb: 'Software', path: page.path }]))
  if (page.appUrl) {
    graph.push(
      {
        '@type': 'SoftwareApplication',
        name: page.name,
        description: page.description,
        applicationCategory: 'BusinessApplication',
        url: page.appUrl,
        mainEntityOfPage: url(page.path),
        publisher: { '@id': url('/#organization') },
      },
      crumbs([home, { crumb: 'Software', path: '/software/' }, { crumb: page.name, path: page.path }]),
    )
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

function head(page) {
  const title = esc(page.title)
  const description = esc(page.description)
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url(page.path)}" />`,
    ...(page.key === 'home' ? [`<meta name="google-site-verification" content="${GOOGLE_VERIFICATION}" />`] : []),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${url(page.path)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${url('/og.png')}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${SITE_NAME} logo" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${url('/og.png')}" />`,
    `<link rel="icon" href="/favicon.ico" sizes="48x48" />`,
    `<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96.png" />`,
    `<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
    `<link rel="manifest" href="/site.webmanifest" />`,
    `<script type="application/ld+json">${schema(page)}</script>`,
  ]
  return tags.join('\n    ')
}

const notFound = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Page not found | ${SITE_NAME}</title>
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-content: center; padding: 24px; text-align: center;
        font-family: system-ui, sans-serif; color: #0a0f1c; background: #f8f9ff; }
      p { color: #464556; }
      a { color: #3830e7; font-weight: 600; margin: 0 10px; }
    </style>
  </head>
  <body>
    <h1>Page not found</h1>
    <p>This address does not exist.</p>
    <p><a href="/">Home</a><a href="/hardware/">Hardware &amp; Services</a><a href="/software/">Software</a></p>
  </body>
</html>
`

export function applySeo(out) {
  // Read each app's built page once, before any of them is rewritten.
  const template = {}
  for (const app of ['', 'hardware', 'software']) template[app] = readFileSync(join(out, app, 'index.html'), 'utf8')

  for (const page of pages) {
    const app = page.file.includes('/') ? page.file.split('/')[0] : ''
    const titleTag = /<title>[\s\S]*?<\/title>/
    if (!titleTag.test(template[app])) throw new Error(`No <title> to replace for ${page.path}`)
    const file = join(out, page.file)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, template[app].replace(titleTag, () => head(page)))
  }

  const sitemap = pages.map((p) => `  <url><loc>${url(p.path)}</loc></url>`).join('\n')
  writeFileSync(
    join(out, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`,
  )
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`)
  writeFileSync(join(out, '404.html'), notFound)
}
