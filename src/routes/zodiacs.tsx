import { createFileRoute, Link } from '@tanstack/react-router'
import { NAMES, ZODIACS } from '../data/names'

export const Route = createFileRoute('/zodiacs')({
  component: Zodiacs,
})

function Zodiacs() {
  return (
    <>
      <section className="intro">
        <p className="eyebrow">Reference</p>
        <h1>Twelve signs, one index.</h1>
        <p>Each name in the atlas carries a sign chosen for the character of its meaning. Pick a sign to see its names.</p>
      </section>
      <section className="zodiac-grid" aria-label="Zodiac signs">
        {ZODIACS.map((z) => {
          const count = NAMES.filter((n) => n.zodiac === z.sign).length
          return (
            <Link
              key={z.sign}
              to="/"
              search={{ q: '', region: '', culture: '', zodiac: z.sign, gender: '' }}
              className="zodiac-tile"
            >
              <b aria-hidden="true">{z.glyph} {z.sign}</b>
              <span>{z.dates}</span>
              <span style={{ display: 'block' }}>{z.element} · {count} names</span>
            </Link>
          )
        })}
      </section>
    </>
  )
}
