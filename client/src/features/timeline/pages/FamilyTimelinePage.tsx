import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  CalendarDays,
  CircleHelp,
  Clock3,
  MapPin,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type EventCategory =
  | "Relocation"
  | "Marriage"
  | "Career Milestone"
  | "Birth"
  | "Death";

type EventStatus = "Estimated Date" | "Confirmed" | "Awaiting Review";

type TimelineEvent = {
  id: string;
  year: number;
  dateLabel: string;
  yearLabel: string;
  title: string;
  description: string;
  category: EventCategory;
  status: EventStatus;
  peopleLabel: string;
  people: string[];
  location: string;
  source: string;
  branch: "Paternal · Deshmukh" | "Maternal · Kulkarni" | "Extended · Rao";
  href: string;
  hrefLabel: string;
};

const events: TimelineEvent[] = [
  {
    id: "satara-pune",
    year: 1942,
    dateLabel: "Early 1940s · Approx.",
    yearLabel: "c. 1942",
    title: "Deshmukh Household Relocates from Satara to Pune",
    description:
      "Govind, Tara, and young Raghavan moved to Sadashiv Peth, Pune for schooling and municipal service.",
    category: "Relocation",
    status: "Estimated Date",
    peopleLabel: "Multi-Person (3)",
    people: ["Govind Deshmukh", "Tara Deshmukh", "Raghavan Deshmukh"],
    location: "Pune, Maharashtra",
    source: "Oral Chronicle (2016)",
    branch: "Paternal · Deshmukh",
    href: "/app/family/people",
    hrefLabel: "Govind & Raghavan",
  },
  {
    id: "raghavan-marriage",
    year: 1961,
    dateLabel: "14 May 1961",
    yearLabel: "1961",
    title: "Marriage of Raghavan Deshmukh & Savitri Joshi",
    description:
      "Ceremony held in Pune; united the Deshmukh and Joshi households.",
    category: "Marriage",
    status: "Confirmed",
    peopleLabel: "Shared Milestone",
    people: ["Raghavan Deshmukh", "Savitri Joshi"],
    location: "Pune, Maharashtra",
    source: "Marriage Registry",
    branch: "Paternal · Deshmukh",
    href: "/app/family/people",
    hrefLabel: "View Individual Detail",
  },
  {
    id: "raghavan-career",
    year: 1968,
    dateLabel: "Year Only",
    yearLabel: "1968",
    title:
      "Raghavan Appointed Fellow at Bhandarkar Oriental Research Institute",
    description:
      "Contributed archival translations in Sanskrit and Marathi manuscripts.",
    category: "Career Milestone",
    status: "Awaiting Review",
    peopleLabel: "Individual",
    people: ["Raghavan Deshmukh"],
    location: "Pune, Maharashtra",
    source: "Oral History (Vikram Deshmukh)",
    branch: "Paternal · Deshmukh",
    href: "/app/family/events",
    hrefLabel: "Inspect Event",
  },
  {
    id: "aarav-birth",
    year: 1994,
    dateLabel: "14 Aug 1994",
    yearLabel: "1994",
    title: "Birth of Aarav Vikram Deshmukh",
    description:
      "Born to Vikram Deshmukh and Meera Kulkarni Deshmukh in Pune.",
    category: "Birth",
    status: "Confirmed",
    peopleLabel: "Parents + Child",
    people: ["Aarav Deshmukh", "Vikram Deshmukh", "Meera Deshmukh"],
    location: "Pune, Maharashtra",
    source: "Municipal Birth Certificate",
    branch: "Paternal · Deshmukh",
    href: "/app/profile",
    hrefLabel: "Open Aarav’s Profile",
  },
  {
    id: "aarav-marriage",
    year: 2023,
    dateLabel: "19 Nov 2023",
    yearLabel: "2023",
    title: "Marriage of Aarav Deshmukh & Kavya Nair",
    description:
      "Registered in Bengaluru; connected the Deshmukh–Kulkarni and Nair lineages.",
    category: "Marriage",
    status: "Confirmed",
    peopleLabel: "Shared Milestone",
    people: ["Aarav Deshmukh", "Kavya Nair"],
    location: "Bengaluru, Karnataka",
    source: "Marriage Certificate",
    branch: "Extended · Rao",
    href: "/app/family/people",
    hrefLabel: "View Both Profiles",
  },
];

const people = [
  { value: "aarav", label: "Aarav Deshmukh", short: "Aarav" },
  { value: "vikram", label: "Vikram Deshmukh", short: "Vikram" },
  { value: "meera", label: "Meera Deshmukh", short: "Meera" },
  { value: "raghavan", label: "Raghavan Deshmukh", short: "Raghavan" },
];

const filterOptions = {
  individual: [
    { value: "all", label: "All Family Members (48)" },
    { value: "Aarav Deshmukh", label: "Aarav Deshmukh (Self)" },
    { value: "Raghavan Deshmukh", label: "Raghavan Deshmukh (G2)" },
    { value: "Vikram Deshmukh", label: "Vikram Deshmukh (G3)" },
    { value: "Govind Deshmukh", label: "Govind Deshmukh (G1)" },
  ],
  branch: [
    { value: "all", label: "All Branches" },
    { value: "Paternal · Deshmukh", label: "Paternal · Deshmukh" },
    { value: "Maternal · Kulkarni", label: "Maternal · Kulkarni" },
    { value: "Extended · Rao", label: "Extended · Rao" },
  ],
  category: [
    { value: "all", label: "All Categories" },
    { value: "Birth", label: "Birth & Adoption" },
    { value: "Marriage", label: "Marriage" },
    { value: "Relocation", label: "Relocation & Residence" },
    { value: "Career Milestone", label: "Education & Career" },
    { value: "Death", label: "Death" },
  ],
  location: [
    { value: "all", label: "All Locations" },
    { value: "Satara, Maharashtra", label: "Satara, Maharashtra" },
    { value: "Pune, Maharashtra", label: "Pune, Maharashtra" },
    { value: "Hyderabad, Telangana", label: "Hyderabad, Telangana" },
    { value: "Bengaluru, Karnataka", label: "Bengaluru, Karnataka" },
  ],
  range: [
    { value: "all", label: "c. 1912 – 2026 (All)" },
    { value: "founding", label: "1910 – 1950 (Founding)" },
    { value: "post-independence", label: "1951 – 1990 (Post-Indep.)" },
    { value: "modern", label: "1991 – 2026 (Modern)" },
  ],
} as const;

const lifetimes = [
  {
    name: "Govind Deshmukh",
    years: "G1 · c. 1912–1984",
    left: "2%",
    width: "61%",
    tone: "bg-primary/25 border-primary border-dashed",
  },
  {
    name: "Raghavan Deshmukh",
    years: "G2 · 1936–2018",
    left: "22%",
    width: "70%",
    tone: "bg-primary/65 border-primary",
  },
  {
    name: "Vikram Deshmukh",
    years: "G3 · 1963–Present",
    left: "45%",
    width: "55%",
    tone: "bg-emerald-800/20 border-emerald-800",
  },
  {
    name: "Aarav Deshmukh",
    years: "G4 · 1994–Present",
    left: "72%",
    width: "28%",
    tone: "bg-destructive/20 border-destructive",
  },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </span>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onValueChange,
}: {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onValueChange: (value: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <Eyebrow>{label}</Eyebrow>
      <Select value={value} onValueChange={(nextValue) => onValueChange(nextValue ?? "all")}>
        <SelectTrigger className="h-9 w-full rounded-sm border-border bg-background text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}

function LifetimeBand() {
  return (
    <Card className="rounded-sm border-border bg-card shadow-none">
      <CardHeader className="gap-1 border-b border-border px-5 py-4 sm:px-6">
        <CardTitle className="font-display text-2xl font-medium">
          Overlapping Lifetimes Across Generations
        </CardTitle>
        <CardDescription className="text-xs">
          Dashed ends indicate approximate or unknown birth/death years.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 px-5 py-5 sm:px-6">
        <div className="ml-[34%] flex justify-between font-mono text-[10px] tabular-nums text-muted-foreground sm:ml-[27%]">
          {[1910, 1940, 1970, 2000, 2026].map((year) => (
            <span key={year}>{year}</span>
          ))}
        </div>
        <div className="space-y-3">
          {lifetimes.map((person) => (
            <div
              key={person.name}
              className="grid grid-cols-12 items-center gap-3"
            >
              <div className="col-span-4 flex min-w-0 flex-col sm:col-span-3">
                <span className="truncate text-xs font-medium text-foreground">
                  {person.name}
                </span>
                <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
                  {person.years}
                </span>
              </div>
              <div className="relative col-span-8 h-5 overflow-hidden rounded-sm border border-border bg-muted/60 sm:col-span-9">
                <div
                  className={`absolute inset-y-1 rounded-[2px] border ${person.tone}`}
                  style={{ left: person.left, width: person.width }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function EventCard({ event }: { event: TimelineEvent }) {
  const approximate = event.status === "Estimated Date";
  const confirmed = event.status === "Confirmed";
  const multiPerson = event.peopleLabel !== "Individual";

  return (
    <article
      className={`rounded-sm border bg-card p-4 shadow-none sm:p-5 ${
        approximate ? "border-dashed border-destructive/70" : "border-border"
      }`}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="flex flex-col gap-1 sm:col-span-3">
          <span
            className={`font-serif text-3xl font-normal tabular-nums ${
              approximate ? "text-destructive" : "text-foreground"
            }`}
          >
            {event.yearLabel}
          </span>
          <span className="font-sans text-[10px] text-muted-foreground">
            {event.dateLabel}
          </span>
          <span
            className={`mt-1 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide ${
              confirmed ? "text-emerald-800" : "text-muted-foreground"
            }`}
          >
            {multiPerson ? (
              <Users className="size-3.5" />
            ) : (
              <CalendarDays className="size-3.5" />
            )}
            {event.peopleLabel}
          </span>
        </div>

        <div className="flex min-w-0 flex-col gap-2 sm:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge
              variant="outline"
              className={`rounded-sm font-sans text-[10px] font-medium uppercase tracking-wider ${
                event.category === "Marriage" || event.category === "Birth"
                  ? "border-emerald-800/60 text-emerald-800"
                  : "border-primary/70 text-primary"
              }`}
            >
              {event.category}
            </Badge>
            <Badge
              variant="outline"
              className={`rounded-sm font-mono text-[9px] font-medium uppercase tracking-wider ${
                confirmed
                  ? "border-emerald-800/60 text-emerald-800"
                  : "border-dashed border-destructive/70 text-destructive"
              }`}
            >
              {event.status}
            </Badge>
          </div>
          <h3 className="font-display text-xl font-medium leading-tight text-foreground sm:text-2xl">
            {event.title}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {event.description}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2">
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
              <MapPin className="size-3 shrink-0" />
              {event.location} · {event.source}
            </span>
            <Link
              to={event.href}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              {event.hrefLabel}
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FamilyTimelinePage() {
  const [scope, setScope] = useState<"family" | "individual">("family");
  const [perspective, setPerspective] = useState("aarav");
  const [individual, setIndividual] = useState("all");
  const [branch, setBranch] = useState("all");
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("all");
  const [dateRange, setDateRange] = useState("all");

  const selectedPerson =
    people.find((person) => person.value === perspective) ?? people[0];

  const visibleEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesScope =
        scope === "family" || event.people.includes(selectedPerson.label);
      const matchesIndividual =
        individual === "all" || event.people.includes(individual);
      const matchesBranch = branch === "all" || event.branch === branch;
      const matchesCategory = category === "all" || event.category === category;
      const matchesLocation =
        location === "all" || event.location === location;
      const matchesRange =
        dateRange === "all" ||
        (dateRange === "founding" && event.year >= 1910 && event.year <= 1950) ||
        (dateRange === "post-independence" &&
          event.year >= 1951 &&
          event.year <= 1990) ||
        (dateRange === "modern" && event.year >= 1991 && event.year <= 2026);

      return (
        matchesScope &&
        matchesIndividual &&
        matchesBranch &&
        matchesCategory &&
        matchesLocation &&
        matchesRange
      );
    });
  }, [
    branch,
    category,
    dateRange,
    individual,
    location,
    scope,
    selectedPerson.label,
  ]);

  const resetFilters = () => {
    setIndividual("all");
    setBranch("all");
    setCategory("all");
    setLocation("all");
    setDateRange("all");
  };

  return (
    <main className="mx-auto flex w-full max-w-355 flex-col gap-5 px-4 py-6 sm:px-6 lg:px-7 lg:py-8">
      <section className="flex flex-col justify-between gap-4 border-b border-border pb-5 lg:flex-row lg:items-end">
        <div className="flex max-w-3xl flex-col gap-2">
          <Eyebrow>Family Explorer · Chronological Archive</Eyebrow>
          <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Family Timeline
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Track births, marriages, migrations, and milestones across four
            generations, preserving approximate dates and distinguishing
            confirmed records from oral estimates.
          </p>
        </div>
        <Button className="inline-flex h-9 shrink-0 items-center justify-center gap-2 border border-primary bg-secondary px-4 text-xs font-medium text-primary no-underline transition-colors hover:bg-accent">
          Add Life Event
        </Button>
      </section>

      <section
        aria-label="Timeline perspective"
        className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border bg-card p-3.5"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-sans text-xs font-normal text-primary">
            Timeline Perspective:
          </span>
          <Select value={perspective} onValueChange={(nextValue) => setPerspective(nextValue ?? "aarav")}>
            <SelectTrigger className="h-8 w-full min-w-64 rounded-sm border-border bg-background text-xs sm:w-auto">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="aarav">
                Aarav Deshmukh (My Perspective · Prioritizes my line)
              </SelectItem>
              <SelectItem value="vikram">Vikram Deshmukh (Father)</SelectItem>
              <SelectItem value="meera">Meera Deshmukh (Mother)</SelectItem>
              <SelectItem value="raghavan">Raghavan Deshmukh (Dada)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <span className="font-sans text-[10px] text-muted-foreground">
          Signed in as Aarav · Relative labels update dynamically
        </span>
      </section>

      <section
        aria-label="Timeline filters"
        className="grid grid-cols-1 items-end gap-3 rounded-sm border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <FilterSelect
          label="Individual"
          value={individual}
          options={filterOptions.individual}
          onValueChange={setIndividual}
        />
        <FilterSelect
          label="Family Branch"
          value={branch}
          options={filterOptions.branch}
          onValueChange={setBranch}
        />
        <FilterSelect
          label="Event Category"
          value={category}
          options={filterOptions.category}
          onValueChange={setCategory}
        />
        <FilterSelect
          label="Location"
          value={location}
          options={filterOptions.location}
          onValueChange={setLocation}
        />
        <FilterSelect
          label="Date Range"
          value={dateRange}
          options={filterOptions.range}
          onValueChange={setDateRange}
        />
        {(individual !== "all" ||
          branch !== "all" ||
          category !== "all" ||
          location !== "all" ||
          dateRange !== "all") && (
          <div className="sm:col-span-2 lg:col-span-5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="h-7 px-2 text-xs text-muted-foreground"
            >
              Reset filters
            </Button>
          </div>
        )}
      </section>

      <LifetimeBand />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section
          aria-label="Chronological events"
          className="flex min-w-0 flex-col gap-4 lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Eyebrow>
              Showing {visibleEvents.length} Key Events · Sorted Chronologically
            </Eyebrow>
            <span className="font-mono text-[10px] text-muted-foreground">
              Shared vs. Individual Indicators
            </span>
          </div>

          {visibleEvents.length > 0 ? (
            visibleEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <Card className="rounded-sm border-dashed border-border bg-card shadow-none">
              <CardContent className="flex flex-col items-center gap-2 px-6 py-12 text-center">
                <CircleHelp className="size-6 text-muted-foreground" />
                <p className="font-display text-xl text-foreground">
                  No events match these filters
                </p>
                <p className="max-w-sm text-xs text-muted-foreground">
                  Try a different person, branch, category, location, or date
                  range.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={resetFilters}
                  className="mt-2 rounded-sm text-xs"
                >
                  Clear filters
                </Button>
              </CardContent>
            </Card>
          )}
        </section>

        <aside className="flex flex-col gap-5 lg:col-span-4">
          <Card className="rounded-sm border-border bg-card shadow-none">
            <CardHeader className="gap-1 px-5 pb-2 pt-5">
              <Eyebrow>Chronology Summary</Eyebrow>
            </CardHeader>
            <CardContent className="space-y-4 px-5 pb-5">
              <dl className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1 rounded-sm border border-border bg-muted/50 p-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Total Events
                  </dt>
                  <dd className="font-serif text-3xl tabular-nums text-foreground font-normal">
                    34
                  </dd>
                </div>
                <div className="flex flex-col gap-1 rounded-sm border border-border bg-muted/50 p-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Approx. Dates
                  </dt>
                  <dd className="font-serif text-3xl tabular-nums text-destructive font-normal">
                    6
                  </dd>
                </div>
              </dl>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Approximate dates (such as{" "}
                <span className="font-sans text-[10px]">c. 1942</span> or{" "}
                <span className="font-sans text-[10px]">Early 1940s</span>) are
                preserved in sequence without forcing fabricated precision.
              </p>
              <Button
                variant="outline"
                className="h-9 w-full rounded-sm text-xs"
              >
                <Link to="/app/family/events">
                  Manage All Events &amp; Milestones
                  
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-sm border-border bg-card shadow-none">
            <CardHeader className="gap-1 px-5 pb-1 pt-5">
              <Eyebrow>Historical Gaps</Eyebrow>
            </CardHeader>
            <CardContent className="space-y-3 px-5 pb-5">
              <p className="text-xs leading-relaxed text-muted-foreground">
                No events are recorded between{" "}
                <span className="font-mono text-[10px]">1912–1936</span> for the
                maternal Kulkarni branch. Add an approximate milestone or oral
                note when ready.
              </p>
              <Link
                to="/app/family/events/new"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                + Record approximate milestone
                <ArrowRight className="size-3" />
              </Link>
            </CardContent>
          </Card>

          <div className="flex items-start gap-2 rounded-sm border border-border bg-muted/40 p-3">
            <Clock3 className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Timeline entries retain their original date precision and source
              provenance. An estimate is never silently converted into an exact
              date.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}