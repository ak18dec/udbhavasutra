import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useTheme } from '../../../app/providers/AppProviders'
import './onboarding.css'

type OnboardingData = {
  name: string
  year: string
  place: string
  father: string
  mother: string
  spouse: string
  archive: string
  regions: string
  custodian: string
}

const initialData: OnboardingData = {
  name: 'Vikram Deshmukh',
  year: '1963',
  place: 'Pune, Maharashtra',
  father: 'Raghavan Deshmukh',
  mother: 'Savitri Deshmukh',
  spouse: 'Meera Deshmukh',
  archive: 'Deshmukh Family Chronicle',
  regions: 'Satara · Pune · Hyderabad',
  custodian: '',
}

const steps = [
  { number: 1, title: 'Roots' },
  { number: 2, title: 'Ties' },
  { number: 3, title: 'Archive' },
]

export function OnboardingPage() {
  const { theme } = useTheme()

  const [step, setStep] = useState(1)
  const [data, setData] = useState<OnboardingData>(initialData)
  const [visibility, setVisibility] = useState('Family Archive')
  const [notice, setNotice] = useState('')

  const updateData = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.currentTarget

    setData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const changeStep = (nextStep: number) => {
    setStep(nextStep)
    setNotice('')
  }

  const finishSetup = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setNotice(
      'Your archive details are ready. Account creation is not connected yet.',
    )
  }

  const displayName = data.name.trim() || 'Your Name'
  const displayYear = data.year.trim() ? ` (${data.year.trim()})` : ''

  return (
    <div className="onboarding-page" data-theme={theme}>
      <header className="onboarding-header">
        <Link className="brand" to="/" aria-label="Udbhavasutra home">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 12V5m0 7 6-4m-6 4-6-4m6 4v7m0-7 6 4m-6-4-6 4" />
              <circle cx="12" cy="4" r="2" />
              <circle cx="5" cy="8" r="2" />
              <circle cx="19" cy="8" r="2" />
              <circle cx="12" cy="20" r="2" />
              <circle cx="5" cy="17" r="2" />
              <circle cx="19" cy="17" r="2" />
              <circle cx="12" cy="12" r="2" />
            </svg>
          </span>
          <span>Udbhavasutra</span>
        </Link>

        <nav className="onboarding-steps" aria-label="Onboarding steps">
          {steps.map((item, index) => (
            <span className="onboarding-steps__item" key={item.number}>
              {index > 0 && (
                <span
                  className="onboarding-steps__arrow"
                  aria-hidden="true"
                >
                  →
                </span>
              )}

              <button
                type="button"
                className={
                  step === item.number
                    ? 'step-pill step-pill--active'
                    : 'step-pill'
                }
                aria-current={step === item.number ? 'step' : undefined}
                onClick={() => {
                  if (item.number <= step) {
                    changeStep(item.number)
                  }
                }}
                disabled={item.number > step}
              >
                {String(item.number).padStart(2, '0')} · {item.title}
              </button>
            </span>
          ))}
        </nav>

        <Link className="skip-link" to="/">
          Skip for now
        </Link>
      </header>

      <main className="onboarding-main">
        <div className="onboarding-grid">
          <section className="onboarding-form-card">
            {step === 1 && (
              <div className="onboarding-step-panel">
                <div className="onboarding-intro">
                  <span className="eyebrow">
                    Step 01 of 03 · Establish Your Roots
                  </span>
                  <h1>
                    Start With Your
                    <br />
                    <em>Own Chapter.</em>
                  </h1>
                  <p>
                    Every family graph begins with a single person at the
                    center. Enter your details and choose who can view your
                    records.
                  </p>
                </div>

                <div className="onboarding-fields onboarding-fields--two">
                  <label className="field onboarding-field--wide">
                    <span>Full Name</span>
                    <input
                      name="name"
                      value={data.name}
                      onChange={updateData}
                      autoComplete="name"
                      required
                    />
                  </label>

                  <label className="field">
                    <span>Birth Year</span>
                    <input
                      name="year"
                      type="text"
                      inputMode="numeric"
                      value={data.year}
                      onChange={updateData}
                    />
                  </label>

                  <label className="field">
                    <span>Birthplace</span>
                    <input
                      name="place"
                      value={data.place}
                      onChange={updateData}
                    />
                  </label>
                </div>

                <fieldset className="visibility-fieldset">
                  <legend>Default Record Visibility</legend>

                  <div className="visibility-options">
                    {[
                      ['Family Archive', 'Invited relatives'],
                      ['Custodians', 'Branch editors'],
                      ['Private', 'Only visible to you'],
                    ].map(([label, description]) => (
                      <label
                        className={
                          visibility === label
                            ? 'visibility-option visibility-option--selected'
                            : 'visibility-option'
                        }
                        key={label}
                      >
                        <span className="visibility-option__title">
                          {label}
                        </span>

                        <input
                          type="radio"
                          name="visibility"
                          value={label}
                          checked={visibility === label}
                          onChange={() => setVisibility(label)}
                        />

                        <span className="visibility-option__description">
                          {description}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="onboarding-actions onboarding-actions--end">
                  <button
                    className="button button--primary"
                    type="button"
                    onClick={() => changeStep(2)}
                    disabled={!data.name.trim()}
                  >
                    Continue to Connections{' '}
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="onboarding-step-panel">
                <div className="onboarding-intro">
                  <span className="eyebrow">
                    Step 02 of 03 · Connect Your Generations
                  </span>
                  <h1>
                    Link the People
                    <br />
                    <em>Closest to You.</em>
                  </h1>
                  <p>
                    Add immediate ties now to anchor your constellation. You
                    can always expand extended branches later.
                  </p>
                </div>

                <div className="relative-fields">
                  {(
                    [
                      ['Father', 'father'],
                      ['Mother', 'mother'],
                      ['Spouse', 'spouse'],
                    ] as const
                  ).map(([relation, name]) => (
                    <div className="relative-row" key={name}>
                      <span
                        className={`relative-row__relation relative-row__relation--${name}`}
                      >
                        {relation}
                      </span>

                      <input
                        aria-label={`${relation} name`}
                        name={name}
                        value={data[name]}
                        onChange={updateData}
                      />
                    </div>
                  ))}
                </div>

                <div className="onboarding-actions">
                  <button
                    className="button button--secondary"
                    type="button"
                    onClick={() => changeStep(1)}
                  >
                    <span aria-hidden="true">←</span> Back
                  </button>

                  <button
                    className="button button--primary"
                    type="button"
                    onClick={() => changeStep(3)}
                  >
                    Continue to Archive{' '}
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form className="onboarding-step-panel" onSubmit={finishSetup}>
                <div className="onboarding-intro">
                  <span className="eyebrow">
                    Step 03 of 03 · Preserve Your Legacy
                  </span>
                  <h1>
                    Give Your Chronicle
                    <br />
                    <em>A Lasting Home.</em>
                  </h1>
                  <p>
                    Name your shared space and optionally invite a trusted
                    relative to help steward stories and records.
                  </p>
                </div>

                <div className="onboarding-fields">
                  <label className="field">
                    <span>Archive Title</span>
                    <input
                      name="archive"
                      value={data.archive}
                      onChange={updateData}
                      required
                    />
                  </label>

                  <label className="field">
                    <span>Ancestral Places</span>
                    <input
                      name="regions"
                      value={data.regions}
                      onChange={updateData}
                    />
                  </label>

                  <label className="field">
                    <span>Invite a Co-Custodian (Optional)</span>
                    <input
                      name="custodian"
                      type="email"
                      placeholder="meera@deshmukh.archive"
                      value={data.custodian}
                      onChange={updateData}
                    />
                  </label>
                </div>

                <div className="onboarding-actions">
                  <button
                    className="button button--secondary"
                    type="button"
                    onClick={() => changeStep(2)}
                  >
                    <span aria-hidden="true">←</span> Back
                  </button>

                  <button className="button button--primary" type="submit">
                    Finish Archive Setup{' '}
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                {notice && (
                  <p className="form-notice" role="status">
                    {notice}
                  </p>
                )}
              </form>
            )}
          </section>

          <aside className="onboarding-preview">
            <div className="onboarding-preview__heading">
              <div>
                <span className="eyebrow">Live Constellation Preview</span>
                <h2>{data.archive.trim() || 'Family Chronicle'}</h2>
              </div>

              <span className="privacy-badge">Private</span>
            </div>

            <div className="onboarding-graph">
              <svg
                viewBox="0 0 360 220"
                role="img"
                aria-label={`Family constellation centered on ${displayName}`}
              >
                <circle
                  cx="180"
                  cy="110"
                  r="68"
                  className="onboarding-orbit"
                />

                <line
                  x1="180"
                  y1="110"
                  x2="110"
                  y2="48"
                  className="onboarding-line onboarding-line--family"
                />
                <line
                  x1="180"
                  y1="110"
                  x2="250"
                  y2="48"
                  className="onboarding-line onboarding-line--family"
                />
                <line
                  x1="180"
                  y1="110"
                  x2="278"
                  y2="110"
                  className="onboarding-line onboarding-line--spouse"
                />

                <g className="onboarding-node onboarding-node--family">
                  <rect x="60" y="28" width="100" height="34" rx="2" />
                  <text
                    x="110"
                    y="42"
                    className="onboarding-node__role"
                  >
                    FATHER
                  </text>
                  <text
                    x="110"
                    y="55"
                    className="onboarding-node__name"
                  >
                    {data.father.trim().split(' ')[0] || 'Father'} D.
                  </text>
                </g>

                <g className="onboarding-node onboarding-node--family">
                  <rect x="200" y="28" width="100" height="34" rx="2" />
                  <text
                    x="250"
                    y="42"
                    className="onboarding-node__role"
                  >
                    MOTHER
                  </text>
                  <text
                    x="250"
                    y="55"
                    className="onboarding-node__name"
                  >
                    {data.mother.trim().split(' ')[0] || 'Mother'} D.
                  </text>
                </g>

                <g className="onboarding-node onboarding-node--spouse">
                  <rect x="232" y="152" width="104" height="34" rx="2" />
                  <text
                    x="284"
                    y="166"
                    className="onboarding-node__role"
                  >
                    SPOUSE
                  </text>
                  <text
                    x="284"
                    y="179"
                    className="onboarding-node__name"
                  >
                    {data.spouse.trim().split(' ')[0] || 'Spouse'}
                  </text>
                </g>

                <g className="onboarding-node onboarding-node--focus">
                  <rect
                    x="112"
                    y="90"
                    width="136"
                    height="40"
                    rx="2"
                  />
                  <text
                    x="180"
                    y="106"
                    className="onboarding-node__role"
                  >
                    FOCUS · CENTER
                  </text>
                  <text
                    x="180"
                    y="121"
                    className="onboarding-node__name"
                  >
                    {displayName}
                  </text>
                </g>
              </svg>
            </div>

            <div className="onboarding-preview__details">
              <div>
                <span>Root Custodian</span>
                <strong>
                  {displayName}
                  {displayYear}
                </strong>
              </div>

              <div>
                <span>Origin</span>
                <strong>
                  {data.place.trim() || 'Ancestral Origin'}
                </strong>
              </div>

              <div>
                <span>Direct Ties Queued</span>
                <strong>3 immediate members</strong>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}