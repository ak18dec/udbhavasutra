import { Link } from 'react-router'
import './settings.css'

const accessPolicies = [
  {
    title: 'Private-by-Default New Records',
    description:
      'Adding a relative never automatically grants them access to your personal or medical archive.',
    status: 'Enabled',
    tone: 'enabled',
  },
  {
    title: "Explicit Consent for Shared Relatives' Edits",
    description:
      "Require your review before another family member's attribute update appears on your timeline.",
    status: 'Enabled',
    tone: 'enabled',
  },
  {
    title: 'Separate Medical & Genetic Permissions',
    description:
      'Only immediate bloodline members with explicit Medical Vault approval can view hereditary notes.',
    status: 'Restricted',
    tone: 'restricted',
  },
  {
    title: 'Hide Sensitive Attributes on Graph Nodes',
    description:
      'Graph nodes show only name/initials and lifespan; medical and document data stay inside the inspector.',
    status: 'Locked On',
    tone: 'enabled',
  },
]

export function SettingsPage() {
  return (
    <main className="settings-page">
      <div className="settings-privacy">
        <section
          className="settings-identity plate"
          aria-labelledby="settings-identity-title"
        >
          <div className="settings-identity__person">
            <span className="settings-identity__avatar" aria-hidden="true">
              AD
            </span>

            <div className="settings-identity__details">
              <div className="settings-identity__meta">
                <span className="eyebrow">Vault Steward</span>
                <code>US-1994-AD</code>
              </div>

              <h1 id="settings-identity-title">Aarav Deshmukh</h1>
            </div>
          </div>

          <span className="settings-identity__badge">
            Private by Default
          </span>
        </section>

        <section
          className="settings-access plate"
          aria-labelledby="settings-access-title"
        >
          <header className="settings-section-heading">
            <span className="eyebrow">Consent &amp; Access Governance</span>
            <h2 id="settings-access-title">
              Field-Level &amp; Graph Visibility
            </h2>
          </header>

          <div className="settings-access__list">
            {accessPolicies.map(({ title, description, status, tone }) => (
              <article className="settings-access__row" key={title}>
                <div className="settings-access__copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>

                <span
                  className={`settings-access__status settings-access__status--${tone}`}
                >
                  {status}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section
          className="settings-action plate"
          aria-labelledby="settings-export-title"
        >
          <div>
            <h2 id="settings-export-title">
              Export Personal &amp; Lineage Archive
            </h2>
            <p>
              Download your complete knowledge graph, provenance logs, and
              uploaded documents as JSON or GEDCOM.
            </p>
          </div>

          <button type="button" className="settings-action__button">
            Export Archive Bundle
          </button>
        </section>

        <section
          className="settings-action settings-action--destructive plate"
          aria-labelledby="settings-delete-title"
        >
          <div>
            <span className="eyebrow">Irreversible Vault Action</span>
            <h2 id="settings-delete-title">Delete Personal Records</h2>
            <p>
              Permanently erase your personal attributes, medical vault, and
              uploaded documents while anonymizing structural lineage links.
            </p>
          </div>

          <button type="button" className="settings-action__button">
            Delete My Records
          </button>
        </section>
      </div>

      <footer className="settings-footer">
        <p>
          Udbhavasutra · Private-by-default Family Knowledge Graph · All
          attributes carry source &amp; verification provenance.
        </p>

        <nav aria-label="Settings resources">
          <Link to="/app/settings">Privacy &amp; Export</Link>
          <Link to="/app/explorer">Family Explorer</Link>
        </nav>
      </footer>
    </main>
  )
}