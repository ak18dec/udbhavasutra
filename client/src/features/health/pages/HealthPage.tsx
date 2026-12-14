import './health.css'

export function HealthPage() {
  return (
    <main className="health-page">
      <header className="page-heading">
        <div>
          <span className="eyebrow">Family Health Intelligence</span>
          <h1>Health across generations</h1>
        </div>
        <button className="btn" type="button">
          Manage records
        </button>
      </header>

      <section className="health-metrics">
        <article>
          <span>Documented conditions</span>
          <strong>5</strong>
          <small>Across 18 members</small>
        </article>

        <article>
          <span>Clinical records</span>
          <strong>24</strong>
          <small>8 awaiting review</small>
        </article>

        <article>
          <span>Hereditary findings</span>
          <strong>3</strong>
          <small>Not diagnostic</small>
        </article>

        <article>
          <span>Blood group coverage</span>
          <strong>71%</strong>
          <small>91 of 128 members</small>
        </article>
      </section>

      <div className="health-layout">
        <section className="generational-health plate">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">Generational view</span>
              <h2>Condition history</h2>
            </div>

            <select aria-label="Filter condition" defaultValue="all">
              <option value="all">All conditions</option>
            </select>
          </div>

          <div className="generation-chart">
            {[
              ['Gen 2', '1936–1961', 42, ['Hypertension', 'Cardiac']],
              ['Gen 3', '1962–1991', 68, ['Hypertension', 'Thyroid']],
              ['Gen 4', '1992–2012', 54, ['Asthma', 'Visual']],
              ['Gen 5', '2013–present', 24, ['Allergy']],
            ].map(([gen, dates, percentage, conditions]) => (
              <div className="generation-row" key={String(gen)}>
                <span>
                  {gen}
                  <small>{dates}</small>
                </span>

                <div className="generation-bar">
                  <i style={{ width: `${percentage}%` }} />
                </div>

                <div className="condition-tags">
                  {(conditions as string[]).map((condition) => (
                    <em key={condition}>{condition}</em>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="blood-group plate">
          <span className="eyebrow">Blood groups</span>
          <h2>91 records</h2>

          <div className="blood-bars">
            {[
              ['O+', 36],
              ['A+', 28],
              ['B+', 18],
              ['AB+', 10],
              ['Other', 8],
            ].map(([name, value]) => (
              <div key={String(name)}>
                <span>{name}</span>
                <i>
                  <b style={{ width: `${value}%` }} />
                </i>
                <strong>{value}%</strong>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <section className="health-disclaimer plate">
        <span>i</span>
        <p>
          <strong>Important</strong> Family patterns are observations, not
          medical diagnoses or predictions. Confirm findings with a qualified
          healthcare professional.
        </p>
      </section>
    </main>
  )
}