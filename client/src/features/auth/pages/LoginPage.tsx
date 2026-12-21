import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type AuthMode = 'signin' | 'create'

const fieldClassName =
  'h-auto w-full rounded-xs border-[#D6CCBA] bg-[#EBE4D6] px-3.5 py-2.5 text-sm text-[#1C1813] shadow-none placeholder:text-[#A39883]'

const labelClassName =
  'text-[10.5px] font-medium uppercase tracking-[2px] text-[#463E33]'

export function LoginPage() {
  const navigate = useNavigate()

  const [mode, setMode] = useState<AuthMode>('signin')
  const [showPassphrase, setShowPassphrase] = useState(false)
  const [notice, setNotice] = useState('')

  const handleModeChange = (nextMode: AuthMode) => {
    setMode(nextMode)
    setNotice('')
    setShowPassphrase(false)
  }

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
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-12 max-lg:gap-8">

        {/* Left: Editorial content and family constellation */}
        <section className="flex flex-col gap-6 lg:col-span-6">
          <span className="text-[10.5px] font-medium uppercase tracking-[2.1px] text-[#8E6A24]">
            Private Family Archive · Encrypted by Default
          </span>

          <h1 className="m-0 font-medium leading-[1.05] tracking-normal text-[#1C1813] font-['Cormorant_Garamond',serif] text-[30px] sm:text-[36px] lg:text-[44px]">
            Every Origin Has a Story.
            <br />
            <em className="font-medium italic text-[#6F5016]">
              Welcome Back to Yours.
            </em>
          </h1>

          <p className="m-0 max-w-prose text-sm leading-[1.6] text-[#463E33]">
            Enter your family's private archive to trace generational ties,
            preserve oral histories, and keep shared records organized across
            branches.
          </p>

          {/* Archival constellation */}
          <div className="flex w-full max-w-md flex-col gap-4 rounded-xs border border-[#E5DCCB] bg-[#F8F4EC] p-5">
            <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] leading-none tracking-[0.1px] text-[#716756]">
              <span className="text-[#6F5016]">
                DESHMUKH CHRONICLE
              </span>
              <span className="whitespace-nowrap">
                4 Generations · 38 Records
              </span>
            </div>

            <svg
              viewBox="0 0 360 96"
              role="img"
              aria-label="Miniature orbital lineage diagram"
              className="block h-auto w-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Central orbit */}
              <circle
                cx="180"
                cy="48"
                r="38"
                fill="none"
                stroke="#E5DCCB"
                strokeWidth="1"
                strokeDasharray="3 5"
              />

              {/* Relationship connectors */}
              <line
                x1="180"
                y1="48"
                x2="72"
                y2="24"
                stroke="#8E6A24"
                strokeWidth="1.25"
                strokeOpacity="0.85"
              />

              <line
                x1="180"
                y1="48"
                x2="288"
                y2="24"
                stroke="#3F6F5C"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />

              <line
                x1="180"
                y1="48"
                x2="288"
                y2="74"
                stroke="#AD4426"
                strokeWidth="1.25"
                strokeOpacity="0.85"
              />

              {/* Raghavan */}
              <rect
                x="20"
                y="12"
                width="84"
                height="24"
                rx="2"
                fill="#EFE8DB"
                stroke="#D6CCBA"
              />
              <text
                x="62"
                y="27"
                textAnchor="middle"
                fill="#463E33"
                fontFamily="Inter, sans-serif"
                fontSize="9"
              >
                Raghavan D.
              </text>

              {/* Meera */}
              <rect
                x="256"
                y="12"
                width="84"
                height="24"
                rx="2"
                fill="#EFE8DB"
                stroke="#D6CCBA"
              />
              <text
                x="298"
                y="27"
                textAnchor="middle"
                fill="#463E33"
                fontFamily="Inter, sans-serif"
                fontSize="9"
              >
                Meera D.
              </text>

              {/* Aarav */}
              <rect
                x="256"
                y="62"
                width="84"
                height="24"
                rx="2"
                fill="#EFE8DB"
                stroke="#D6CCBA"
              />
              <text
                x="298"
                y="77"
                textAnchor="middle"
                fill="#463E33"
                fontFamily="Inter, sans-serif"
                fontSize="9"
              >
                Aarav D.
              </text>

              {/* Primary individual */}
              <rect
                x="128"
                y="34"
                width="104"
                height="28"
                rx="2"
                fill="#F1EBDF"
                stroke="#8E6A24"
              />
              <text
                x="180"
                y="51"
                textAnchor="middle"
                fill="#1C1813"
                fontFamily="Inter, sans-serif"
                fontSize="10"
                fontWeight="500"
              >
                Vikram Deshmukh
              </text>
            </svg>
          </div>
        </section>

        {/* Right: Authentication card */}
        <section className="lg:col-span-6" aria-label="Account access">
          <div className="flex flex-col gap-6 rounded-xs border border-[#E5DCCB] bg-[#F8F4EC] p-8 shadow-[0_8px_30px_rgba(67,52,29,0.06)] max-sm:p-5">

            {/* Authentication tabs */}
            <div
              className="grid grid-cols-2 gap-1 rounded-xs border border-[#E5DCCB] bg-[#EBE4D6] p-1"
              role="tablist"
              aria-label="Authentication mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signin'}
                onClick={() => handleModeChange('signin')}
                className={`rounded-xs border px-3 py-2 text-center text-xs font-medium transition-colors ${
                  mode === 'signin'
                    ? 'border-[#8E6A24]/40 bg-[#F8F4EC] text-[#1C1813] shadow-sm'
                    : 'border-transparent text-[#716756] hover:text-[#1C1813]'
                }`}
              >
                Sign In
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mode === 'create'}
                onClick={() => handleModeChange('create')}
                className={`rounded-xs border px-3 py-2 text-center text-xs font-medium transition-colors ${
                  mode === 'create'
                    ? 'border-[#8E6A24]/40 bg-[#F8F4EC] text-[#1C1813] shadow-sm'
                    : 'border-transparent text-[#716756] hover:text-[#1C1813]'
                }`}
              >
                Create Archive
              </button>
            </div>

            <form
              className="flex flex-col gap-5"
              onSubmit={handleSubmit}
            >
              {/* Full name — create mode */}
              {mode === 'create' && (
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="full-name" className={labelClassName}>
                    Your Full Name
                  </label>

                  <Input
                    id="full-name"
                    name="name"
                    type="text"
                    placeholder="e.g. Vikram Deshmukh"
                    autoComplete="name"
                    required
                    className={fieldClassName}
                  />
                </div>
              )}

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className={labelClassName}>
                  Email Address
                </label>

                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder={
                    mode === 'signin'
                      ? 'you@example.com'
                      : 'you@family.archive'
                  }
                  autoComplete="email"
                  required
                  className={fieldClassName}
                />
              </div>

              {/* Passphrase */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="passphrase"
                    className={labelClassName}
                  >
                    {mode === 'signin'
                      ? 'Passphrase'
                      : 'Choose a Passphrase'}
                  </label>

                  {mode === 'signin' && (
                    <Link
                      to="/forgot-password"
                      className="text-xs text-[#8E6A24] transition-colors hover:text-[#6F5016]"
                    >
                      Forgot passphrase?
                    </Link>
                  )}
                </div>

                <div className="relative flex items-center">
                  <Input
                    id="passphrase"
                    name="password"
                    type={showPassphrase ? 'text' : 'password'}
                    placeholder={
                      mode === 'signin'
                        ? 'Enter your passphrase'
                        : 'At least 12 characters'
                    }
                    autoComplete={
                      mode === 'signin'
                        ? 'current-password'
                        : 'new-password'
                    }
                    minLength={mode === 'create' ? 12 : undefined}
                    required
                    className={`${fieldClassName} pr-12`}
                  />

                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={
                      showPassphrase
                        ? 'Hide passphrase'
                        : 'Show passphrase'
                    }
                    aria-pressed={showPassphrase}
                    onClick={() =>
                      setShowPassphrase((visible) => !visible)
                    }
                    className="absolute right-1 size-9 text-[#716756] hover:bg-transparent hover:text-[#1C1813]"
                  >
                    {showPassphrase ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Primary action */}
              <Button
                type="submit"
                className="h-auto w-full gap-2 rounded-xs border border-[#8E6A24] bg-[#8E6A24] px-5 py-2.5 text-xs font-medium text-[#F7F4ED] shadow-none hover:bg-[#6F5016] hover:text-[#F7F4ED]"
              >
                {mode === 'signin'
                  ? 'Enter Your Archive'
                  : 'Begin Your Family Archive'}
              </Button>

              {/* Alternative sign-in */}
              {mode === 'signin' && (
                <>
                  <div className="flex items-center gap-3">
                    <span className="h-px flex-1 bg-[#E5DCCB]" />
                    <span className="font-mono text-[10.5px] uppercase text-[#716756]">
                      or
                    </span>
                    <span className="h-px flex-1 bg-[#E5DCCB]" />
                  </div>

                  <Button
                    variant="outline"
                    onClick={() =>
                      setNotice(
                        'One-time sign-in links are not available yet.',
                      )
                    }
                    className="h-auto min-h-11 w-full gap-2 rounded-xs border-[#D6CCBA] bg-[#EBE4D6] px-5 py-2.5 text-xs font-normal text-[#1C1813] shadow-none hover:border-[#8E6A24] hover:bg-[#EBE4D6] hover:text-[#1C1813]"
                  >
                    <KeyRound className="size-4 text-[#8E6A24]" />
                    Send a One-Time Sign-In Link
                  </Button>
                </>
              )}

              {notice && (
                <p
                  className="m-0 rounded-xs border border-[#8E6A24]/30 bg-[#8E6A24]/5 px-3 py-3 text-xs leading-relaxed text-[#1C1813]"
                  role="status"
                  aria-live="polite"
                >
                  {notice}
                </p>
              )}
            </form>

            {/* Trust footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5DCCB] pt-4 font-mono text-[10.5px] text-[#716756]">
              <span className="inline-flex items-center gap-1.5">
                <LockKeyhole className="size-3.5 text-[#3F6F5C]" />
                Private by default
              </span>

              <span>Export your archive anytime</span>
            </div>
          </div>
        </section>
      </div>
  )
}