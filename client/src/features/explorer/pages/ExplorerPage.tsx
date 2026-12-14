import { useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import './explorer.css'

const people = [
  {
    id: 'raghavan', x: 320, y: 180, initials: 'RD', name: 'Raghavan Deshmukh', label: 'Raghavan Deshmukh', dates: '1936–2018',
    generation: 'G2', role: 'Paternal Grandfather', bloodGroup: 'B+ (Confirmed)', vocation: 'Historian & Author',
    location: 'Pune', status: 'Verified', type: 'focus',
    connected: [['Savitri Deshmukh', 'Spouse'], ['Vikram Deshmukh', 'Son'], ['Vasudha Rao', 'Sister']],
  },
  {
    id: 'savitri', x: 500, y: 180, initials: 'SD', name: 'Savitri Deshmukh', label: 'Savitri (Spouse)', dates: '1938–2021',
    generation: 'G2', role: 'Paternal Grandmother', bloodGroup: 'O+ (Confirmed)', vocation: 'Teacher',
    location: 'Pune', status: 'Verified', type: 'spouse',
    connected: [['Raghavan Deshmukh', 'Spouse'], ['Vikram Deshmukh', 'Son']],
  },
  {
    id: 'vikram', x: 320, y: 290, initials: 'VD', name: 'Vikram Deshmukh', label: 'Vikram (Son)', dates: '1963–present',
    generation: 'G3', role: 'Son', bloodGroup: 'O+ (Confirmed)', vocation: 'Mechanical Engineer',
    location: 'Pune', status: 'Verified', type: 'direct',
    connected: [['Raghavan Deshmukh', 'Father'], ['Meera Deshmukh', 'Spouse'], ['Aarav Deshmukh', 'Son']],
  },
  {
    id: 'aarav', x: 210, y: 345, initials: 'AD', name: 'Aarav Deshmukh', label: 'Aarav (You)', dates: '1994–present',
    generation: 'G4', role: 'Grandson', bloodGroup: 'O+ (Confirmed)', vocation: 'Product Designer',
    location: 'Bengaluru', status: 'Verified', type: 'direct',
    connected: [['Vikram Deshmukh', 'Father'], ['Ananya Deshmukh', 'Sister']],
  },
  {
    id: 'ananya', x: 430, y: 345, initials: 'AnD', name: 'Ananya Deshmukh', label: 'Ananya', dates: '1997–present',
    generation: 'G4', role: 'Granddaughter', bloodGroup: 'A+ (Self-reported)', vocation: 'Architect',
    location: 'Mumbai', status: 'Verified', type: 'direct',
    connected: [['Vikram Deshmukh', 'Father'], ['Aarav Deshmukh', 'Brother']],
  },
  {
    id: 'vasudha', x: 170, y: 120, initials: 'VR', name: 'Vasudha Rao', label: 'Vasudha (Sister)', dates: '1942–present',
    generation: 'G2', role: 'Paternal Great-Aunt', bloodGroup: 'Not recorded', vocation: 'Retired',
    location: 'Satara', status: 'Verified', type: 'extended',
    connected: [['Raghavan Deshmukh', 'Sister'], ['Devika Rao', 'Aunt']],
  },
  {
    id: 'arun', x: 120, y: 230, initials: 'AR', name: 'Arun Rao', label: 'Arun Rao', dates: '1965–present',
    generation: 'G3', role: 'Cousin', bloodGroup: 'Not recorded', vocation: 'Not recorded',
    location: 'Satara', status: 'Reviewed', type: 'extended',
    connected: [['Vasudha Rao', 'Son'], ['Devika Rao', 'Father']],
  },
  {
    id: 'devika', x: 150, y: 320, initials: 'DR', name: 'Devika Rao', label: 'Devika', dates: '1992–present',
    generation: 'G4', role: 'Second Cousin Once Removed', bloodGroup: 'Not recorded', vocation: 'Not recorded',
    location: 'Pune', status: 'Inferred', type: 'unverified',
    connected: [['Arun Rao', 'Father']],
  },
] as const

const relationships = [
  { id: 'biological', label: 'Biological' },
  { id: 'marital', label: 'Marital' },
  { id: 'adoptive', label: 'Adoptive' },
  { id: 'unverified', label: 'Unverified' },
]

const edges = [
  { from: 'raghavan', to: 'savitri', type: 'marital' },
  { from: 'raghavan', to: 'vikram', type: 'biological' },
  { from: 'vikram', to: 'aarav', type: 'biological' },
  { from: 'vikram', to: 'ananya', type: 'biological' },
  { from: 'raghavan', to: 'vasudha', type: 'biological' },
  { from: 'vasudha', to: 'arun', type: 'biological' },
  { from: 'arun', to: 'devika', type: 'unverified' },
]

const generationFilters = ['All (G1–G4)', 'G1', 'G2', 'G3', 'G4']

type Person = (typeof people)[number]

export function ExplorerPage() {
  const [selected, setSelected] = useState<Person>(people[0])
  const [view, setView] = useState('Relationship Graph')
  const [generation, setGeneration] = useState('All (G1–G4)')
  const [visibleRelationships, setVisibleRelationships] = useState(
    relationships.map(({ id }) => id),
  )
  const [zoom, setZoom] = useState(100)

  const toggleRelationship = (relationship: string) => {
    setVisibleRelationships((current) =>
      current.includes(relationship)
        ? current.filter((item) => item !== relationship)
        : [...current, relationship],
    )
  }

  const selectPerson = (person: Person) => {
    setSelected(person)
  }

  const handleNodeKeyDown = (
    event: KeyboardEvent<SVGGElement>,
    person: Person,
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      selectPerson(person)
    }
  }

  return (
    <main className="explorer-page">
      <div className="explorer-workspace">
        <section
          className="explorer-viewbar"
          aria-label="Graph view and relationship filters"
        >
          <div
            className="explorer-view-tabs"
            role="tablist"
            aria-label="Graph view mode"
          >
            {[
              'Family Tree',
              'Relationship Graph',
              'Ancestor View',
              'Descendant View',
              '3D Universe',
            ].map((viewName) => (
              <button
                aria-selected={view === viewName}
                className={
                  view === viewName
                    ? 'explorer-view-tab explorer-view-tab--active'
                    : 'explorer-view-tab'
                }
                key={viewName}
                onClick={() => setView(viewName)}
                role="tab"
                type="button"
              >
                {viewName}
              </button>
            ))}
          </div>

          <div
            className="explorer-relationship-filters"
            aria-label="Relationship types"
          >
            {relationships.map(({ id, label }) => (
              <button
                aria-pressed={visibleRelationships.includes(id)}
                className={`explorer-filter explorer-filter--${id}${
                  visibleRelationships.includes(id)
                    ? ' explorer-filter--enabled'
                    : ''
                }`}
                key={id}
                onClick={() => toggleRelationship(id)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        <div className="explorer-layout">
          <section
            className="explorer-graph-panel plate"
            aria-label="Interactive family graph"
          >
            <header className="explorer-graph-toolbar">
              <span>
                Selected: {selected.name} ({selected.dates}) · {selected.role}
              </span>

              <div
                className="explorer-zoom-controls"
                aria-label="Graph zoom controls"
              >
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() =>
                    setZoom((current) => Math.min(current + 10, 140))
                  }
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() =>
                    setZoom((current) => Math.max(current - 10, 60))
                  }
                >
                  −
                </button>
                <button
                  type="button"
                  aria-label="Center graph"
                  onClick={() => setZoom(100)}
                >
                  ⌖
                </button>
                <span>{zoom}%</span>
              </div>
            </header>

            <div className="explorer-canvas">
              <svg
                className="explorer-graph"
                viewBox="0 0 800 400"
                role="group"
                aria-label={`${view} of the Deshmukh family, centered on ${selected.name}`}
              >
                <g
                  className="explorer-orbits"
                  transform={`scale(${zoom / 100})`}
                >
                  <circle cx="320" cy="180" r="105" />
                  <circle cx="320" cy="180" r="185" />
                </g>

                <g
                  className="explorer-edges"
                  transform={`scale(${zoom / 100})`}
                >
                  {edges.map((edge) => {
                    const from = people.find(
                      (person) => person.id === edge.from,
                    )
                    const to = people.find(
                      (person) => person.id === edge.to,
                    )

                    if (!from || !to) return null

                    const generationVisible =
                      generation === 'All (G1–G4)' ||
                      from.generation === generation ||
                      to.generation === generation

                    const relationshipVisible =
                      visibleRelationships.includes(edge.type)

                    return (
                      <line
                        className={`explorer-edge explorer-edge--${edge.type}${
                          generationVisible && relationshipVisible
                            ? ''
                            : ' explorer-element--muted'
                        }`}
                        key={`${edge.from}-${edge.to}`}
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                      />
                    )
                  })}
                </g>

                <g
                  className="explorer-nodes"
                  transform={`scale(${zoom / 100})`}
                >
                  {people.map((person) => {
                    const generationVisible =
                      generation === 'All (G1–G4)' ||
                      person.generation === generation

                    return (
                      <g
                        aria-label={`${person.name}, ${person.role}, ${person.dates}`}
                        aria-pressed={selected.id === person.id}
                        className={`explorer-node explorer-node--${person.type}${
                          selected.id === person.id
                            ? ' explorer-node--selected'
                            : ''
                        }${
                          generationVisible
                            ? ''
                            : ' explorer-element--muted'
                        }`}
                        key={person.id}
                        onClick={() => selectPerson(person)}
                        onKeyDown={(event) =>
                          handleNodeKeyDown(event, person)
                        }
                        role="button"
                        tabIndex={0}
                      >
                        <circle
                          cx={person.x}
                          cy={person.y}
                          r={
                            person.id === 'raghavan'
                              ? 24
                              : person.id === 'devika'
                                ? 13
                                : 16
                          }
                        />

                        <text
                          className="explorer-node__initials"
                          x={person.x}
                          y={person.y + 4}
                        >
                          {person.initials}
                        </text>

                        <text
                          className={`explorer-node__label${
                            person.id === 'vikram'
                              ? ' explorer-node__label--side'
                              : person.id === 'devika'
                                ? ' explorer-node__label--left'
                                : ''
                          }`}
                          x={
                            person.id === 'vikram'
                              ? person.x + 28
                              : person.id === 'devika'
                                ? person.x - 46
                                : person.x
                          }
                          y={
                            person.id === 'raghavan'
                              ? person.y - 36
                              : person.id === 'vikram' ||
                                  person.id === 'devika'
                                ? person.y + 4
                                : person.y + 30
                          }
                        >
                          {person.label}
                        </text>
                      </g>
                    )
                  })}
                </g>
              </svg>
            </div>

            <footer className="explorer-generation-bar">
              <div className="explorer-generations">
                <span className="eyebrow">Generations</span>

                {generationFilters.map((filter) => (
                  <button
                    aria-pressed={generation === filter}
                    className={
                      generation === filter
                        ? 'explorer-generation explorer-generation--active'
                        : 'explorer-generation'
                    }
                    key={filter}
                    onClick={() => setGeneration(filter)}
                    type="button"
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <span className="explorer-graph-count">
                48 nodes · 112 edges
              </span>
            </footer>
          </section>

          <aside className="explorer-inspector">
            <header className="explorer-inspector__header">
              <div className="explorer-inspector__identity">
                <span className="explorer-inspector__avatar">
                  {selected.initials}
                </span>

                <div>
                  <span className="eyebrow">{selected.role}</span>
                  <h1>{selected.name}</h1>
                  <span>
                    {selected.dates} · {selected.location}
                  </span>
                </div>
              </div>

              <span
                className={`explorer-status explorer-status--${selected.status.toLowerCase()}`}
              >
                {selected.status}
              </span>
            </header>

            <dl className="explorer-facts">
              <div>
                <dt>Blood group</dt>
                <dd>{selected.bloodGroup}</dd>
              </div>
              <div>
                <dt>Vocation</dt>
                <dd>{selected.vocation}</dd>
              </div>
            </dl>

            <section className="explorer-connected">
              <h2 className="eyebrow">Connected Family Members</h2>

              <div>
                {selected.connected.map(([name, relation]) => (
                  <div className="explorer-connected__person" key={name}>
                    <span>{name}</span>
                    <small>{relation}</small>
                  </div>
                ))}
              </div>
            </section>

            <Link
              className="btn solid explorer-profile-link"
              to={`/app/individual/${selected.id}`}
            >
              View full profile →
            </Link>
          </aside>
        </div>
      </div>
    </main>
  )
}