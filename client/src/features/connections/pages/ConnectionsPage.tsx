import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import './connections.css'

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

const forwardPath = [
  { id: 'aarav', initials: 'AD', name: 'Aarav', relation: 'You', kind: 'self' },
  { id: 'vikram', initials: 'VD', name: 'Vikram', relation: 'Father', kind: 'biological' },
  { id: 'raghavan', initials: 'RD', name: 'Raghavan', relation: 'Grandfather', kind: 'biological' },
  { id: 'vasudha', initials: 'VR', name: 'Vasudha', relation: 'Sister', kind: 'biological' },
  { id: 'anjali', initials: 'AR', name: 'Anjali Rao', relation: 'Cousin', kind: 'extended' },
  { id: 'devika', initials: 'DR', name: 'Devika Rao', relation: 'Cousin’s daughter', kind: 'inferred' },
]

const reverseNames: Record<string, { name: string; relation: string }> = {
  devika: { name: 'Devika Rao', relation: 'Younger relative' },
  anjali: { name: 'Anjali Rao', relation: 'Mother' },
  vasudha: { name: 'Vasudha', relation: 'Aunt' },
  raghavan: { name: 'Raghavan', relation: 'Brother' },
  vikram: { name: 'Vikram', relation: 'Son' },
  aarav: { name: 'Aarav', relation: 'Grandson' },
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

  const analyzeConnection = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const isKnownPair =
      (personA === 'Aarav Deshmukh' && personB === 'Devika Rao') ||
      (personA === 'Devika Rao' && personB === 'Aarav Deshmukh')

    if (isKnownPair) {
      setHasResult(true)
      setNotice('')
      return
    }

    setHasResult(false)
    setNotice(
      'A sourced relationship path for this pair is not available in the current family sample.',
    )
  }

  const isReversed =
    personA === 'Devika Rao' && personB === 'Aarav Deshmukh'

  const path = isReversed ? [...forwardPath].reverse() : forwardPath

  const isPairValid =
    (personA === 'Aarav Deshmukh' && personB === 'Devika Rao') ||
    (personA === 'Devika Rao' && personB === 'Aarav Deshmukh')

  return (
    <main className="connections-page">
      <div className="connections-workspace">
        <section className="connections-intro">
          <span className="eyebrow">Relationship Intelligence Engine</span>
          <h1>Discover How Two People Connect</h1>
          <p>
            Trace known paths across biological, marital and adoptive
            relationships. Shared traits alone do not establish a biological
            connection.
          </p>
        </section>

        <form
          className="connection-selectors plate"
          onSubmit={analyzeConnection}
        >
          <label className="connection-person">
            <span className="eyebrow">Person A</span>
            <input
              list="relationship-person-options"
              value={personA}
              onChange={(event) => {
                setPersonA(event.currentTarget.value)
                clearResult()
              }}
              aria-label="Person A"
            />
            <small>
              {personA === 'Aarav Deshmukh'
                ? 'Self · Generation 4'
                : 'Family member'}
            </small>
          </label>

          <datalist id="relationship-person-options">
            {personOptions.map((person) => (
              <option key={person} value={person} />
            ))}
          </datalist>

          <button
            className="connection-swap"
            type="button"
            aria-label="Swap Person A and Person B"
            onClick={swapPeople}
          >
            ⇄
          </button>

          <label className="connection-person">
            <span className="eyebrow">Person B</span>
            <input
              list="relationship-person-options"
              value={personB}
              onChange={(event) => {
                setPersonB(event.currentTarget.value)
                clearResult()
              }}
              aria-label="Person B"
            />
            <small>
              {personB === 'Devika Rao'
                ? 'Paternal branch · Generation 4'
                : 'Family member'}
            </small>
          </label>

          <button className="btn solid connection-analyze" type="submit">
            Analyze Connection <span aria-hidden="true">→</span>
          </button>
        </form>

        {notice && (
          <p className="connection-notice" role="status">
            {notice}
          </p>
        )}

        {hasResult && isPairValid ? (
          <div className="connection-results">
            <section className="connection-result-main">
              <article className="relationship-path plate">
                <header className="relationship-path__heading">
                  <span className="eyebrow">
                    Shortest Known Path · 5 Hops
                  </span>
                  <span className="connection-confidence">
                    Includes 1 Inferred Edge
                  </span>
                </header>

                <div className="relationship-path__canvas">
                  <svg
                    className="relationship-path__graph"
                    viewBox="0 0 760 170"
                    role="img"
                    aria-label={`Five-hop family relationship path from ${personA} to ${personB}`}
                  >
                    {path.slice(0, -1).map((member, index) => {
                      const next = path[index + 1]
                      const x1 = 65 + index * 127
                      const x2 = 65 + (index + 1) * 127

                      return (
                        <line
                          className={`relationship-path__edge relationship-path__edge--${next.kind}`}
                          key={`${member.id}-${next.id}`}
                          x1={x1}
                          y1="76"
                          x2={x2}
                          y2="76"
                        />
                      )
                    })}

                    {path.map((member, index) => {
                      const x = 65 + index * 127
                      const relation = isReversed
                        ? reverseNames[member.id].relation
                        : member.relation
                      const name = isReversed
                        ? reverseNames[member.id].name
                        : member.name

                      return (
                        <g
                          className={`relationship-path__node relationship-path__node--${member.kind}`}
                          key={member.id}
                        >
                          <circle
                            cx={x}
                            cy="76"
                            r={
                              index === 0 || index === path.length - 1
                                ? 18
                                : 14
                            }
                          />
                          <text
                            className="relationship-path__initials"
                            x={x}
                            y="80"
                          >
                            {member.initials}
                          </text>
                          <text
                            className="relationship-path__name"
                            x={x}
                            y="112"
                          >
                            {name}
                          </text>
                          <text
                            className="relationship-path__relation"
                            x={x}
                            y="127"
                          >
                            {relation}
                          </text>
                        </g>
                      )
                    })}
                  </svg>
                </div>

                <footer className="relationship-path__legend">
                  <span>
                    <i className="relationship-path__legend-biological" />
                    Biological
                  </span>
                  <span>
                    <i className="relationship-path__legend-inferred" />
                    Inferred / uncertain
                  </span>
                  <span>Path confidence: review required</span>
                </footer>
              </article>

              <article className="connection-chain plate">
                <span className="eyebrow">
                  Step-by-Step Lineage Chain
                </span>
                <p>
                  {isReversed
                    ? 'Devika Rao → Mother (Anjali Rao) → Cousin branch (Vasudha Rao) → Raghavan Deshmukh → Vikram Deshmukh → Aarav Deshmukh.'
                    : 'Aarav Deshmukh → Father (Vikram Deshmukh) → Grandfather (Raghavan Deshmukh) → Grandfather’s Sister (Vasudha Rao) → Cousin (Anjali Rao) → Cousin’s Daughter (Devika Rao).'}
                </p>
                <small>
                  One extended-family edge is inferred and awaits source
                  verification.
                </small>
              </article>
            </section>

            <aside className="connection-explanation plate">
              <header className="connection-classification">
                <div>
                  <span className="eyebrow">Classification</span>
                  <h2>First Cousin Once Removed</h2>
                </div>
                <span className="connection-uncertain">Uncertain</span>
              </header>

              <div className="connection-summary-stats">
                <div>
                  <span className="eyebrow">Connections</span>
                  <strong>5 Hops</strong>
                </div>
                <div>
                  <span className="eyebrow">Gen. Distance</span>
                  <strong>+1 Gen</strong>
                </div>
              </div>

              <div className="connection-ancestors">
                <span className="eyebrow">Common Ancestors</span>
                <p>
                  Govind &amp; Tara Deshmukh{' '}
                  <small>(Paternal Great-Grandparents)</small>
                </p>
              </div>

              <div className="connection-evidence">
                <span className="eyebrow">Evidence note</span>
                <p>
                  The connection from Anjali Rao to Devika Rao is inferred
                  from family records. Confirm this link before treating the
                  relationship as established.
                </p>
              </div>

              <Link
                className="btn connection-explorer-link"
                to="/app/explorer"
              >
                Explore this branch in Family Explorer →
              </Link>
            </aside>
          </div>
        ) : (
          !notice && (
            <section className="connection-empty plate" role="status">
              <strong>Choose a pair to analyze</strong>
              <p>
                This sample includes a path between Aarav Deshmukh and Devika
                Rao.
              </p>
            </section>
          )
        )}
      </div>
    </main>
  )
}