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
] as const

const edges = [
  { from: 'raghavan', to: 'savitri', type: 'marital' },
  { from: 'raghavan', to: 'vikram', type: 'biological' },
  { from: 'vikram', to: 'aarav', type: 'biological' },
  { from: 'vikram', to: 'ananya', type: 'biological' },
  { from: 'raghavan', to: 'vasudha', type: 'biological' },
  { from: 'vasudha', to: 'arun', type: 'biological' },
  { from: 'arun', to: 'devika', type: 'unverified' },
] as const

const generationFilters = ['All (G1–G4)', 'G1', 'G2', 'G3', 'G4']

const views = [
  'Family Tree',
  'Relationship Graph',
  'Ancestor View',
  'Descendant View',
  '3D Universe',
] as const

type Person = (typeof people)[number]

function getRelationshipFilterClass(id: string, enabled: boolean) {
  if (!enabled) {
    return 'border-border bg-background text-muted-foreground hover:text-foreground'
  }

  switch (id) {
    case 'biological':
      return 'border-[var(--color-gilt-strong)] text-[var(--color-gilt-strong)] bg-[var(--color-gilt)]/10'
    case 'marital':
      return 'border-[var(--color-semantic)] text-[var(--color-semantic)] bg-[var(--color-semantic)]/10'
    case 'adoptive':
      return 'border-[var(--color-gilt)] text-[var(--color-gilt)] bg-[var(--color-gilt)]/10'
    case 'unverified':
      return 'border-dashed border-[var(--color-review)] text-[var(--color-review)] bg-[var(--color-review)]/10'
    default:
      return 'border-border text-foreground'
  }
}

function getStatusClass(status: string) {
  switch (status.toLowerCase()) {
    case 'verified':
      return 'border-[var(--color-semantic)] text-[var(--color-semantic)]'
    case 'reviewed':
      return 'border-[var(--color-gilt)] text-[var(--color-gilt)]'
    case 'inferred':
      return 'border-dashed border-[var(--color-review)] text-[var(--color-review)]'
    default:
      return 'border-border text-muted-foreground'
  }
}

export function ExplorerPage() {
  const [selected, setSelected] = useState<Person>(people[0])
  const [view, setView] = useState<(typeof views)[number]>('Relationship Graph')
  const [generation, setGeneration] = useState('All (G1–G4)')
  const [visibleRelationships, setVisibleRelationships] = useState<string[]>(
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
    <main className="explorer-page min-h-[calc(100vh-var(--nav-bar))] bg-background">
      <div className="mx-auto flex max-w-[1540px] flex-col gap-4 px-7 py-6 max-[980px]:px-4 max-[560px]:gap-3 max-[560px]:px-2.5 max-[560px]:py-3">
        {/* Graph view controls */}
        <section
          className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 max-[980px]:flex-col max-[980px]:items-start"
          aria-label="Graph view and relationship filters"
        >
          <div
            className="flex max-w-full overflow-x-auto rounded-md border border-border scrollbar-none [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Graph view mode"
          >
            {views.map((viewName) => (
              <button
                aria-selected={view === viewName}
                className={`min-h-9 flex-none border-r border-border px-3 text-xs whitespace-nowrap transition-colors last:border-r-0 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  view === viewName
                    ? 'bg-secondary text-foreground'
                    : 'bg-transparent text-muted-foreground'
                } max-[560px]:min-h-8 max-[560px]:px-2.5 max-[560px]:text-[11px]`}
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
            className="flex flex-wrap gap-1.5 max-[560px]:gap-1"
            aria-label="Relationship types"
          >
            {relationships.map(({ id, label }) => {
              const enabled = visibleRelationships.includes(id)

              return (
                <button
                  aria-pressed={enabled}
                  className={`min-h-[27px] rounded-md border px-2.5 text-[10px] font-medium tracking-wider uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-[560px]:min-h-6 max-[560px]:px-1.5 max-[560px]:text-[9px] ${getRelationshipFilterClass(id, enabled)}`}
                  key={id}
                  onClick={() => toggleRelationship(id)}
                  type="button"
                >
                  {label}
                </button>
              )
            })}
          </div>
        </section>

        {/* Graph and selected-person inspector */}
        <div className="grid grid-cols-[minmax(0,2fr)_minmax(290px,1fr)] items-stretch gap-4 max-[980px]:grid-cols-1">
          <section
            className="plate flex min-h-[620px] flex-col justify-between gap-3 overflow-hidden bg-(--obsidian) p-4 max-[980px]:min-h-[550px] max-[560px]:min-h-[470px] max-[560px]:p-2.5"
            aria-label="Interactive family graph"
          >
            <header className="flex min-h-[34px] flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-wide text-(--color-gilt-strong) uppercase max-[560px]:max-w-[calc(100%-130px)] max-[560px]:text-[8px] max-[560px]:leading-relaxed">
                Selected: {selected.name} ({selected.dates}) · {selected.role}
              </span>

              <div
                className="flex items-center gap-1.5"
                aria-label="Graph zoom controls"
              >
                <button
                  type="button"
                  aria-label="Zoom in"
                  className="grid size-[29px] place-items-center rounded-md border border-border bg-transparent text-base text-muted-foreground transition-colors hover:border-(--color-gilt-strong) hover:text-(--color-gilt-strong) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() =>
                    setZoom((current) => Math.min(current + 10, 140))
                  }
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label="Zoom out"
                  className="grid size-[29px] place-items-center rounded-md border border-border bg-transparent text-base text-muted-foreground transition-colors hover:border-(--color-gilt-strong) hover:text-(--color-gilt-strong) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() =>
                    setZoom((current) => Math.max(current - 10, 60))
                  }
                >
                  −
                </button>
                <button
                  type="button"
                  aria-label="Center graph"
                  className="grid size-[29px] place-items-center rounded-md border border-border bg-transparent text-base text-muted-foreground transition-colors hover:border-(--color-gilt-strong) hover:text-(--color-gilt-strong) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => setZoom(100)}
                >
                  ⌖
                </button>
                <span className="min-w-[38px] text-center font-mono text-[10px] text-muted-foreground tabular-nums">
                  {zoom}%
                </span>
              </div>
            </header>

            <div className="explorer-canvas grid min-h-[420px] place-items-center overflow-hidden max-[560px]:min-h-[310px]">
              <svg
                className="explorer-graph h-full max-h-[460px] w-full overflow-visible max-[560px]:min-w-[520px] max-[560px]:max-h-[360px]"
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

            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 max-[560px]:items-start">
              <div className="flex flex-wrap items-center gap-1.5 max-[560px]:gap-1">
                <span className="eyebrow mr-1 text-[10px] text-muted-foreground max-[560px]:w-full">
                  Generations
                </span>

                {generationFilters.map((filter) => (
                  <button
                    aria-pressed={generation === filter}
                    className={`min-h-[26px] rounded-md border px-2.5 font-mono text-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-[560px]:min-h-6 max-[560px]:px-2 max-[560px]:text-[9px] ${
                      generation === filter
                        ? 'border-(--color-gilt-strong) bg-secondary text-(--color-gilt-strong)'
                        : 'border-border bg-transparent text-muted-foreground hover:text-foreground'
                    }`}
                    key={filter}
                    onClick={() => setGeneration(filter)}
                    type="button"
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <span className="font-mono text-[10px] text-muted-foreground whitespace-nowrap max-[560px]:mt-1">
                48 nodes · 112 edges
              </span>
            </footer>
          </section>

          {/* Selected person inspector */}
          <aside className="flex flex-col gap-4 rounded-lg border border-border bg-card p-[18px] text-card-foreground max-[980px]:grid max-[980px]:grid-cols-2 max-[980px]:gap-4 max-[560px]:flex max-[560px]:p-3">
            <header className="flex items-start justify-between gap-2 border-b border-border pb-3 max-[980px]:col-span-full max-[560px]:col-span-auto">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-[46px] shrink-0 place-items-center rounded-full border border-(--color-gilt-strong) bg-secondary font-display text-lg font-semibold text-(--color-gilt-strong)">
                  {selected.initials}
                </span>

                <div className="min-w-0">
                  <span className="eyebrow mb-1 block text-[10px] text-muted-foreground">
                    {selected.role}
                  </span>
                  <h1 className="font-display text-lg leading-tight font-semibold text-foreground">
                    {selected.name}
                  </h1>
                  <span className="mt-1 block font-mono text-[10px] text-muted-foreground">
                    {selected.dates} · {selected.location}
                  </span>
                </div>
              </div>

              <span
                className={`shrink-0 rounded-md border px-2 py-1 text-[9px] tracking-wider uppercase ${getStatusClass(selected.status)}`}
              >
                {selected.status}
              </span>
            </header>

            <dl className="grid grid-cols-2 gap-2">
              <div className="flex min-h-[66px] flex-col justify-center gap-1.5 rounded-md border border-border bg-background p-2.5">
                <dt className="text-[9px] tracking-wider text-muted-foreground uppercase">
                  Blood group
                </dt>
                <dd className="font-mono text-[11px] font-medium text-(--color-gilt-strong)">
                  {selected.bloodGroup}
                </dd>
              </div>
              <div className="flex min-h-[66px] flex-col justify-center gap-1.5 rounded-md border border-border bg-background p-2.5">
                <dt className="text-[9px] tracking-wider text-muted-foreground uppercase">
                  Vocation
                </dt>
                <dd className="text-[11px] font-medium text-foreground">
                  {selected.vocation}
                </dd>
              </div>
            </dl>

            <section className="max-[980px]:col-span-full">
              <h2 className="eyebrow mb-2 text-[10px] text-muted-foreground">
                Connected Family Members
              </h2>

              <div className="flex flex-col gap-1.5">
                {selected.connected.map(([name, relation]) => (
                  <div
                    className="flex min-h-[38px] items-center justify-between gap-2 rounded-md border border-border bg-background px-2.5 py-2"
                    key={name}
                  >
                    <span className="text-[11px] text-foreground">
                      {name}
                    </span>
                    <small className="font-mono text-[10px] text-muted-foreground">
                      {relation}
                    </small>
                  </div>
                ))}
              </div>
            </section>

            <Link
              className="mt-auto inline-flex min-h-9 items-center justify-center rounded-md bg-primary px-4 text-xs font-medium text-primary-foreground no-underline transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-[980px]:self-end"
              to={`/app/family/individual/${selected.id}`}
            >
              View full profile →
            </Link>
          </aside>
        </div>
      </div>
    </main>
  )
}