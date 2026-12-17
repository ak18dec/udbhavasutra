import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import {
  ArrowLeftRight,
  ArrowRight,
  GitBranch,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const personOptions = [
  'Aarav Deshmukh',
  'Devika Rao',
  'Vikram Deshmukh',
  'Raghavan Deshmukh',
  'Vasudha Rao',
  'Anjali Rao',
  'Meera Deshmukh',
  'Rohan Kulkarni',
]

type RelationshipKind =
  | 'self'
  | 'biological'
  | 'extended'
  | 'inferred'

type PathMember = {
  id: string
  initials: string
  name: string
  relation: string
  kind: RelationshipKind
}

const forwardPath: PathMember[] = [
  {
    id: 'aarav',
    initials: 'AD',
    name: 'Aarav',
    relation: 'You',
    kind: 'self',
  },
  {
    id: 'vikram',
    initials: 'VD',
    name: 'Vikram',
    relation: 'Father',
    kind: 'biological',
  },
  {
    id: 'raghavan',
    initials: 'RD',
    name: 'Raghavan',
    relation: 'Grandfather',
    kind: 'biological',
  },
  {
    id: 'vasudha',
    initials: 'VR',
    name: 'Vasudha',
    relation: 'Sister',
    kind: 'biological',
  },
  {
    id: 'anjali',
    initials: 'AR',
    name: 'Anjali Rao',
    relation: 'Cousin',
    kind: 'extended',
  },
  {
    id: 'devika',
    initials: 'DR',
    name: 'Devika Rao',
    relation: 'Cousin’s daughter',
    kind: 'inferred',
  },
]

const reverseNames: Record<
  string,
  { name: string; relation: string }
> = {
  devika: {
    name: 'Devika Rao',
    relation: 'You',
  },
  anjali: {
    name: 'Anjali Rao',
    relation: 'Mother',
  },
  vasudha: {
    name: 'Vasudha',
    relation: 'Aunt',
  },
  raghavan: {
    name: 'Raghavan',
    relation: 'Brother',
  },
  vikram: {
    name: 'Vikram',
    relation: 'Son',
  },
  aarav: {
    name: 'Aarav',
    relation: 'Grandson',
  },
}

const supportedPairs = [
  ['Aarav Deshmukh', 'Devika Rao'],
  ['Devika Rao', 'Aarav Deshmukh'],
]

function isSupportedPair(personA: string, personB: string) {
  return supportedPairs.some(
    ([first, second]) =>
      first === personA && second === personB,
  )
}

function RelationshipGraph({
  path,
  reversed,
}: {
  path: PathMember[]
  reversed: boolean
}) {
  const nodeSpacing = 127
  const startX = 65

  return (
    <div className="min-w-0 overflow-x-auto">
      <svg
        className="block h-[180px] min-w-[690px] w-full"
        viewBox="0 0 760 170"
        role="img"
        aria-label="Family relationship path connecting two individuals"
      >
        {path.slice(0, -1).map((member, index) => {
          const next = path[index + 1]

          return (
            <line
              key={`${member.id}-${next.id}`}
              x1={startX + index * nodeSpacing}
              y1="76"
              x2={startX + (index + 1) * nodeSpacing}
              y2="76"
              strokeWidth="1.5"
              className={
                next.kind === 'inferred'
                  ? 'stroke-amber-500 [stroke-dasharray:2_4]'
                  : next.kind === 'extended'
                    ? 'stroke-primary [stroke-dasharray:3_3]'
                    : 'stroke-primary'
              }
            />
          )
        })}

        {path.map((member, index) => {
          const x = startX + index * nodeSpacing

          const details = reversed
            ? reverseNames[member.id] ?? {
                name: member.name,
                relation: member.relation,
              }
            : {
                name: member.name,
                relation: member.relation,
              }

          return (
            <g key={member.id}>
              <circle
                cx={x}
                cy="76"
                r={index === 0 || index === path.length - 1 ? 18 : 14}
                strokeWidth="1.5"
                className={
                  member.kind === 'self'
                    ? 'fill-muted stroke-primary'
                    : member.kind === 'inferred'
                      ? 'fill-muted stroke-amber-500 [stroke-dasharray:3_2]'
                      : member.kind === 'extended'
                        ? 'fill-card stroke-primary'
                        : 'fill-card stroke-border'
                }
              />

              <text
                x={x}
                y="80"
                textAnchor="middle"
                className="fill-foreground font-sans text-[9px] font-semibold"
              >
                {member.initials}
              </text>

              <text
                x={x}
                y="112"
                textAnchor="middle"
                className="fill-foreground font-sans text-[9px] font-medium"
              >
                {details.name}
              </text>

              <text
                x={x}
                y="127"
                textAnchor="middle"
                className="fill-muted-foreground font-sans text-[8px]"
              >
                {details.relation}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function ConnectionsPage() {
  const [personA, setPersonA] = useState('Aarav Deshmukh')
  const [personB, setPersonB] = useState('Devika Rao')
  const [hasResult, setHasResult] = useState(true)
  const [notice, setNotice] = useState('')

  const clearResult = () => {
    setHasResult(false)
    setNotice('')
  }

  const swapPeople = () => {
    setPersonA(personB)
    setPersonB(personA)
    clearResult()
  }

  const analyzeConnection = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()

    if (!personA.trim() || !personB.trim()) {
      setHasResult(false)
      setNotice('Select two people to analyze their relationship.')
      return
    }

    if (personA === personB) {
      setHasResult(false)
      setNotice('Choose two different people to analyze a connection.')
      return
    }

    if (!isSupportedPair(personA, personB)) {
      setHasResult(false)
      setNotice(
        'A sourced relationship path for this pair is not available in the current family sample.',
      )
      return
    }

    setHasResult(true)
    setNotice('')
  }

  const isReversed =
    personA === 'Devika Rao' && personB === 'Aarav Deshmukh'

  const isPairValid = isSupportedPair(personA, personB)

  const path = isReversed
    ? [...forwardPath].reverse()
    : forwardPath

  return (
    <main className="min-h-[calc(100vh-4rem)]">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
        {/* Page introduction */}
        <section className="flex flex-col gap-2 border-b border-border pb-5">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Relationship Intelligence Engine
          </span>

          <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Discover How Two People Connect
          </h1>

          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Trace known paths across biological, marital and
            adoptive relationships. Shared traits alone do not
            establish a biological connection.
          </p>
        </section>

        {/* Person selection */}
        <datalist id="relationship-person-options">
          {personOptions.map((person) => (
            <option key={person} value={person} />
          ))}
        </datalist>

        <form
          onSubmit={analyzeConnection}
          className="grid grid-cols-1 items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm md:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)] xl:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)_auto]"
        >
          <label className="flex min-w-0 flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Person A
            </span>

            <Input
              list="relationship-person-options"
              value={personA}
              onChange={(event) => {
                setPersonA(event.target.value)
                clearResult()
              }}
              aria-label="Person A"
              placeholder="Search family member"
            />

            <span className="min-h-4 text-xs text-muted-foreground">
              {personA === 'Aarav Deshmukh'
                ? 'Self · Generation 4'
                : 'Family member'}
            </span>
          </label>

          <div className="flex justify-center">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={swapPeople}
              aria-label="Swap Person A and Person B"
              title="Swap people"
            >
              <ArrowLeftRight className="size-4" />
            </Button>
          </div>

          <label className="flex min-w-0 flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Person B
            </span>

            <Input
              list="relationship-person-options"
              value={personB}
              onChange={(event) => {
                setPersonB(event.target.value)
                clearResult()
              }}
              aria-label="Person B"
              placeholder="Search family member"
            />

            <span className="min-h-4 text-xs text-muted-foreground">
              {personB === 'Devika Rao'
                ? 'Paternal branch · Generation 4'
                : 'Family member'}
            </span>
          </label>

          <Button type="submit" className="w-full xl:w-auto">
            Analyze Connection
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </form>

        {/* Feedback */}
        {notice && (
          <div
            className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm text-foreground"
            role="status"
          >
            {notice}
          </div>
        )}

        {/* Results */}
        {hasResult && isPairValid ? (
          <div className="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
            <div className="flex min-w-0 flex-col gap-4">
              {/* Relationship graph */}
              <section className="flex min-w-0 flex-col gap-4 overflow-hidden rounded-xl border border-border bg-sidebar p-4 shadow-sm sm:p-5">
                <header className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Relationship visualization
                    </span>
                    <h2 className="mt-1 text-base font-semibold text-foreground">
                      Shortest Known Path · 5 Hops
                    </h2>
                  </div>

                  <Badge
                    variant="outline"
                    className="border-amber-500/40 text-amber-600"
                  >
                    1 Inferred Edge
                  </Badge>
                </header>

                <RelationshipGraph
                  path={path}
                  reversed={isReversed}
                />

                <footer className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-primary" />
                    Biological
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full border border-primary" />
                    Extended family
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-amber-500" />
                    Inferred / uncertain
                  </span>

                  <span className="ml-auto">
                    Path confidence: review required
                  </span>
                </footer>
              </section>

              {/* Lineage chain */}
              <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
                <div className="flex items-center gap-2">
                  <GitBranch className="size-4 text-primary" />
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Step-by-Step Lineage Chain
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-foreground">
                  {isReversed
                    ? 'Devika Rao → Mother (Anjali Rao) → Cousin branch (Vasudha Rao) → Raghavan Deshmukh → Vikram Deshmukh → Aarav Deshmukh.'
                    : 'Aarav Deshmukh → Father (Vikram Deshmukh) → Grandfather (Raghavan Deshmukh) → Grandfather’s Sister (Vasudha Rao) → Cousin (Anjali Rao) → Cousin’s Daughter (Devika Rao).'}
                </p>

                <p className="text-xs text-amber-600">
                  One extended-family edge is inferred and awaits
                  source verification.
                </p>
              </section>
            </div>

            {/* Relationship explanation */}
            <aside className="flex flex-col gap-5 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
              <header className="flex items-start justify-between gap-3 border-b border-border pb-4">
                <div>
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Classification
                  </span>

                  <h2 className="mt-2 font-serif text-xl font-semibold leading-tight text-foreground">
                    First Cousin Once Removed
                  </h2>
                </div>

                <Badge
                  variant="outline"
                  className="shrink-0 border-amber-500/40 text-amber-600"
                >
                  Uncertain
                </Badge>
              </header>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex min-h-20 flex-col justify-center gap-2 rounded-lg border border-border bg-muted/40 p-3">
                  <span className="text-xs text-muted-foreground">
                    Connections
                  </span>
                  <strong className="font-serif text-2xl font-semibold text-foreground">
                    5 Hops
                  </strong>
                </div>

                <div className="flex min-h-20 flex-col justify-center gap-2 rounded-lg border border-border bg-muted/40 p-3">
                  <span className="text-xs text-muted-foreground">
                    Gen. Distance
                  </span>
                  <strong className="font-serif text-2xl font-semibold text-foreground">
                    +1 Gen
                  </strong>
                </div>
              </div>

              <section className="flex flex-col gap-2 border-t border-border pt-4">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Common Ancestors
                </span>

                <p className="text-sm font-medium text-foreground">
                  Govind &amp; Tara Deshmukh
                </p>

                <span className="text-xs text-muted-foreground">
                  Paternal Great-Grandparents
                </span>
              </section>

              <section className="flex flex-col gap-2 border-t border-border pt-4">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Evidence Note
                </span>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  The connection from Anjali Rao to Devika Rao is
                  inferred from family records. Confirm this link
                  before treating the relationship as established.
                </p>
              </section>

              <Button
                render={<Link to="/app/family/explorer" />}
                variant="outline"
                className="mt-auto w-full"
              >
                Explore in Family Explorer
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </aside>
          </div>
        ) : (
          !notice && (
            <section
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-card px-5 py-12 text-center"
              role="status"
            >
              <GitBranch className="size-8 text-muted-foreground" />

              <h2 className="font-serif text-xl font-semibold text-foreground">
                Choose a pair to analyze
              </h2>

              <p className="max-w-md text-sm text-muted-foreground">
                This sample includes a relationship path between
                Aarav Deshmukh and Devika Rao.
              </p>
            </section>
          )
        )}
      </div>
    </main>
  )
}