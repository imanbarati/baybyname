import { createFileRoute } from '@tanstack/react-router'
import { getRequestUrl } from '@tanstack/react-start/server'
import { NAMES } from '../data/names'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const origin = getRequestUrl().origin
        const today = new Date().toISOString().slice(0, 10)
        const entry = (path: string, priority: string, changefreq = 'monthly') =>
          [
            '  <url>',
            `    <loc>${origin}${path}</loc>`,
            `    <lastmod>${today}</lastmod>`,
            `    <changefreq>${changefreq}</changefreq>`,
            `    <priority>${priority}</priority>`,
            '  </url>',
          ].join('\n')

        const urls = [
          entry('/', '1.0', 'weekly'),
          entry('/zodiacs', '0.7'),
          entry('/about', '0.6'),
          ...NAMES.map((name) => entry(`/name/${name.slug}`, '0.8')),
        ]

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          '</urlset>',
          '',
        ].join('\n')

        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
