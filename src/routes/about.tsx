import { createFileRoute } from '@tanstack/react-router'
import { CULTURES, NAMES, REGIONS } from '../data/names'
import { canonical, seo } from '../lib/seo'

export const Route = createFileRoute('/about')({
  head: () => seo({
    title: 'About the name collection | BaybyName',
    description: 'How the BaybyName atlas is built: regions, cultures, meanings and editorial zodiac cues.',
    path: '/about',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About BaybyName',
      url: canonical('/about') ?? undefined,
    },
  }),
  component: About,
})

function About() {
  return (
    <article className="detail">
      <p className="eyebrow">About the collection</p>
      <h1>How the atlas is built.</h1>
      <p style={{ marginTop: 'var(--s5)' }}>
        BaybyName is a curated, static collection of {NAMES.length} names drawn from{' '}
        {REGIONS.length} old-world regions and {CULTURES.length} cultures. Every entry
        carries a short meaning, a region, a culture, a gender label and a zodiac cue.
      </p>
      <section className="detail-panel" aria-labelledby="scope-heading">
        <h2 id="scope-heading">What is included</h2>
        <p>
          Pre-modern naming traditions: Aegean, Roman and Iberian, Celtic, Norse, Slavic,
          Hittite, ancient Egyptian, Levantine, Mesopotamian, pre-Islamic Iranian, Sanskrit,
          Chinese, Japanese, Korean, Aztec and Maya, Andean, West and Southern African, and
          Māori and Hawaiian. Islamic and Arabic-origin names are outside this collection.
        </p>
      </section>
      <section className="detail-panel" aria-labelledby="signs-heading">
        <h2 id="signs-heading">About the star signs</h2>
        <p>
          A sign is a reading aid — a shortcut for the mood of a meaning — rather than an
          astrological prediction. Dates shown are the conventional tropical zodiac ranges.
        </p>
      </section>
      <section className="detail-panel" aria-labelledby="data-heading">
        <h2 id="data-heading">Data and corrections</h2>
        <p>
          The dataset lives in <code>src/data/names.ts</code> and is versioned with the app.
          Meanings are concise English glosses, not exhaustive etymologies. Corrections and
          additions are welcome through GitHub issues and pull requests.
        </p>
      </section>
    </article>
  )
}
