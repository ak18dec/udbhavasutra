import './landing.css'

const graphPeople = [
  { x: 34, y: 68, width: 114, role: 'PATERNAL AUNT', name: 'Vasudha Rao', kind: 'extended' },
  { x: 530, y: 58, width: 116, role: 'FATHER-IN-LAW', name: 'Narayan K.', kind: 'extended' },
  { x: 530, y: 206, width: 116, role: 'MOTHER-IN-LAW', name: 'Lakshmi K.', kind: 'extended' },
  { x: 34, y: 200, width: 118, role: 'DAUGHTER-IN-LAW', name: 'Kavya Nair', kind: 'extended' },
  { x: 184, y: 44, width: 120, role: 'FATHER', name: 'Raghavan D.', kind: 'direct' },
  { x: 376, y: 44, width: 120, role: 'MOTHER', name: 'Savitri D.', kind: 'direct' },
  { x: 444, y: 131, width: 122, role: 'SPOUSE', name: 'Meera Deshmukh', kind: 'spouse' },
  { x: 190, y: 218, width: 128, role: 'SON', name: 'Aarav Deshmukh', kind: 'child' },
  { x: 362, y: 218, width: 132, role: 'DAUGHTER', name: 'Ananya Deshmukh', kind: 'child' },
]

const features = [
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

function GraphPreview() {
  return (
    <div className="graph-preview">
      <div className="graph-preview__bar">
        <span className="eyebrow">Focus: Vikram Deshmukh</span>
        <span className="graph-preview__hint">· Double-click any node to re-center</span>
        <div className="graph-legend" aria-label="Relationship types">
          <span><i className="legend-dot legend-dot--direct" /> Direct tie</span>
          <span><i className="legend-dot legend-dot--marital" /> Marital</span>
          <span><i className="legend-dot legend-dot--extended" /> Extended</span>
        </div>
      </div>

      <div className="graph-preview__body">
        <div className="family-graph">
          <svg
            viewBox="0 0 680 300"
            role="img"
            aria-label="Family relationship graph centered on Vikram Deshmukh"
          >
            <circle cx="340" cy="150" r="96" className="orbit orbit--inner" />
            <circle cx="340" cy="150" r="144" className="orbit orbit--outer" />
            <g className="graph-lines">
              <line x1="340" y1="150" x2="244" y2="64" className="relation relation--direct" />
              <line x1="340" y1="150" x2="436" y2="64" className="relation relation--direct" />
              <line x1="340" y1="150" x2="494" y2="150" className="relation relation--marital" />
              <line x1="340" y1="150" x2="254" y2="236" className="relation relation--child" />
              <line x1="340" y1="150" x2="426" y2="236" className="relation relation--child" />
              <line x1="244" y1="64" x2="110" y2="86" className="relation relation--extended" />
              <line x1="494" y1="150" x2="586" y2="76" className="relation relation--extended" />
              <line x1="494" y1="150" x2="586" y2="224" className="relation relation--extended" />
              <line x1="254" y1="236" x2="114" y2="218" className="relation relation--marital" />
            </g>
            {graphPeople.map((person) => (
              <g
                className={`graph-person graph-person--${person.kind}`}
                key={person.role}
              >
                <rect
                  x={person.x}
                  y={person.y}
                  width={person.width}
                  height={person.kind === 'extended' ? 36 : 38}
                  rx="2"
                />
                <text
                  x={person.x + person.width / 2}
                  y={person.y + 15}
                  className="graph-person__role"
                >
                  {person.role}
                </text>
                <text
                  x={person.x + person.width / 2}
                  y={person.y + 29}
                  className="graph-person__name"
                >
                  {person.name}
                </text>
              </g>
            ))}
            <g className="graph-person graph-person--focus">
              <rect x="260" y="126" width="160" height="48" rx="2" />
              <text x="340" y="144" className="graph-person__role">FOCUS · CENTER</text>
              <text x="340" y="161" className="graph-person__name">Vikram Deshmukh</text>
              <circle cx="418" cy="128" r="8" className="graph-person__add" />
              <text x="418" y="132" className="graph-person__plus">+</text>
            </g>
          </svg>
        </div>

        <aside className="focus-card">
          <div className="focus-card__identity">
            <div className="avatar">VD</div>
            <div>
              <span className="eyebrow">Focus Individual</span>
              <h3>Vikram Deshmukh</h3>
            </div>
          </div>
          <p>
            Mechanical engineer &amp; primary custodian of Pune municipal and
            family records (1963–). Direct ties highlighted in the inner orbit.
          </p>
          <div className="focus-card__stats">
            <span>5 direct ties</span>
            <span>4 extended visible</span>
          </div>
        </aside>
      </div>
    </div>
  )
}

function FeaturePreview({ type }: { type: string }) {
  if (type === 'lineage') {
    return (
      <div className="mini-preview">
        <div className="mini-preview__topline">
          <span>Focus: Vikram Deshmukh</span>
          <span className="accent">4 generations</span>
        </div>
        <div className="lineage-mini">
          <div><small>Father</small><span>Raghavan D.</span></div>
          <div className="lineage-mini__center"><small>Center</small><span>Vikram D.</span></div>
          <div className="lineage-mini__spouse"><small>Spouse</small><span>Meera D.</span></div>
        </div>
      </div>
    )
  }

  if (type === 'memories') {
    return (
      <div className="mini-preview mini-preview--list">
        <div className="profile-line">
          <div className="avatar avatar--small">RD</div>
          <div><strong>Raghavan Deshmukh</strong><small>1936–2018 · Pune</small></div>
        </div>
        <div className="record-line"><span>1965 · Pune Household Portrait</span><em>Archive</em></div>
        <div className="record-line"><span>2016 · Oral History: Satara Years</span><em className="accent">Audio</em></div>
      </div>
    )
  }

  if (type === 'archive') {
    return (
      <div className="mini-preview mini-preview--records">
        <div className="archive-line"><span>Satara Municipal Registry (1936)</span><em>Verified</em></div>
        <div className="archive-line"><span>Gudi Padwa Oral Chronicle</span><em className="accent">Tradition</em></div>
        <div className="archive-line archive-line--review"><span>1962 Pune School Record</span><em>Review</em></div>
      </div>
    )
  }

  return (
    <div className="mini-preview mini-preview--path">
      <div className="mini-preview__topline">
        <span className="accent">Aarav Deshmukh → Devika Rao</span>
        <span>5 hops · +1 gen</span>
      </div>
      <div className="path-nodes">
        {['Aarav', 'Vikram', 'Raghavan', 'Vasudha Rao', 'Devika Rao'].map((name, index) => (
          <span key={name}>
            {index > 0 && <b aria-hidden="true">→</b>}
            <i>{name}</i>
          </span>
        ))}
      </div>
      <small>First Cousin Once Removed · Common ancestors: Govind &amp; Tara Deshmukh</small>
    </div>
  )
}

function LandingPage() {
  return (
    <main id="top">
      <section className="hero section-wrap">
        <div className="hero__copy">
          <span className="eyebrow">Living Family Archive · Preserving Roots Across Generations</span>
          <h1>
            Every Family Has a Story.
            <br />
            <em>Make Sure It Lives On.</em>
          </h1>
          <p>
            Discover your roots, connect generations, and preserve your family&apos;s
            history, memories, and relationships in one enduring archive.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="/onboarding">Start Your Family Story</a>
            <a className="button button--secondary" href="#features">Explore the Experience <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <GraphPreview />
      </section>

      <section className="vision-section" id="vision">
        <div className="section-copy">
          <span className="eyebrow">Why Udbhavasutra Exists</span>
          <h2>Your Roots Deserve More Than a Memory.</h2>
          <p>
            Family histories are often scattered across old photographs, paper
            records, personal conversations, and fading memories. Over time, the
            stories and connections that shaped who we are can quietly disappear
            between generations.
          </p>
          <p>
            Udbhavasutra gives your family one private, enduring space to bring
            those pieces together—connecting people, places, traditions, and lived
            stories so nothing important is lost.
          </p>
        </div>
      </section>

      <section className="features-section section-wrap" id="features">
        <div className="section-heading">
          <span className="eyebrow">Built as a Living Family Knowledge Graph</span>
          <h2>Everything That Makes Your Family, Your Family.</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article
              className={`feature-card feature-card--${feature.type}`}
              key={feature.number}
            >
              <div>
                <span className="eyebrow">{feature.number} · {feature.category}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
              <FeaturePreview type={feature.type} />
            </article>
          ))}
        </div>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="section-wrap">
          <div className="section-heading section-heading--center">
            <span className="eyebrow">Three Simple Steps</span>
            <h2>Start With One Story. Build a Legacy Together.</h2>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-card__number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="stories-section section-wrap" id="stories">
        <div className="section-heading">
          <span className="eyebrow">Across Three Generations</span>
          <h2>Some Stories Deserve to Travel Through Generations.</h2>
        </div>
        <div className="stories-grid">
          {familyStories.map((story, index) => (
            <article className={`story-card${index === 2 ? ' story-card--featured' : ''}`} key={story.generation}>
              <div>
                <span className="eyebrow">{story.generation}</span>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
              </div>
              <span className="story-card__note">{story.note}</span>
            </article>
          ))}
        </div>
        <p className="closing-quote">
          “Every photograph holds a memory. Every name carries a story. Every
          generation leaves something worth remembering.”
        </p>
      </section>

      <section className="closing-cta" id="start">
        <div className="section-copy">
          <span className="eyebrow">Private by Default · Built to Last</span>
          <h2>Your Family&apos;s Story<br /><em>Starts With You.</em></h2>
          <p>
            Take the first step towards preserving your family&apos;s history. Build
            something future generations can discover, explore, and cherish.
          </p>
          <a className="button button--primary" href="/onboarding">Begin Your Family Journey</a>
        </div>
      </section>
    </main>
  )
}

export default LandingPage
