import { createFileRoute, Link } from '@tanstack/react-router'
import { findByName, NAMES, ZODIACS } from '../../data/names'
import { breadcrumb, seo } from '../../lib/seo'
import ShareButton from '../../components/ShareButton'

// Comparison touchpoint: surface other atlas entries that share a word in the
// meaning. Community name-advice threads are about choosing between options,
// so a name page should offer a concrete next comparison rather than a dead end.
const STOP_WORDS = new Set([
  'the', 'and', 'with', 'from', 'that', 'this', 'name', 'names', 'gods', 'god',
  'one', 'for', 'its', 'who', 'was', 'are', 'has', 'into', 'meaning', 'means',
  'called', 'known', 'given', 'derived', 'often', 'also', 'used', 'word',
])

function relatedByMeaning(meaning: string, slug: string) {
  const words = meaning.toLocaleLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3 && !STOP_WORDS.has(w))
  for (const word of words) {
    const names = NAMES.filter((n) => n.slug !== slug && `${n.name} ${n.meaning}`.toLocaleLowerCase().includes(word))
    if (names.length) return { word, names: names.slice(0, 6) }
  }
  return null
}

export const Route = createFileRoute('/name/$slug')({
  head: ({ params }) => {
    const name = findByName(params.slug)
    if (!name) {
      return seo({
        title: 'Name not found | BaybyName',
        description: 'This name is not in the BaybyName atlas.',
        path: `/name/${params.slug}`,
      })
    }
    const path = `/name/${name.slug}`
    return seo({
      title: `${name.name} — meaning, origin and zodiac | BaybyName`,
      description: `${name.name}: ${name.meaning}. A ${name.culture} name from ${name.region}, paired with ${name.zodiac}.`,
      path,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'DefinedTerm',
            name: name.name,
            description: name.meaning,
            inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'BaybyName old-world name atlas' },
          },
          breadcrumb([
            { name: 'Names', path: '/' },
            { name: name.name, path },
          ]),
        ],
      },
    })
  },
  component: NameDetail,
})

function NameDetail() {
  const { slug } = Route.useParams()
  const name = findByName(slug)

  if (!name) {
    return (
      <section className="empty">
        <h2>That name is not in the atlas</h2>
        <p>It may have been renamed. Browse the full collection instead.</p>
        <Link to="/" className="button">Browse all names</Link>
      </section>
    )
  }

  const z = ZODIACS.find((item) => item.sign === name.zodiac)
  const neighbours = NAMES.filter((n) => n.region === name.region && n.slug !== name.slug).slice(0, 4)
  const related = relatedByMeaning(name.meaning, name.slug)

  return (
    <article className="detail">
      <p className="eyebrow">{name.region} · {name.culture}</p>
      <h1 className="hero-name">{name.name}</h1>
      <div className="detail-meta">
        <span className="tag">{name.gender}</span>
        <span className="tag">{name.culture}</span>
        <span className="tag">{name.region}</span>
      </div>

      <section className="detail-panel" aria-labelledby="meaning-heading">
        <h2 id="meaning-heading">Meaning</h2>
        <p>{name.meaning}</p>
      </section>

      <section className="detail-panel" aria-labelledby="sign-heading">
        <h2 id="sign-heading">Zodiac cue</h2>
        <div className="zodiac-strip">
          <b aria-hidden="true">{z?.glyph}</b>
          <span>{name.zodiac} · {z?.dates} · {z?.element}</span>
        </div>
        <p className="meaning">
          Zodiac pairings here are an editorial index of a name's character, not a claim
          about a person's fate or birth chart.
        </p>
      </section>

      {neighbours.length > 0 && (
        <section className="detail-panel" aria-labelledby="near-heading">
          <h2 id="near-heading">Also from {name.region}</h2>
          <div className="tags">
            {neighbours.map((n) => (
              <Link key={n.slug} to="/name/$slug" params={{ slug: n.slug }} className="chip">{n.name}</Link>
            ))}
          </div>
        </section>
      )}

      {related && (
        <section className="detail-panel" aria-labelledby="related-heading">
          <h2 id="related-heading">Names with a similar meaning</h2>
          <p className="meaning">Other entries whose meaning also carries “{related.word}” — useful when weighing one name against another.</p>
          <div className="tags">
            {related.names.map((n) => (
              <Link key={n.slug} to="/name/$slug" params={{ slug: n.slug }} className="chip">{n.name}</Link>
            ))}
          </div>
        </section>
      )}

      <section className="detail-panel" aria-labelledby="share-heading">
        <h2 id="share-heading">Share or contribute</h2>
        <p className="meaning">Send this name to someone choosing, or suggest an addition to the atlas.</p>
        <div className="tags">
          <ShareButton path={`/name/${name.slug}`} label={name.name} />
          <a
            className="chip"
            href={`https://github.com/imanbarati/baybyname/issues/new?title=Suggest%20a%20name&body=Name%3A%20%0ARegion%3A%20%0ACulture%3A%20%0AMeaning%3A%20%0ASource%3A%20`}
            target="_blank"
            rel="noreferrer"
          >
            Suggest a name
          </a>
        </div>
      </section>

      <p style={{ marginTop: 'var(--s6)' }}>
        <Link to="/" className="button button-quiet">← Back to the atlas</Link>
      </p>
    </article>
  )
}
