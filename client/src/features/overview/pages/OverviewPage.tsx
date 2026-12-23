import { Link } from 'react-router'
import './overview.css'

const metrics = [
  { value: '48', label: 'Family members', featured: false },
  { value: '4', label: 'Known generations', featured: false },
  { value: '14', label: 'Direct ancestors', featured: false },
  { value: '34', label: 'Extended family', featured: false },
  { value: '89 / 112', label: 'Verified relations', featured: true },
] as const

const discoveries = [
  {
    type: 'Shared blood group',
    detail:
      '5 family members across 3 generations share documented O+ blood group.',
    status: 'verified',
  },
  {
    type: 'Awaiting verification',
    detail:
      'Rohan Kulkarni may connect to maternal grandfather Narayan via Pune school records.',
    status: 'review',
  },
] as const

const recentMembers = [
  {
    name: 'Kavya Nair',
    description: 'Spouse · Marital · Added 2 days ago',
    status: 'Verified',
    kind: 'verified',
  },
  {
    name: 'Devika Rao',
    description: 'Second Cousin Once Removed · Pune',
    status: 'Inferred',
    kind: 'inferred',
  },
] as const

const lineagePeople = [
  { x: 220, y: 55, initials: 'RD', label: 'Raghavan (1936)', group: 'ancestor' },
  { x: 340, y: 55, initials: 'SD', label: 'Savitri', group: 'ancestor' },
  { x: 450, y: 55, initials: 'NK', label: 'Narayan', group: 'ancestor' },
  { x: 560, y: 55, initials: 'LK', label: 'Lakshmi', group: 'ancestor' },
  { x: 310, y: 125, initials: 'VD', label: 'Vikram', group: 'parent' },
  { x: 450, y: 125, initials: 'MD', label: 'Meera', group: 'parent' },
  { x: 640, y: 155, initials: 'RK', label: 'Rohan (Review)', group: 'unverified' },
  { x: 230, y: 205, initials: 'AnD', label: 'Ananya (Sister)', group: 'relative' },
  { x: 380, y: 205, initials: 'AD', label: 'Aarav (You)', group: 'focus' },
  { x: 520, y: 205, initials: 'KN', label: 'Kavya (Spouse)', group: 'spouse' },
] as const

function LineagePreview() {
  return (
    <svg
      className="overview-lineage"
      viewBox="0 0 760 280"
      role="img"
      aria-label="Four-generation family graph centered on Aarav Deshmukh"
    >
      <g className="overview-lineage__edges">
        <path d="M220 55 310 125M340 55 310 125M450 55 450 125M560 55 450 125M310 125h140M310 125l70 80M450 125l-70 80M310 125l-80 80M380 205h140" />
        <path
          className="overview-lineage__marital"
          d="M310 125h140M380 205h140"
        />
        <path
          className="overview-lineage__unverified"
          d="M560 55 640 155"
        />
      </g>

      {lineagePeople.map((person) => (
        <g
          className={`overview-lineage__person overview-lineage__person--${person.group}`}
          key={person.initials}
        >
          <circle
            cx={person.x}
            cy={person.y}
            r={person.group === 'focus' ? 20 : 15}
          />

          <text
            className="overview-lineage__initial"
            x={person.x}
            y={person.y + 4}
          >
            {person.initials}
          </text>

          <text
            className="overview-lineage__label"
            x={person.x}
            y={
              person.group === 'ancestor'
                ? person.y - 25
                : person.y + (person.group === 'focus' ? 37 : 30)
            }
          >
            {person.label}
          </text>
        </g>
      ))}
    </svg>
  )
}

function SectionHeading({
  title,
  href,
  link,
}: {
  title: string
  href: string
  link: string
}) {
  return (
    <header className="flex min-h-9 items-center justify-between gap-3 border-b border-border pb-3">
      <h2 className="font-display text-lg font-semibold leading-tight text-card-foreground">
        {title}
      </h2>

      <Link
        to={href}
        className="shrink-0 text-xs text-primary no-underline transition-opacity hover:opacity-75"
      >
        {link}
      </Link>
    </header>
  )
}

export function OverviewPage() {
  return (
    <div className="overview-page min-h-[calc(100vh-60px)]">
      <div className="mx-auto flex w-full max-w-[1420px] flex-col gap-6 p-4 sm:gap-6 sm:p-7">

        {/* Welcome */}
        <section className="flex flex-col items-start justify-between gap-5 border-b border-border pb-5 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-primary bg-secondary font-display text-xl font-semibold text-primary sm:size-16 sm:text-2xl">
              AD
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="eyebrow">
                  Deshmukh–Kulkarni Lineage
                </span>

                <code className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">
                  US-1994-AD
                </code>
              </div>

              <h1 className="mt-1 font-display text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl">
                Namaste, Aarav Deshmukh
              </h1>

              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Your personal archive and 4-generation family knowledge graph
                {' · '}Private by default
              </p>
            </div>
          </div>

          <Link
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 border border-primary bg-secondary px-4 text-xs font-medium text-primary no-underline transition-colors hover:bg-accent"
            to="/app/family/explorer"
          >
            Open Family Explorer
            <span aria-hidden="true">→</span>
          </Link>
        </section>

        {/* Family Metrics */}
        <section
          className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3"
          aria-label="Family archive statistics"
        >
          {metrics.map((metric) => (
            <article
              className="flex min-h-[88px] flex-col justify-center gap-2 border border-border bg-card px-3 py-3 sm:min-h-[100px] sm:px-4"
              key={metric.label}
            >
              <strong
                className={`font-serif text-3xl font-normal leading-none tabular-nums sm:text-4xl ${
                  metric.featured ? 'text-primary' : 'text-card-foreground'
                }`}
              >
                {metric.value}
              </strong>

              <span className="text-[9px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                {metric.label}
              </span>
            </article>
          ))}
        </section>

        {/* Primary Content */}
        <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(270px,1fr)]">

          {/* Lineage Graph */}
          <section className="plate flex min-h-[410px] flex-col justify-between gap-3 overflow-hidden bg-(--obsidian) p-3 sm:min-h-[430px] sm:p-5">
            <header className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <span className="eyebrow">
                  Live Lineage Graph Preview
                </span>

                <h2 className="mt-1 font-display text-lg font-semibold text-(--foreground)">
                  <span className="font-serif font-normal">4</span> Generations · Centered on Aarav Deshmukh
                </h2>
              </div>

              <div
                className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[9px] text-(--text-tertiary)"
                aria-label="Relationship types"
              >
                <span className="flex items-center gap-1.5">
                  <i className="size-1.5 rounded-full bg-(--color-gilt)" />
                  Biological
                </span>

                <span className="flex items-center gap-1.5">
                  <i className="size-1.5 rounded-full bg-(--color-semantic)" />
                  Marital
                </span>

                <span className="flex items-center gap-1.5">
                  <i className="size-1.5 rounded-full bg-(--color-review)" />
                  Unverified
                </span>
              </div>
            </header>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-x-auto">
              <LineagePreview />
            </div>

            <footer className="flex flex-col gap-2 border-t border-(--border) pt-3 text-[10px] leading-relaxed text-(--text-tertiary) sm:flex-row sm:items-center sm:justify-between">
              <span>
                Inspect lineage, medical provenance, and memories in Family Explorer.
              </span>

              <Link
                to="/app/family/explorer"
                className="shrink-0 text-primary no-underline hover:opacity-75"
              >
                Expand full 2D / 3D graph →
              </Link>
            </footer>
          </section>

          {/* Discoveries and Profile */}
          <aside className="flex flex-col gap-3">

            <article className="plate flex-1 p-4">
              <SectionHeading
                title="Recent Discoveries"
                href="/app/intelligence/insights"
                link="Insights"
              />

              <div className="mt-3 flex flex-col gap-2">
                {discoveries.map((discovery) => (
                  <div
                    className={`border bg-secondary p-3 ${
                      discovery.status === 'review'
                        ? 'border-dashed border-(--color-review)'
                        : 'border-border'
                    }`}
                    key={discovery.type}
                  >
                    <span
                      className={`eyebrow text-[9px] ${
                        discovery.status === 'review'
                          ? 'text-(--color-review)'
                          : 'text-primary'
                      }`}
                    >
                      {discovery.type}
                    </span>

                    <p className="mt-1.5 text-xs leading-relaxed text-card-foreground">
                      {discovery.detail}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <article className="plate p-4">
              <header className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-card-foreground">
                  Your Profile: <span className="font-serif font-normal">82%</span>
                </h2>

                <Link
                  to="/app/profile"
                  className="text-xs text-primary no-underline hover:opacity-75"
                >
                  Complete →
                </Link>
              </header>

              <div
                className="mt-3 h-1 overflow-hidden bg-muted"
                role="progressbar"
                aria-label="Profile completeness"
                aria-valuenow={82}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <span className="block h-full w-[82%] bg-primary" />
              </div>

              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                Missing sections: Genetic markers (optional), 1994–2002
                childhood milestones.
              </p>
            </article>
          </aside>
        </div>

        {/* Secondary Content */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">

          {/* Recently Added Members */}
          <article className="plate min-h-[206px] p-4">
            <SectionHeading
              title="Recently Added Members"
              href="/app/family/directory"
              link="View all 48 →"
            />

            <div className="mt-1">
              {recentMembers.map((member) => (
                <div
                  className="flex min-h-[62px] items-center justify-between gap-3 border-b border-border last:border-0"
                  key={member.name}
                >
                  <div className="min-w-0">
                    <strong className="block text-xs font-medium text-card-foreground">
                      {member.name}
                    </strong>

                    <span className="mt-1 block text-[10px] text-muted-foreground">
                      {member.description}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-medium uppercase tracking-wider ${
                      member.kind === 'inferred'
                        ? 'border-dashed border-(--color-review) text-(--color-review)'
                        : 'border-(--color-semantic) text-(--color-semantic)'
                    }`}
                  >
                    {member.status}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* Family Health */}
          <article className="plate min-h-[206px] p-4">
            <SectionHeading
              title="Family Health Overview"
              href="/app/intelligence/health"
              link="Health Intelligence →"
            />

            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="flex min-h-[68px] flex-col justify-center gap-1 border border-border bg-secondary p-2">
                <strong className="font-serif text-xl font-normal leading-none text-card-foreground">
                  18
                </strong>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
                  O+ Members
                </span>
              </div>

              <div className="flex min-h-[68px] flex-col justify-center gap-1 border border-border bg-secondary p-2">
                <strong className="font-serif text-xl font-normal leading-none text-card-foreground">
                  11
                </strong>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
                  B+ Members
                </span>
              </div>

              <div className="flex min-h-[68px] flex-col justify-center gap-1 border border-border bg-secondary p-2">
                <strong className="font-serif text-xl font-normal leading-none text-(--color-vermilion)">
                  3
                </strong>
                <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
                  Generational Patterns
                </span>
              </div>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
              Self-reported history is distinguished from clinically confirmed
              records. Patterns are never presented as a diagnosis.
            </p>
          </article>
        </section>
      </div>
    </div>
  )
}