import { Link } from 'react-router'

import { FeaturePreview } from '../components/FeaturePreview'
import type { FeaturePreviewType } from '../components/FeaturePreview'
import { GraphPreview } from '../components/GraphPreview'

interface Feature {
  number: string
  category: string
  title: string
  description: string
  type: FeaturePreviewType
}

const features: Feature[] = [
  {
    number: '01',
    category: 'Interactive Lineage Graph',
    title: 'Explore Your Lineage',
    description:
      'Navigate biological, marital, and extended relationships across generations—and re-center the graph around any family member.',
    type: 'lineage',
  },
  {
    number: '02',
    category: 'Individual Profiles & Memories',
    title: 'Preserve Every Story',
    description:
      'Attach biographies, photographs, and personal milestones directly to the people who lived them.',
    type: 'memories',
  },
  {
    number: '03',
    category: 'Sourced Records & Provenance',
    title: 'Build Your Family Archive',
    description:
      'Keep certificates, traditions, and dates organized with clear provenance—knowing what is verified and what needs review.',
    type: 'archive',
  },
  {
    number: '04',
    category: 'Relationship Intelligence',
    title: 'Discover Your Connections',
    description:
      'Trace how any two family members connect across generations, common ancestors, and extended branches in plain language.',
    type: 'connections',
  },
]

const steps = [
  {
    number: 'Step 1',
    title: 'Begin With Yourself',
    description:
      'Create your personal profile, establish your roots, and choose exactly who can view your private records.',
  },
  {
    number: 'Step 2',
    title: 'Connect Your Generations',
    description:
      'Add parents, siblings, spouses, and extended relatives—or link existing individuals as your family graph grows.',
  },
  {
    number: 'Step 3',
    title: 'Preserve Your Legacy',
    description:
      'Attach stories, photographs, historical documents, and family traditions for future generations to explore.',
  },
]

const familyStories = [
  {
    generation: "Generation 2 · Elder's Chronicle",
    title: 'Raghavan Deshmukh (1936–2018)',
    description:
      '“When we moved from Satara to Pune in 1954, all we carried were two trunks of books and a brass lamp my mother lit every evening.”',
    note: 'Oral History Recording · 2016',
  },
  {
    generation: "Generation 3 · Parents' Milestones",
    title: 'Meera & Vikram Deshmukh',
    description:
      'Preserved handwritten Marathi recipes, wedding photographs from 1991, and medical notes that help the next generation understand their health history.',
    note: 'Family Milestones · 1991–2024',
  },
  {
    generation: 'Generation 4 · Next Generation',
    title: 'Aarav & Ananya Deshmukh',
    description:
      "Discovering how their Pune and Hyderabad cousins connect, and keeping their grandfather's voice alive for their own children.",
    note: 'Living Archive · Present',
  },
]

const sectionContainer = 'mx-auto w-full max-w-[1240px] px-4 sm:px-7'

const eyebrow =
  'font-sans text-[10px] font-medium uppercase tracking-[0.18em] leading-relaxed text-primary'

const sectionTitle =
  'font-display text-balance text-4xl font-medium leading-[1.08] tracking-tight text-foreground sm:text-5xl'

const card =
  'flex flex-col justify-between gap-6 rounded-lg border border-border bg-card p-5 sm:p-6'

export function LandingPage() {
  return (
    <main id="top">
      {/* Hero */}
      <section
        className={`${sectionContainer} flex flex-col gap-9 py-14 sm:gap-14 sm:py-20`}
      >
        <div className="mx-auto flex max-w-225 flex-col items-center gap-5 text-center sm:gap-5.5">
          <span className={eyebrow}>
            Living Family Archive · Preserving Roots Across Generations
          </span>

          <h1 className="text-balance font-display text-[clamp(41px,7.3vw,82px)] font-medium leading-[0.98] tracking-tight text-foreground">
            Every Family Has a Story.
            <br />
            <em className="font-medium not-italic text-primary">
              Make Sure It Lives On.
            </em>
          </h1>

          <p className="max-w-155 text-[13px] leading-[1.75] text-muted-foreground sm:text-sm">
            Discover your roots, connect generations, and preserve your
            family&apos;s history, memories, and relationships in one enduring
            archive.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-0.5">
            <Link
              to="/onboarding"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Start Your Family Story
            </Link>

            <a
              href="#features"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-card px-5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Explore the Experience
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <GraphPreview />
      </section>

      {/* Vision */}
      <section
        id="vision"
        className="border-y border-border bg-muted/30 px-5 py-14 sm:px-7 sm:py-17.5"
      >
        <div className="mx-auto flex max-w-190 flex-col items-center gap-4.5 text-center">
          <span className={eyebrow}>Why Udbhavasutra Exists</span>

          <h2 className={sectionTitle}>
            Your Roots Deserve More Than a Memory.
          </h2>

          <p className="max-w-170 text-[13px] leading-[1.75] text-muted-foreground sm:text-sm">
            Family histories are often scattered across old photographs, paper
            records, personal conversations, and fading memories. Over time,
            the stories and connections that shaped who we are can quietly
            disappear between generations.
          </p>

          <p className="max-w-170 text-[13px] leading-[1.75] text-muted-foreground sm:text-sm">
            Udbhavasutra gives your family one private, enduring space to bring
            those pieces together—connecting people, places, traditions, and
            lived stories so nothing important is lost.
          </p>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className={`${sectionContainer} flex flex-col gap-6 py-14 sm:gap-8 sm:py-17.5`}
      >
        <div className="flex max-w-170 flex-col gap-2.5">
          <span className={eyebrow}>
            Built as a Living Family Knowledge Graph
          </span>
          <h2 className={sectionTitle}>
            Everything That Makes Your Family, Your Family.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {features.map((feature) => (
            <article
              key={feature.number}
              className={`${card} ${
                feature.type === 'lineage' || feature.type === 'connections'
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5'
              }`}
            >
              <div className="flex flex-col items-start gap-2.5">
                <span className={eyebrow}>
                  {feature.number} · {feature.category}
                </span>
                <h3 className="font-display text-[25px] font-medium leading-tight text-foreground sm:text-[27px]">
                  {feature.title}
                </h3>
                <p className="max-w-150 text-xs leading-[1.7] text-muted-foreground sm:text-[12.5px]">
                  {feature.description}
                </p>
              </div>

              <FeaturePreview type={feature.type} />
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-y border-border bg-muted/30 py-14 sm:py-17"
      >
        <div className={`${sectionContainer} flex flex-col gap-6 sm:gap-8`}>
          <div className="mx-auto flex max-w-190 flex-col items-center gap-2.5 text-center">
            <span className={eyebrow}>Three Simple Steps</span>
            <h2 className={sectionTitle}>
              Start With One Story. Build a Legacy Together.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 sm:gap-5">
            {steps.map((step) => (
              <article
                key={step.number}
                className="flex flex-col justify-start gap-3 rounded-lg border border-border bg-card p-5 sm:p-6"
              >
                <span className="font-mono text-[10px] uppercase text-primary">
                  {step.number}
                </span>
                <h3 className="font-display text-[25px] font-medium leading-tight text-foreground sm:text-[27px]">
                  {step.title}
                </h3>
                <p className="text-xs leading-[1.7] text-muted-foreground sm:text-[12.5px]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Family stories */}
      <section
        id="stories"
        className={`${sectionContainer} flex flex-col gap-6 py-14 sm:gap-8 sm:py-17.5`}
      >
        <div className="flex max-w-170 flex-col gap-2.5">
          <span className={eyebrow}>Across Three Generations</span>
          <h2 className={sectionTitle}>
            Some Stories Deserve to Travel Through Generations.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 sm:gap-5">
          {familyStories.map((story, index) => (
            <article
              key={story.generation}
              className={`flex min-h-62.5 flex-col justify-between gap-6 rounded-lg border p-5 sm:p-6 ${
                index === 2
                  ? 'border-primary/50 bg-accent/30'
                  : 'border-border bg-card'
              }`}
            >
              <div className="flex flex-col items-start gap-3">
                <span className={eyebrow}>{story.generation}</span>
                <h3 className="font-display text-[25px] font-medium leading-tight text-foreground sm:text-[27px]">
                  {story.title}
                </h3>
                <p className="text-xs leading-[1.7] text-muted-foreground sm:text-[12.5px]">
                  {story.description}
                </p>
              </div>

              <span
                className={`border-t border-border pt-3.5 font-mono text-[9px] ${
                  index === 2 ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {story.note}
              </span>
            </article>
          ))}
        </div>

        <p className="mx-auto max-w-180 text-balance text-center font-display text-2xl italic leading-snug text-foreground sm:text-[27px]">
          “Every photograph holds a memory. Every name carries a story. Every
          generation leaves something worth remembering.”
        </p>
      </section>

      {/* Closing CTA */}
      <section
        id="start"
        className="border-t border-border bg-card px-5 py-14 sm:px-7 sm:py-19"
      >
        <div className="mx-auto flex max-w-190 flex-col items-center gap-5 text-center">
          <span className={eyebrow}>Private by Default · Built to Last</span>

          <h2 className="text-balance font-display text-[clamp(48px,7vw,78px)] font-medium leading-[0.98] tracking-tight text-foreground">
            Your Family&apos;s Story
            <br />
            <em className="font-medium not-italic text-primary">
              Starts With You.
            </em>
          </h2>

          <p className="max-w-150 text-[13px] leading-[1.75] text-muted-foreground sm:text-sm">
            Take the first step towards preserving your family&apos;s history.
            Build something future generations can discover, explore, and
            cherish.
          </p>

          <Link
            to="/onboarding"
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Begin Your Family Journey
          </Link>
        </div>
      </section>
    </main>
  )
}