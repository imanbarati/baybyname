import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useMemo } from 'react'
import {
  CULTURES, GENDERS, NAMES, REGIONS, ZODIACS,
  type ZodiacSign,
} from '../data/names'
import { canonical, seo } from '../lib/seo'

type Search = {
  q: string
  region: string
  culture: string
  zodiac: string
  gender: string
}

const empty: Search = { q: '', region: '', culture: '', zodiac: '', gender: '' }

function str(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

export const Route = createFileRoute('/')({
  head: () => seo({
    title: 'Browse old-world names by region, culture and star sign | BaybyName',
    description:
      'Search 70 names from 17 old-world regions with meanings, cultures and zodiac cues. Filter by region, culture, sign and gender.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Old-world name atlas',
      description: 'A curated collection of pre-modern names with meanings and zodiac cues.',
      url: canonical('/') ?? undefined,
    },
  }),
  validateSearch: (search: Record<string, unknown>): Search => ({
    q: str(search.q),
    region: str(search.region),
    culture: str(search.culture),
    zodiac: str(search.zodiac),
    gender: str(search.gender),
  }),
  component: Home,
})

function Home() {
  const search = Route.useSearch()
  const navigate = useNavigate({ from: Route.fullPath })

  const set = (patch: Partial<Search>) =>
    navigate({ search: { ...search, ...patch }, replace: true })

  const culturesForRegion = useMemo(
    () => (search.region ? CULTURES.filter((c) => NAMES.some((n) => n.region === search.region && n.culture === c)) : CULTURES),
    [search.region],
  )

  const results = useMemo(() => {
    const q = search.q.trim().toLocaleLowerCase()
    return NAMES.filter((n) => {
      if (q && !`${n.name} ${n.meaning} ${n.culture} ${n.region}`.toLocaleLowerCase().includes(q)) return false
      if (search.region && n.region !== search.region) return false
      if (search.culture && n.culture !== search.culture) return false
      if (search.zodiac && n.zodiac !== search.zodiac) return false
      if (search.gender && n.gender !== search.gender) return false
      return true
    })
  }, [search])

  const active: Array<[keyof Search, string]> = (Object.keys(search) as (keyof Search)[])
    .filter((key) => search[key] !== '')
    .map((key) => [key, search[key]])
  const hasFilters = active.length > 0

  return (
    <>
      <section className="intro">
        <p className="eyebrow">Field guide · old world</p>
        <h1>Names with a long memory.</h1>
        <p>
          A searchable atlas of names from seventeen regions and their cultures —
          each with its meaning and a zodiac sign chosen as an editorial cue.
        </p>
        <p className="count" role="status" aria-live="polite">
          {results.length} {results.length === 1 ? 'name' : 'names'} shown of {NAMES.length}
        </p>
      </section>

      <section className="controls" aria-label="Filter names">
        <div className="search-wrap">
          <label htmlFor="name-search">Search names and meanings</label>
          <input
            id="name-search"
            type="search"
            value={search.q}
            placeholder="Try 'sea', 'gold', 'river'…"
            onChange={(event) => set({ q: event.target.value })}
          />
        </div>
        <div className="filter-row">
          <div>
            <label htmlFor="region">Region</label>
            <select id="region" value={search.region} onChange={(e) => set({ region: e.target.value, culture: '' })}>
              <option value="">All regions</option>
              {REGIONS.map((region) => <option key={region} value={region}>{region}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="culture">Culture</label>
            <select id="culture" value={search.culture} onChange={(e) => set({ culture: e.target.value })}>
              <option value="">All cultures</option>
              {culturesForRegion.map((culture) => <option key={culture} value={culture}>{culture}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="zodiac">Star sign</label>
            <select id="zodiac" value={search.zodiac} onChange={(e) => set({ zodiac: e.target.value })}>
              <option value="">All signs</option>
              {ZODIACS.map((z) => <option key={z.sign} value={z.sign}>{z.glyph} {z.sign}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="gender">Gender</label>
            <select id="gender" value={search.gender} onChange={(e) => set({ gender: e.target.value })}>
              <option value="">Any</option>
              {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
        {hasFilters && (
          <div className="active-chips">
            {active.map(([key, value]) => (
              <button
                key={key}
                type="button"
                className="chip"
                onClick={() => set({ [key]: '' } as Partial<Search>)}
                aria-label={`Remove ${key} filter ${value}`}
              >
                {value} <span aria-hidden="true">×</span>
              </button>
            ))}
            <button type="button" className="chip" onClick={() => navigate({ search: empty, replace: true })}>
              Clear all
            </button>
          </div>
        )}
      </section>

      {results.length === 0 ? (
        <section className="empty" aria-live="polite">
          <h2>No names match that combination</h2>
          <p>Try a wider region, or clear a filter to see more of the atlas.</p>
          <button type="button" className="button" onClick={() => navigate({ search: empty, replace: true })}>
            Clear all filters
          </button>
        </section>
      ) : (
        <section className="grid" aria-label="Names">
          {results.map((name) => {
            const z = ZODIACS.find((item) => item.sign === (name.zodiac as ZodiacSign))
            return (
              <Link key={name.slug} to="/name/$slug" params={{ slug: name.slug }} className="card">
                <span className="card-top">
                  <h3>{name.name}</h3>
                  <span className="zodiac"><b aria-hidden="true">{z?.glyph}</b>{name.zodiac}</span>
                </span>
                <p className="meaning">{name.meaning}</p>
                <span className="tags">
                  <span className="tag">{name.region}</span>
                  <span className="tag">{name.culture}</span>
                </span>
              </Link>
            )
          })}
        </section>
      )}
    </>
  )
}
