import './profile.css'

const profileSections = [
  ['sec-identity', 'Identity & Aliases'],
  ['sec-family', 'Family Background'],
  ['sec-health', 'Health & Medical History'],
  ['sec-genetics', 'Genetic Information'],
  ['sec-physical', 'Physical Characteristics'],
  ['sec-life', 'Life History & Career'],
  ['sec-lifestyle', 'Lifestyle & Traditions'],
  ['sec-docs', 'Documents & Memories'],
]

const familyMembers = [
  ['Vikram Deshmukh', 'Father · Biological'],
  ['Meera Kulkarni Deshmukh', 'Mother · Biological'],
  ['Kavya Nair', 'Spouse · Marital (2023)'],
  ['Ananya Deshmukh', 'Sister · Biological'],
]

export function ProfilePage() {
  return (
    <main className="personal-profile">
      <section className="personal-profile__header plate">
        <div className="personal-profile__identity">
          <span className="personal-profile__avatar">AD</span>
          <div>
            <div className="personal-profile__meta">
              <span className="eyebrow">Personal Archive · Self</span>
              <code>ID: US-1994-AD</code>
              <span className="personal-profile__complete">82% Complete</span>
            </div>
            <h1>Aarav Deshmukh</h1>
            <p>
              Born 14 Aug 1994 · Pune, Maharashtra → Living in Bengaluru ·
              Blood Group O+
            </p>
          </div>
        </div>

        <div className="personal-profile__actions">
          <button type="button" className="btn personal-profile__custom">
            ＋ Add Custom Attribute
          </button>
          <button type="button" className="btn">
            Edit Identity
          </button>
        </div>
      </section>

      <div className="personal-profile__layout">
        <aside className="profile-rail plate">
          <span className="eyebrow">Archive Sections</span>
          <nav aria-label="Profile sections">
            {profileSections.map(([id, label], index) => (
              <a
                className={
                  index === 0
                    ? 'profile-rail__link profile-rail__link--active'
                    : 'profile-rail__link'
                }
                href={`#${id}`}
                key={id}
              >
                {label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="profile-records">
          <article id="sec-identity" className="profile-record plate">
            <header className="profile-record__header">
              <h2>Identity</h2>
              <span>Source: Birth Certificate · Verified</span>
            </header>

            <dl className="profile-field-grid">
              <div>
                <dt>Full legal name</dt>
                <dd>Aarav Vikram Deshmukh</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>Marathi, Hindi, English, Sanskrit</dd>
              </div>
              <div>
                <dt>Blood group</dt>
                <dd className="profile-field__verified">O+ · Confirmed</dd>
              </div>
              <div>
                <dt>Also known as</dt>
                <dd>Aaru · Family name</dd>
              </div>
              <div>
                <dt>Nationality</dt>
                <dd>Indian</dd>
              </div>
              <div>
                <dt>Place of birth</dt>
                <dd>Pune, Maharashtra</dd>
              </div>
            </dl>
          </article>

          <article id="sec-family" className="profile-record plate">
            <header className="profile-record__header">
              <h2>Family Background</h2>
              <span>5 immediate links</span>
            </header>

            <div className="profile-family-grid">
              {familyMembers.map(([name, relation]) => (
                <div className="profile-family-member" key={name}>
                  <span>
                    <strong>{name}</strong>
                    <small>{relation}</small>
                  </span>
                  <em>Verified</em>
                </div>
              ))}
            </div>
          </article>

          <article id="sec-health" className="profile-record plate">
            <header className="profile-record__header profile-record__header--wrap">
              <div>
                <h2>Health &amp; Medical History</h2>
                <span className="profile-private">Private only</span>
              </div>
              <span>Separate medical permissions</span>
            </header>

            <div className="profile-field-grid profile-field-grid--three">
              <div>
                <dt>Allergies</dt>
                <dd>Mild seasonal pollen</dd>
                <small>Self-reported · 2021</small>
              </div>
              <div>
                <dt>Family pattern note</dt>
                <dd>Type 2 diabetes · Paternal</dd>
                <small>Clinically confirmed</small>
              </div>
              <div>
                <dt>Medications &amp; surgeries</dt>
                <dd className="profile-field__muted">No records added</dd>
                <small>Visible only to you</small>
              </div>
            </div>
          </article>

          <article id="sec-genetics" className="profile-record plate">
            <header className="profile-record__header">
              <h2>Genetic Information</h2>
              <span>Private · Permission required</span>
            </header>

            <div className="profile-empty">
              <span>◇</span>
              <div>
                <strong>No DNA records added</strong>
                <p>
                  Genetic traits and ancestry estimates are only shown when
                  you add a source.
                </p>
              </div>
              <button type="button">+ Add DNA record</button>
            </div>
          </article>

          <article id="sec-physical" className="profile-record plate">
            <header className="profile-record__header">
              <h2>Physical Characteristics</h2>
              <span>Self-reported</span>
            </header>

            <dl className="profile-field-grid profile-field-grid--three">
              <div>
                <dt>Height</dt>
                <dd>178 cm</dd>
              </div>
              <div>
                <dt>Eye color</dt>
                <dd>Brown</dd>
              </div>
              <div>
                <dt>Hair color</dt>
                <dd>Black</dd>
              </div>
            </dl>
          </article>

          <article id="sec-life" className="profile-record plate">
            <header className="profile-record__header">
              <h2>Life History &amp; Career</h2>
              <button type="button">+ Add milestone</button>
            </header>

            <div className="profile-timeline">
              <div>
                <time>2012–2016</time>
                <span>
                  <strong>Bachelor of Engineering</strong>
                  <small>College of Engineering, Pune</small>
                </span>
              </div>
              <div>
                <time>2017–present</time>
                <span>
                  <strong>Product designer</strong>
                  <small>Bengaluru, Karnataka</small>
                </span>
              </div>
            </div>
          </article>

          <article id="sec-lifestyle" className="profile-record plate">
            <header className="profile-record__header">
              <h2>Lifestyle &amp; Traditions</h2>
              <button type="button">+ Add detail</button>
            </header>

            <dl className="profile-field-grid profile-field-grid--three">
              <div>
                <dt>Interests</dt>
                <dd>Classical music, trekking</dd>
              </div>
              <div>
                <dt>Dietary preference</dt>
                <dd>Vegetarian</dd>
              </div>
              <div>
                <dt>Family tradition</dt>
                <dd>Gudi Padwa gathering</dd>
              </div>
            </dl>
          </article>

          <article id="sec-docs" className="profile-record plate">
            <header className="profile-record__header">
              <h2>Documents, Traditions &amp; Memories</h2>
              <button type="button">+ Upload document</button>
            </header>

            <div className="profile-doc-grid">
              <div>
                <code>DOC · 1994</code>
                <strong>Pune Municipal Birth Record</strong>
                <span>Visibility: Family Elders &amp; Self</span>
              </div>
              <div>
                <code>TRADITION · ANNUAL</code>
                <strong>Gudi Padwa Family Oral Chronicle</strong>
                <span>Recorded with Grandfather Raghavan (2016)</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  )
}