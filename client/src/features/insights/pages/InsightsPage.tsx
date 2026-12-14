import { Link } from 'react-router'
import './insights.css'

const insights = [
  [
    '01',
    'Observed pattern',
    'Hypertension appears across three generations',
    'Raghavan, Vikram and Aarav have documented instances. Medical records support this observation; it is not a diagnosis or prediction.',
    '3 people · 18 records',
  ],
  [
    '02',
    'Shared ancestor',
    'The Pune and Hyderabad branches converge',
    'Four records indicate both branches descend from Govind and Tara Deshmukh, but one marriage link remains unverified.',
    '4 people · 6 sources',
  ],
  [
    '03',
    'Potential discovery',
    'Two physical traits recur in the Rao branch',
    'Reported eye color and height patterns appear in three generations. No genetic conclusion can be made from this observation.',
    '5 people · Hypothesis',
  ],
]

export function InsightsPage() {
  return (
    <main className="insights-page">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Family Intelligence</span>
          <h1>Discoveries in your archive</h1>
        </div>

        <button className="btn" type="button">
          Recalculate insights
        </button>
      </header>

      <section className="insight-filter" aria-label="Filter discoveries">
        <button className="active" type="button" aria-pressed="true">
          All discoveries <b>12</b>
        </button>
        <button type="button" aria-pressed="false">
          Verified <b>4</b>
        </button>
        <button type="button" aria-pressed="false">
          Observations <b>5</b>
        </button>
        <button type="button" aria-pressed="false">
          Hypotheses <b>3</b>
        </button>
      </section>

      <div className="insights-grid">
        {insights.map(([num, type, title, body, meta]) => (
          <article className="insight-card plate" key={title}>
            <div className="insight-card__top">
              <span>{num}</span>
              <em>{type}</em>
            </div>

            <h2>{title}</h2>
            <p>{body}</p>

            <div className="insight-card__foot">
              <span>{meta}</span>
              <Link to="/app/explorer">
                Explore <b>→</b>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}