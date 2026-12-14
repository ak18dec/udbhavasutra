import { Link } from 'react-router'
import './overview.css'

const metrics = [
  ['48', 'Family members'],
  ['4', 'Known generations'],
  ['14', 'Direct ancestors'],
  ['34', 'Extended family'],
  ['89 / 112', 'Verified relations'],
]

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
]

const recentMembers = [
  ['Kavya Nair', 'Spouse · Marital · Added 2 days ago', 'Verified', 'verified'],
  ['Devika Rao', 'Second Cousin Once Removed · Pune', 'Inferred', 'inferred'],
]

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
        <path className="overview-lineage__marital" d="M310 125h140M380 205h140" />
        <path className="overview-lineage__unverified" d="M560 55 640 155" />
      </g>

      {[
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
      ].map((person) => (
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

export function OverviewPage() {
  return (
    <div className="overview-page">
      <div className="overview-dashboard">
        <section className="overview-welcome">
          <div className="overview-welcome__identity">
            <span className="overview-welcome__avatar">AD</span>
            <div>
              <div className="overview-welcome__meta">
                <span className="eyebrow">Deshmukh–Kulkarni Lineage</span>
                <code>US-1994-AD</code>
              </div>
              <h1>Namaste, Aarav Deshmukh</h1>
              <p>
                Your personal archive and 4-generation family knowledge graph
                · Private by default
              </p>
            </div>
          </div>

          <Link className="btn overview-welcome__link" to="/app/explorer">
            Open Family Explorer <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section
          className="overview-metrics"
          aria-label="Family archive statistics"
        >
          {metrics.map(([value, label], index) => (
            <article
              className={
                index === metrics.length - 1
                  ? 'overview-metric overview-metric--verified'
                  : 'overview-metric'
              }
              key={label}
            >
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </section>

        <div className="overview-primary-grid">
          <section className="overview-graph plate">
            <header className="overview-card-heading overview-graph__heading">
              <div>
                <span className="eyebrow">Live Lineage Graph Preview</span>
                <h2>4 Generations · Centered on Aarav Deshmukh</h2>
              </div>
              <div className="overview-legend" aria-label="Relationship types">
                <span><i className="overview-legend__biological" />Biological</span>
                <span><i className="overview-legend__marital" />Marital</span>
                <span><i className="overview-legend__unverified" />Unverified</span>
              </div>
            </header>

            <LineagePreview />

            <footer className="overview-graph__footer">
              <span>
                Inspect lineage, medical provenance, and memories in Family
                Explorer.
              </span>
              <Link to="/app/explorer">
                Expand full 2D / 3D graph →
              </Link>
            </footer>
          </section>

          <aside className="overview-discoveries">
            <article className="overview-discovery-card plate">
              <header className="overview-card-heading">
                <h2>Recent Discoveries</h2>
                <Link to="/app/insights">Insights</Link>
              </header>

              {discoveries.map((discovery) => (
                <div
                  className={`overview-discovery overview-discovery--${discovery.status}`}
                  key={discovery.type}
                >
                  <span className="eyebrow">{discovery.type}</span>
                  <p>{discovery.detail}</p>
                </div>
              ))}
            </article>

            <article className="overview-completeness plate">
              <header>
                <h2>Your Profile: 82%</h2>
                <Link to="/app/profile">Complete →</Link>
              </header>
              <div className="overview-completeness__bar">
                <span />
              </div>
              <p>
                Missing sections: Genetic markers (optional), 1994–2002
                childhood milestones.
              </p>
            </article>
          </aside>
        </div>

        <section className="overview-bottom-grid">
          <article className="overview-bottom-card plate">
            <header className="overview-card-heading">
              <h2>Recently Added Members</h2>
              <Link to="/app/directory">View all 48 →</Link>
            </header>

            <div className="overview-member-list">
              {recentMembers.map(([name, description, status, kind]) => (
                <div className="overview-member" key={name}>
                  <div>
                    <strong>{name}</strong>
                    <span>{description}</span>
                  </div>
                  <span className={`overview-badge overview-badge--${kind}`}>
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="overview-bottom-card plate">
            <header className="overview-card-heading">
              <h2>Family Health Overview</h2>
              <Link to="/app/health">Health Intelligence →</Link>
            </header>

            <div className="overview-health-stats">
              <div>
                <strong>18</strong>
                <span>O+ Members</span>
              </div>
              <div>
                <strong>11</strong>
                <span>B+ Members</span>
              </div>
              <div>
                <strong>3</strong>
                <span>Generational Patterns</span>
              </div>
            </div>

            <p className="overview-health-note">
              Self-reported history is distinguished from clinically confirmed
              records. Patterns are never presented as a diagnosis.
            </p>
          </article>
        </section>
      </div>
    </div>
  )
}