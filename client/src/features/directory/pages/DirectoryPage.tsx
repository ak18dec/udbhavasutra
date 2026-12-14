import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { familyMembers, type FamilyMember } from '../data/peopleData'
import '../styles/directory.css'

const segments = [
  { id: 'all', label: 'All', count: 48 },
  { id: 'ancestors', label: 'Direct Ancestors', count: 14 },
  { id: 'paternal', label: 'Paternal Branch', count: 22 },
  { id: 'maternal', label: 'Maternal Branch', count: 19 },
  { id: 'review', label: 'Awaiting Review', count: 3 },
]

function MemberCard({ person }: { person: FamilyMember }) {
  const isSelf = person.id === 'aarav'
  const isAwaitingReview = person.status === 'Awaiting Review'

  return (
    <article
      className={`directory-card plate${isSelf ? ' directory-card--self' : ''}${isAwaitingReview ? ' directory-card--review' : ''}`}
    >
      <div className="directory-card__content">
        <div className="directory-card__identity">
          <Link
            className="directory-card__person"
            to={`/app/individual/${person.id}`}
            aria-label={`View ${person.name}`}
          >
            <span
              className={`directory-card__avatar${isAwaitingReview ? ' directory-card__avatar--review' : ''}`}
            >
              {person.initials}
            </span>

            <span className="directory-card__name-wrap">
              <strong>{person.name}</strong>
              <small>{person.relation}</small>
            </span>
          </Link>

          <span
            className={`directory-status directory-status--${isAwaitingReview ? 'review' : person.status.toLowerCase()}`}
          >
            {person.status}
          </span>
        </div>

        <div className="directory-card__facts">
          <div>
            <span className="eyebrow">Blood group</span>
            <strong>{person.bloodGroup}</strong>
          </div>

          <div>
            <span className="eyebrow">Completeness</span>
            <strong className={isAwaitingReview ? 'directory-card__review-value' : ''}>
              {person.completeness}%
            </strong>
          </div>
        </div>
      </div>

      <footer className="directory-card__footer">
        <Link to={`/app/individual/${person.id}`}>
          {isAwaitingReview
            ? 'Verify connection'
            : isSelf
              ? 'Open My Profile'
              : 'View Profile'}{' '}
          →
        </Link>

        <Link to="/app/connections">
          {isAwaitingReview ? 'Trace path' : 'Compare'}
        </Link>
      </footer>
    </article>
  )
}

export function DirectoryPage() {
  const [query, setQuery] = useState('')
  const [generation, setGeneration] = useState('all')
  const [provenance, setProvenance] = useState('all')
  const [segment, setSegment] = useState('all')
  const [view, setView] = useState<'grid' | 'table'>('grid')

  const filteredPeople = useMemo(() => {
    const search = query.trim().toLowerCase()

    return familyMembers.filter((person) => {
      const matchesSearch =
        !search ||
        [
          person.name,
          person.relation,
          person.location,
          person.bloodGroup,
          person.branch,
          person.vocation,
        ].some((value) => value.toLowerCase().includes(search))

      const matchesGeneration =
        generation === 'all' || person.generation === generation

      const matchesProvenance =
        provenance === 'all' ||
        (provenance === 'verified' && person.status === 'Verified') ||
        (provenance === 'self-reported' &&
          person.bloodGroup.includes('Self-reported')) ||
        (provenance === 'review' && person.status !== 'Verified')

      const matchesSegment =
        segment === 'all' ||
        (segment === 'ancestors' && person.directAncestor) ||
        (segment === 'paternal' && person.branch === 'Paternal') ||
        (segment === 'maternal' && person.branch === 'Maternal') ||
        (segment === 'review' && person.status === 'Awaiting Review')

      return (
        matchesSearch &&
        matchesGeneration &&
        matchesProvenance &&
        matchesSegment
      )
    })
  }, [generation, provenance, query, segment])

  const clearFilters = () => {
    setQuery('')
    setGeneration('all')
    setProvenance('all')
    setSegment('all')
  }

  return (
    <main className="directory-page">
      <div className="directory-workspace">
        <section className="directory-heading">
          <div className="directory-heading__copy">
            <span className="eyebrow">
              Family Archive Directory · 48 Individuals
            </span>
            <h1>People &amp; Lineage Registry</h1>
            <p>
              Search names, relationships, blood groups and places, or explore a
              family branch.
            </p>
          </div>

          <div
            className="directory-view-switch"
            role="group"
            aria-label="Directory display"
          >
            <button
              type="button"
              className={view === 'grid' ? 'directory-view-switch__active' : ''}
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
            >
              Grid View
            </button>

            <button
              type="button"
              className={view === 'table' ? 'directory-view-switch__active' : ''}
              aria-pressed={view === 'table'}
              onClick={() => setView('table')}
            >
              Table View
            </button>
          </div>
        </section>

        <section
          className="directory-search-filters"
          aria-label="Search and filter people"
        >
          <div className="directory-search-row">
            <label className="directory-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                aria-label="Search family directory"
                placeholder="Search names, relationships, blood groups or locations..."
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
              />
            </label>

            <label className="directory-select-label">
              <span className="directory-sr-only">
                Filter by generation
              </span>
              <select
                value={generation}
                onChange={(event) =>
                  setGeneration(event.currentTarget.value)
                }
              >
                <option value="all">All Generations (G1–G4)</option>
                <option value="G1">G1 · Great-Grandparents</option>
                <option value="G2">G2 · Grandparents</option>
                <option value="G3">G3 · Parents</option>
                <option value="G4">G4 · Current Generation</option>
              </select>
            </label>

            <label className="directory-select-label">
              <span className="directory-sr-only">
                Filter by verification status
              </span>
              <select
                value={provenance}
                onChange={(event) =>
                  setProvenance(event.currentTarget.value)
                }
              >
                <option value="all">All Provenance States</option>
                <option value="verified">Verified Only</option>
                <option value="self-reported">Self-reported</option>
                <option value="review">Inferred / Awaiting Review</option>
              </select>
            </label>
          </div>

          <div
            className="directory-segments"
            aria-label="Quick directory filters"
          >
            {segments.map(({ id, label, count }) => (
              <button
                type="button"
                key={id}
                aria-pressed={segment === id}
                className={`directory-segment${segment === id ? ' directory-segment--active' : ''}${id === 'review' ? ' directory-segment--review' : ''}`}
                onClick={() => setSegment(id)}
              >
                {label} ({count})
              </button>
            ))}
          </div>
        </section>

        {view === 'grid' ? (
          <section
            className="directory-grid"
            aria-label={`${filteredPeople.length} people`}
          >
            {filteredPeople.map((person) => (
              <MemberCard key={person.id} person={person} />
            ))}
          </section>
        ) : (
          <div className="directory-table-wrap plate">
            <table className="directory-table">
              <thead>
                <tr>
                  <th>Individual</th>
                  <th>Relationship</th>
                  <th>Location</th>
                  <th>Blood group</th>
                  <th>Completeness</th>
                  <th>Provenance</th>
                </tr>
              </thead>

              <tbody>
                {filteredPeople.map((person) => (
                  <tr key={person.id}>
                    <td>
                      <Link to={`/app/individual/${person.id}`}>
                        <span className="directory-table__avatar">
                          {person.initials}
                        </span>
                        {person.name}
                      </Link>
                    </td>
                    <td>{person.relation}</td>
                    <td>{person.location}</td>
                    <td>{person.bloodGroup}</td>
                    <td>{person.completeness}%</td>
                    <td>
                      <span
                        className={`directory-status directory-status--${person.status === 'Awaiting Review' ? 'review' : person.status.toLowerCase()}`}
                      >
                        {person.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredPeople.length === 0 && (
          <div className="directory-empty plate">
            <strong>No family members match those filters.</strong>
            <p>
              Try a different name, relationship, generation or provenance
              state.
            </p>
            <button type="button" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}

        <footer className="directory-results">
          <span>
            Showing {filteredPeople.length} of 48 documented family members
          </span>
          <span>Records include source and verification provenance</span>
        </footer>
      </div>
    </main>
  )
}