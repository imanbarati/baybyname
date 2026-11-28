// Site-wide SEO helpers. Canonical URLs are only emitted when VITE_SITE_URL is
// configured at build time; publishing a guessed canonical would be worse than
// none. The sitemap and robots routes derive their origin from the live request.

const configured = (import.meta.env.VITE_SITE_URL ?? '').trim().replace(/\/$/, '')

export const SITE_URL = configured
export const SITE_NAME = 'BaybyName'
export const DEFAULT_DESCRIPTION =
  'Browse a curated atlas of pre-modern names from every old-world region, with meanings, cultures and zodiac pairings.'

export function canonical(path: string): string | undefined {
  return SITE_URL ? `${SITE_URL}${path}` : undefined
}

type SeoInput = {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  jsonLd?: Record<string, unknown>
}

export function seo({ title, description, path, type = 'website', jsonLd }: SeoInput) {
  const url = canonical(path)
  const meta = [
    { title },
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: SITE_NAME },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
  ]
  if (url) meta.push({ property: 'og:url', content: url })

  const links = url ? [{ rel: 'canonical', href: url }] : []
  const scripts = jsonLd
    ? [{ type: 'application/ld+json', children: JSON.stringify(jsonLd) }]
    : []

  return { meta, links, scripts }
}

export function breadcrumb(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonical(item.path) ?? item.path,
    })),
  }
}
