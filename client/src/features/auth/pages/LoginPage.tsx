import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import './login.css'

type AuthMode = 'signin' | 'create'

export function LoginPage() {
  const navigate = useNavigate()

  const [mode, setMode] = useState<AuthMode>('signin')
  const [showPassphrase, setShowPassphrase] = useState(false)
  const [notice, setNotice] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (mode === 'create') {
      navigate('/onboarding')
      return
    }

    setNotice(
      'Sign-in is not connected yet. Your account details have not been submitted.',
    )
  }

  return (
    <main className="auth-main">
      <div className="auth-grid login-grid">
        <section className="auth-editorial">
          <span className="eyebrow">
            Private Family Archive · Encrypted by Default
          </span>

          <h1>
            Every Origin Has a Story.
            <br />
            <em>Welcome Back to Yours.</em>
          </h1>

          <p>
            Enter your family&apos;s private archive to trace generational ties,
            preserve oral histories, and keep shared records organized across
            branches.
          </p>

          <div className="login-constellation">
            <div className="login-constellation__caption">
              <span>Deshmukh Chronicle</span>
              <span>4 Generations · 38 Records</span>
            </div>

            <svg
              viewBox="0 0 360 96"
              role="img"
              aria-label="Miniature lineage diagram"
            >
              <circle cx="180" cy="48" r="38" className="login-orbit" />
              <line
                x1="180"
                y1="48"
                x2="72"
                y2="24"
                className="login-line login-line--family"
              />
              <line
                x1="180"
                y1="48"
                x2="288"
                y2="24"
                className="login-line login-line--spouse"
              />
              <line
                x1="180"
                y1="48"
                x2="288"
                y2="74"
                className="login-line login-line--child"
              />

              <rect x="20" y="12" width="84" height="24" rx="2" />
              <text x="62" y="27" textAnchor="middle">
                Raghavan D.
              </text>

              <rect x="256" y="12" width="84" height="24" rx="2" />
              <text x="298" y="27" textAnchor="middle">
                Meera D.
              </text>

              <rect x="256" y="62" width="84" height="24" rx="2" />
              <text x="298" y="77" textAnchor="middle">
                Aarav D.
              </text>

              <rect
                x="128"
                y="34"
                width="104"
                height="28"
                className="login-focus"
              />
              <text
                x="180"
                y="51"
                textAnchor="middle"
                className="login-focus__text"
              >
                Vikram Deshmukh
              </text>
            </svg>
          </div>
        </section>

        <section className="auth-card" aria-label="Account access">
          <div
            className="auth-tabs"
            role="tablist"
            aria-label="Authentication mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              className={
                mode === 'signin' ? 'auth-tab auth-tab--active' : 'auth-tab'
              }
              onClick={() => {
                setMode('signin')
                setNotice('')
              }}
            >
              Sign In
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'create'}
              className={
                mode === 'create' ? 'auth-tab auth-tab--active' : 'auth-tab'
              }
              onClick={() => {
                setMode('create')
                setNotice('')
              }}
            >
              Create Archive
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === 'create' && (
              <label className="field">
                <span>Your Full Name</span>
                <input
                  name="name"
                  type="text"
                  placeholder="e.g. Vikram Deshmukh"
                  autoComplete="name"
                  required
                />
              </label>
            )}

            <label className="field">
              <span>Email Address</span>
              <input
                name="email"
                type="email"
                placeholder={
                  mode === 'signin' ? 'you@example.com' : 'you@family.archive'
                }
                autoComplete="email"
                required
              />
            </label>

            <label className="field">
              <span className="field__label-row">
                <span>
                  {mode === 'signin' ? 'Passphrase' : 'Choose a Passphrase'}
                </span>

                {mode === 'signin' && (
                  <a href="#recover">Forgot passphrase?</a>
                )}
              </span>

              <span className="password-field">
                <input
                  name="password"
                  type={showPassphrase ? 'text' : 'password'}
                  placeholder={
                    mode === 'signin'
                      ? 'Enter your passphrase'
                      : 'At least 12 characters'
                  }
                  autoComplete={
                    mode === 'signin' ? 'current-password' : 'new-password'
                  }
                  minLength={mode === 'create' ? 12 : undefined}
                  required
                />

                <button
                  className="password-toggle"
                  type="button"
                  aria-label={
                    showPassphrase ? 'Hide passphrase' : 'Show passphrase'
                  }
                  onClick={() =>
                    setShowPassphrase((visible) => !visible)
                  }
                >
                  {showPassphrase ? 'Hide' : 'Show'}
                </button>
              </span>
            </label>

            <button
              className="button button--primary auth-submit"
              type="submit"
            >
              {mode === 'signin'
                ? 'Enter Your Archive'
                : 'Begin Your Family Archive'}
              <span aria-hidden="true">→</span>
            </button>

            {mode === 'signin' && (
              <>
                <div className="auth-divider">
                  <span>or</span>
                </div>

                <button
                  className="button auth-secondary"
                  type="button"
                  onClick={() =>
                    setNotice(
                      'One-time sign-in links are not available yet.',
                    )
                  }
                >
                  <span className="auth-secondary__key" aria-hidden="true">
                    ⌘
                  </span>
                  Send a One-Time Sign-In Link
                </button>
              </>
            )}

            {notice && (
              <p className="form-notice" role="status">
                {notice}
              </p>
            )}
          </form>

          <div className="auth-trust">
            <span>
              <span className="trust-lock" aria-hidden="true">
                ◆
              </span>
              Private by default
            </span>
            <span>Export your archive anytime</span>
          </div>
        </section>
      </div>
    </main>
  )
}