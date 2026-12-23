import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  GitCompareArrows,
  GitBranch,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  Users,
} from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

import { familyMembers, type FamilyMember } from '../data/peopleData'

const segments = [
  { id: 'all', label: 'All', count: 48 },
  { id: 'ancestors', label: 'Direct Ancestors', count: 14 },
  { id: 'paternal', label: 'Paternal Branch', count: 22 },
  { id: 'maternal', label: 'Maternal Branch', count: 19 },
  { id: 'review', label: 'Awaiting Review', count: 3 },
] as const

type Segment = (typeof segments)[number]['id']
type View = 'grid' | 'table'
type Provenance = 'all' | 'verified' | 'self-reported' | 'review'

function getStatusClass(status: string) {
  switch (status) {
    case 'Verified':
      return 'border-emerald-600/30 bg-emerald-600/5 text-emerald-700 dark:text-emerald-400'
    case 'Awaiting Review':
    case 'Inferred':
      return 'border-dashed border-amber-600/40 bg-amber-600/5 text-amber-700 dark:text-amber-400'
    default:
      return 'border-border bg-muted text-muted-foreground'
  }
}

function MemberStatus({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={`shrink-0 rounded-sm px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${getStatusClass(status)}`}
    >
      {status}
    </Badge>
  )
}

function MemberAvatar({
  person,
  isAwaitingReview,
  size = 'default',
}: {
  person: FamilyMember
  isAwaitingReview: boolean
  size?: 'default' | 'small'
}) {
  return (
    <Avatar
      className={`shrink-0 rounded-full border ${
        size === 'small' ? 'size-8' : 'size-11'
      } ${
        isAwaitingReview
          ? 'border-dashed border-amber-600/50 bg-amber-600/5 text-amber-700 dark:text-amber-400'
          : 'border-primary/30 bg-primary/5 text-primary'
      }`}
    >
      <AvatarFallback
        className={`rounded-full bg-transparent font-semibold ${
          size === 'small' ? 'font-mono text-xs' : 'text-sm'
        }`}
      >
        {person.initials}
      </AvatarFallback>
    </Avatar>
  )
}

function MemberCard({ person }: { person: FamilyMember }) {
  const isSelf = person.id === 'aarav'
  const isAwaitingReview = person.status === 'Awaiting Review'

  return (
    <article
      className={`flex min-h-52.5 flex-col justify-between gap-5 rounded-lg border bg-card p-4 transition-colors hover:border-primary/40 ${
        isSelf
          ? 'border-primary/30'
          : isAwaitingReview
            ? 'border-dashed border-amber-600/40'
            : 'border-border'
      }`}
    >
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/app/family/individual/${person.id}`}
            aria-label={`View ${person.name}`}
            className="flex min-w-0 items-center gap-3"
          >
            <MemberAvatar
              person={person}
              isAwaitingReview={isAwaitingReview}
            />

            <span className="min-w-0">
              <strong className="block truncate font-display text-base font-semibold text-foreground transition-colors hover:text-primary">
                {person.name}
              </strong>
              <span className="mt-1 block truncate text-xs text-muted-foreground">
                {person.relation}
              </span>
            </span>
          </Link>

          <MemberStatus status={person.status} />
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-border pt-3">
          <div className="space-y-1">
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              Blood group
            </span>
            <p className="text-sm font-medium text-foreground">
              {person.bloodGroup}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              Completeness
            </span>
            <p
              className={`font-mono text-sm font-medium ${
                isAwaitingReview
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-primary'
              }`}
            >
              {person.completeness}%
            </p>
          </div>
        </div>
      </div>

      <footer className="flex min-h-9 items-center justify-between gap-2 border-t border-border pt-3">
        <Link
          to={`/app/family/individual/${person.id}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary/75"
        >
          {isAwaitingReview
            ? 'Verify connection'
            : isSelf
              ? 'Open My Profile'
              : 'View Profile'}
          <ArrowRight className="size-3.5" />
        </Link>

        <Link
          to="/app/family/connections"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {isAwaitingReview ? (
            <>
              Trace path
              <GitBranch className="size-3.5" />
            </>
          ) : (
            <>
              Compare
              <GitCompareArrows className="size-3.5" />
            </>
          )}
        </Link>
      </footer>
    </article>
  )
}

function DirectoryTable({ people }: { people: FamilyMember[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <Table className="min-w-212.5">
        <TableHeader>
          <TableRow className="border-b border-border bg-muted/40 hover:bg-muted/40">
            {[
              'Individual',
              'Relationship',
              'Location',
              'Blood group',
              'Completeness',
              'Provenance',
            ].map((heading) => (
              <TableHead
                key={heading}
                className="h-11 px-4 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground"
              >
                {heading}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {people.map((person) => {
            const isAwaitingReview =
              person.status === 'Awaiting Review'

            return (
              <TableRow
                key={person.id}
                className="border-b border-border/70 transition-colors last:border-0 hover:bg-muted/30"
              >
                <TableCell className="px-4 py-3">
                  <Link
                    to={`/app/family/individual/${person.id}`}
                    className="flex items-center gap-3 font-medium text-foreground hover:text-primary"
                  >
                    <MemberAvatar
                      person={person}
                      isAwaitingReview={isAwaitingReview}
                      size="small"
                    />
                    <span className="text-sm">{person.name}</span>
                  </Link>
                </TableCell>

                <TableCell className="px-4 py-3 text-sm text-muted-foreground">
                  {person.relation}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm text-muted-foreground">
                  {person.location}
                </TableCell>

                <TableCell className="px-4 py-3 text-sm text-foreground">
                  {person.bloodGroup}
                </TableCell>

                <TableCell className="px-4 py-3">
                  <span className="font-mono text-sm text-primary">
                    {person.completeness}%
                  </span>
                </TableCell>

                <TableCell className="px-4 py-3">
                  <MemberStatus status={person.status} />
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

export function DirectoryPage() {
  const [query, setQuery] = useState('')
  const [generation, setGeneration] = useState('all')
  const [provenance, setProvenance] = useState<Provenance>('all')
  const [segment, setSegment] = useState<Segment>('all')
  const [view, setView] = useState<View>('grid')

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

  const hasActiveFilters =
    query.trim() !== '' ||
    generation !== 'all' ||
    provenance !== 'all' ||
    segment !== 'all'
  
  const generationFilters = [
    { value: 'all', label: 'All Generations (G1–G4)' },
    { value: 'G1', label: 'G1 · Great-Grandparents' },
    { value: 'G2', label: 'G2 · Grandparents' },
    { value: 'G3', label: 'G3 · Parents' },
    { value: 'G4', label: 'G4 · Current Generation' },
  ]

  const provenanceFilters = [
    { value: 'all', label: 'All Provenance States' },
    { value: 'verified', label: 'Verified Only' },
    { value: 'self-reported', label: 'Self-reported' },
    { value: 'review', label: 'Inferred / Awaiting Review' },
  ]

  return (
    <main className="min-h-[calc(100vh-4rem)]">
      <div className="mx-auto flex w-full max-w-355 flex-col gap-5 px-4 py-6 sm:px-6 lg:px-7 lg:py-8">
        {/* Page heading */}
        <section className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              <Users className="size-3.5" />
              Family Archive Directory · 48 Individuals
            </div>

            <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              People &amp; Lineage Registry
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Search names, relationships, blood groups and places, or explore
              a family branch.
            </p>
          </div>

          {/* View switch */}
          <div
            role="group"
            aria-label="Directory display"
            className="inline-flex h-9 w-fit shrink-0 items-center rounded-md border border-border bg-muted/50 p-1"
          >
            <Button
              type="button"
              size="sm"
              variant={view === 'grid' ? 'secondary' : 'ghost'}
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
              className="h-7 gap-1.5 px-3 text-xs"
            >
              <LayoutGrid className="size-3.5" />
              Grid
            </Button>

            <Button
              type="button"
              size="sm"
              variant={view === 'table' ? 'secondary' : 'ghost'}
              aria-pressed={view === 'table'}
              onClick={() => setView('table')}
              className="h-7 gap-1.5 px-3 text-xs"
            >
              <List className="size-3.5" />
              Table
            </Button>
          </div>
        </section>

        {/* Search and filters */}
        <section
          aria-label="Search and filter people"
          className="flex flex-col gap-4"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[minmax(240px,1fr)_220px_220px]">
            <div className="relative md:col-span-2 xl:col-span-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                aria-label="Search family directory"
                placeholder="Search names, relationships, blood groups or locations..."
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
                className="pl-9 text-sm"
              />
            </div>

            {/* Generation filter */}
            <Select 
              items={generationFilters} 
              value={generation} 
              onValueChange={(value) => setGeneration(value ?? 'all')}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select generation" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {generationFilters.map((generation) => (
                    <SelectItem key={generation.value} value={generation.value}>
                      {generation.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            {/* Provenance filter */}
            <Select
              items={provenanceFilters}
              value={provenance}
              onValueChange={(value) =>
                setProvenance((value ?? 'all') as Provenance)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select provenance" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {provenanceFilters.map((provenance) => (
                    <SelectItem key={provenance.value} value={provenance.value}>
                      {provenance.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          {/* Quick filters */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Quick directory filters"
          >
            {segments.map(({ id, label, count }) => {
              const isActive = segment === id
              const isReview = id === 'review'

              return (
                <Button
                  key={id}
                  type="button"
                  size="sm"
                  variant={isActive ? 'secondary' : 'outline'}
                  aria-pressed={isActive}
                  onClick={() => setSegment(id)}
                  className={`h-8 rounded-md px-3 text-[11px] font-medium ${
                    isActive
                      ? 'border-primary/40 bg-primary/5 text-primary hover:bg-primary/10'
                      : isReview
                        ? 'border-dashed border-amber-600/40 text-amber-700 hover:bg-amber-600/5 dark:text-amber-400'
                        : 'text-muted-foreground'
                  }`}
                >
                  {label}
                  <span className="ml-1 font-mono opacity-70">
                    {count}
                  </span>
                </Button>
              )
            })}
          </div>
        </section>

        {/* Results summary */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-1 text-xs text-muted-foreground h-8">
          <p className="text-xs text-muted-foreground" aria-live="polite">
            Showing{' '}
            <span className="font-semibold text-foreground">
              {filteredPeople.length}
            </span>{' '}
            {filteredPeople.length === 1 ? 'individual' : 'individuals'}
          </p>
          </span>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-8 gap-1.5 text-xs text-muted-foreground"
            >
              <RotateCcw className="size-3.5" />
              Clear filters
            </Button>
          )}
        </div>

        {/* Directory results */}
        {filteredPeople.length > 0 ? (
          view === 'grid' ? (
            <section
              className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-3"
              aria-label={`${filteredPeople.length} people`}
            >
              {filteredPeople.map((person) => (
                <MemberCard key={person.id} person={person} />
              ))}
            </section>
          ) : (
            <DirectoryTable people={filteredPeople} />
          )
        ) : (
          <section className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border bg-card px-5 py-16 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
              <Users className="size-5" />
            </span>

            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-foreground">
                No family members found
              </h2>
              <p className="max-w-sm text-sm text-muted-foreground">
                No family members match those filters. Try a different name,
                relationship, generation or provenance state.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="mt-2 gap-2"
            >
              <RotateCcw className="size-3.5" />
              Clear filters
            </Button>
          </section>
        )}

        {/* Footer */}
        <footer className="flex flex-col justify-between gap-2 border-t border-border pt-4 text-[11px] text-muted-foreground sm:flex-row">
          <span>
            Showing {filteredPeople.length} of 48 documented family members
          </span>
          <span>Records include source and verification provenance</span>
        </footer>
      </div>
    </main>
  )
}