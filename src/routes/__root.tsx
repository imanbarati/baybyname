import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { title: 'BaybyName — old-world names, meanings and star signs' },
      {
        name: 'description',
        content:
          'Browse a curated atlas of pre-modern names from every old-world region, with meanings, cultures and zodiac pairings.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Mulish:wght@400;600;700&display=swap',
      },
    ],
  }),
  component: RootLayout,
})

function RootLayout() {
  return (
    <>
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
      </footer>
    </>
  )
}
