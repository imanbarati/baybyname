import { createRootRoute, HeadContent, Link, Outlet } from '@tanstack/react-router'
import '../styles.css'
import { canonical, DEFAULT_DESCRIPTION, seo, SITE_NAME } from '../lib/seo'

export const Route = createRootRoute({
  head: () => {
    const base = seo({
      title: 'BaybyName — old-world names, meanings and star signs',
      description: DEFAULT_DESCRIPTION,
      path: '/',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        url: canonical('/') ?? undefined,
      },
    })
    return {
      ...base,
      // Child routes provide their own canonical and og:url. Keeping the
      // site-wide ones would emit two canonical tags on every inner page.
      meta: base.meta.filter((tag) => !('property' in tag && tag.property === 'og:url')),
      links: [
        ...base.links.filter((link) => link.rel !== 'canonical'),
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Mulish:wght@400;600;700&display=swap',
        },
      ],
    }
  },
  component: RootLayout,
})

function RootLayout() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="aurora" aria-hidden="true" />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="shell topbar">
        <Link to="/" className="brand">Bayby<span>Name</span></Link>
        <nav className="topnav" aria-label="Main navigation">
          <Link to="/" activeProps={{ 'aria-current': 'page' }}>Names</Link>
          <Link to="/zodiacs" activeProps={{ 'aria-current': 'page' }}>Zodiacs</Link>
          <Link to="/about" activeProps={{ 'aria-current': 'page' }}>About</Link>
        </nav>
      </header>
      <main id="main" className="shell">
        <Outlet />
      </main>
      <footer className="shell footer">
        <p>BaybyName — an editorial atlas of old-world names. Zodiac pairings are a creative index, not astrology.</p>
        <p>
          <a href="https://github.com/imanbarati/baybyname/issues/new?title=Suggest%20a%20name" target="_blank" rel="noreferrer">
            Suggest a name
          </a>
        </p>
      </footer>
      </body>
    </html>
  )
}
