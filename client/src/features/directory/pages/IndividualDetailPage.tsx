import { Link, useParams } from 'react-router'
import { familyMembers, type FamilyMember } from '../data/peopleData'
import '../styles/individual-detail.css'

const egoPositions = [
  { x: 160, y: 30 },
  { x: 255, y: 95 },
  { x: 160, y: 160 },
  { x: 65, y: 95 },
]

function LocalEgoGraph({ person }: { person: FamilyMember }) {
  const connections = person.connected.slice(0, egoPositions.length)

  return (
    <svg
      className="individual-ego-graph"
      viewBox="0 0 320 190"
      role="img"
      aria-label={`Immediate family connections for ${person.name}`}
    >
      {connections.map((connection, index) => (
        <line
          className={
            connection.relation.toLowerCase().includes('spouse')
              ? 'individual-ego-graph__edge individual-ego-graph__edge--marital'
              : 'individual-ego-graph__edge'
          }
          key={connection.name}
          x1="160"
          y1="95"
          x2={egoPositions[index].x}
          y2={egoPositions[index].y}
        />
      ))}

      <circle
        className="individual-ego-graph__center"
        cx="160"
        cy="95"
        r="18"
      />

      <text
        className="individual-ego-graph__center-label"
        x="160"
        y="99"
      >
        {person.initials}
      </text>

      {connections.map((connection, index) => (
        <g key={connection.name}>
          <circle
            className="individual-ego-graph__node"
            cx={egoPositions[index].x}
            cy={egoPositions[index].y}
            r="12"
          />

          <text
            className="individual-ego-graph__node-label"
            x={egoPositions[index].x}
            y={egoPositions[index].y + 3}
          >
            {connection.initials}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function IndividualDetailPage() {
  const { individualId } = useParams()

  const person = familyMembers.find(
    (member) => member.id === individualId,
  )

  if (!person) {
    return (
      <main className="individual-detail individual-detail--not-found">
        <span className="eyebrow">Family Archive</span>
        <h1>Individual not found</h1>
        <p>
          This person may have been removed or the profile link is invalid.
        </p>
        <Link className="btn solid" to="/app/directory">
          Return to directory
        </Link>
      </main>
    )
  }

  return (
    <main className="individual-detail">
      <div className="individual-detail__workspace">
        <Link className="individual-detail__back" to="/app/directory">
          ← People Directory
        </Link>

        <section className="individual-detail__hero plate">
          <div className="individual-detail__identity">
            <span
              className={`individual-detail__avatar${person.status !== 'Verified' ? ' individual-detail__avatar--unverified' : ''}`}
            >
              {person.initials}
            </span>

            <div>
              <div className="individual-detail__meta">
                <span className="eyebrow">{person.relationToYou}</span>

                <span
                  className={`individual-detail__status individual-detail__status--${person.status === 'Awaiting Review' ? 'review' : person.status.toLowerCase()}`}
                >
                  {person.status}
                </span>

                <span className="individual-detail__completion">
                  {person.completeness}% Complete
                </span>
              </div>

              <h1>{person.name}</h1>
              <p>
                {person.dates} · {person.location} · {person.vocation}
              </p>
            </div>
          </div>

          <div className="individual-detail__actions">
            <Link
              className="btn individual-detail__trace"
              to="/app/connections"
            >
              Trace path from Me
            </Link>

            <Link className="btn" to="/app/explorer">
              Focus in Graph →
            </Link>
          </div>
        </section>

        <div className="individual-detail__columns">
          <section className="individual-detail__records">
            <article className="individual-record plate">
              <header className="individual-record__header">
                <h2>Personal Timeline</h2>
                <span>Source &amp; Verification Provenance</span>
              </header>

              <div className="individual-timeline">
                {person.timeline.map((item) => (
                  <div
                    className="individual-timeline__item"
                    key={`${item.year}-${item.event}`}
                  >
                    <span className="individual-timeline__year">
                      {item.year}
                    </span>

                    <div>
                      <strong>{item.event}</strong>
                      <small>Source: {item.source}</small>
                    </div>

                    <span
                      className={`individual-detail__status individual-detail__status--${item.status.toLowerCase().replaceAll(' ', '-')}`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </article>

            <article className="individual-record plate">
              <header className="individual-record__header">
                <h2>Medical, Blood Group &amp; Physical</h2>
                <span>Family Shared Record · Permission Controlled</span>
              </header>

              <dl className="individual-detail__facts">
                <div>
                  <dt>Blood group</dt>
                  <dd>{person.bloodGroup}</dd>
                </div>

                <div>
                  <dt>Documented history</dt>
                  <dd>{person.medicalHistory}</dd>
                </div>

                <div>
                  <dt>Physical traits</dt>
                  <dd>{person.physicalTraits}</dd>
                </div>
              </dl>

              <p className="individual-detail__privacy">
                Sensitive health records are shared only with permission.
                Family patterns are not medical diagnoses.
              </p>
            </article>

            <article className="individual-record plate">
              <header className="individual-record__header">
                <h2>Documents &amp; Memories</h2>
                <span>{person.documents.length} archival items</span>
              </header>

              <div className="individual-documents">
                {person.documents.map((document) => (
                  <div
                    className="individual-document"
                    key={document.title}
                  >
                    <code>{document.type}</code>
                    <strong>{document.title}</strong>
                    <span>{document.detail}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <aside className="individual-detail__aside">
            <article className="individual-ego plate">
              <header className="individual-record__header">
                <h2>Local Ego Graph</h2>
                <span>1-hop neighborhood</span>
              </header>

              <LocalEgoGraph person={person} />
            </article>

            <article className="individual-lineage plate">
              <h2 className="eyebrow">Immediate Lineage</h2>

              <dl>
                <div>
                  <dt>Parents</dt>
                  <dd>{person.parents}</dd>
                </div>

                <div>
                  <dt>Spouse</dt>
                  <dd>{person.spouse}</dd>
                </div>

                <div>
                  <dt>Children</dt>
                  <dd>{person.children}</dd>
                </div>

                <div>
                  <dt>Siblings</dt>
                  <dd>{person.siblings}</dd>
                </div>
              </dl>

              <p>{person.bio}</p>
            </article>
          </aside>
        </div>
      </div>
    </main>
  )
}