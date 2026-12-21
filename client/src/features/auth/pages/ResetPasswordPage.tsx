
import { useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  Verified,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button'

type PassphraseStrength = 'Too short' | 'Good' | 'Strong';

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();

  const email = searchParams.get('email');

  const [newPassphrase, setNewPassphrase] = useState('');
  const [confirmPassphrase, setConfirmPassphrase] = useState('');

  const [showNewPassphrase, setShowNewPassphrase] = useState(false);
  const [showConfirmPassphrase, setShowConfirmPassphrase] =
    useState(false);

  const [submitted, setSubmitted] = useState(false);

  const strength = useMemo<PassphraseStrength>(() => {
    if (newPassphrase.length >= 12) return 'Strong';
    if (newPassphrase.length >= 8) return 'Good';
    return 'Too short';
  }, [newPassphrase]);

  const passwordsMatch =
    newPassphrase.length > 0 &&
    newPassphrase === confirmPassphrase;

  const strengthWidth = {
    'Too short': 'w-1/4',
    Good: 'w-1/2',
    Strong: 'w-4/5',
  }[strength];

  const strengthColor = {
    'Too short': 'bg-[#AD4426]',
    Good: 'bg-[#8E6A24]',
    Strong: 'bg-[#3F6F5C]',
  }[strength];

  const strengthTextColor = {
    'Too short': 'text-[#AD4426]',
    Good: 'text-[#6F5016]',
    Strong: 'text-[#3F6F5C]',
  }[strength];

  const inputClassName =
    'h-auto w-full rounded-sm border border-[#E5DCCB] bg-[#EBE4D6] pl-3.5 pr-11 py-2.5 font-sans text-sm text-[#1C1813] outline-none transition-colors placeholder:text-[#A39883] focus:border-[#8E6A24] focus:ring-0';

  const labelClassName =
    'font-sans text-[10.5px] font-medium uppercase tracking-[2.1px] text-[#463E33]';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      newPassphrase.length < 12 ||
      newPassphrase !== confirmPassphrase
    ) {
      return;
    }

    // TODO: Submit the new passphrase with the reset token
    // to your backend before displaying the success state.
    setSubmitted(true);
  };

  return (
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Editorial section */}
        <section className="flex flex-col gap-6 lg:col-span-6">
          <span className="text-[10.5px] font-medium uppercase tracking-[2.1px] text-[#8E6A24]">
            Passphrase Reset · Verified Archive Owner
          </span>

          <h1 className="m-0 font-medium leading-[1.05] tracking-normal text-[#1C1813] font-['Cormorant_Garamond',serif] text-[30px] sm:text-[36px] lg:text-[44px]">
            Set a New Key.
            <br />
            <em className="font-medium italic text-[#6F5016]">
              Seal Your Archive.
            </em>
          </h1>

          <p className="m-0 max-w-prose text-sm leading-[1.6] text-[#463E33]">
            Choose a memorable passphrase that protects your family's
            lineage, medical history, and private documents.
          </p>

          {/* Passphrase standards */}
          <div className="flex max-w-md flex-col gap-3.5 rounded-sm border border-[#E5DCCB] bg-[#F8F4EC] p-5">
            <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] text-[#463E33]">
              <span className="font-medium text-[#6F5016]">
                PASSPHRASE STANDARDS
              </span>
              <span>End-to-End Protected</span>
            </div>

            <ul className="flex flex-col gap-3 text-sm text-[#463E33]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#3F6F5C]" />
                <span>
                  At least 12 characters (a 3–4 word phrase works best)
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#3F6F5C]" />
                <span>
                  Unique to your Udbhavasutra family archive
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#6F5016]" />
                <span>
                  All other active sessions sign out automatically
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Reset form section */}
        <section className="lg:col-span-6">
          <div className="flex flex-col gap-6 rounded-sm border border-[#E5DCCB] bg-[#F8F4EC] p-6 shadow-[0_12px_40px_rgba(48,37,20,0.07)] sm:p-8">
            {!submitted ? (
              <>
                <div className="flex flex-col gap-1">
                  <h2 className="font-display text-2xl leading-tight text-[#1C1813]">
                    Create New Passphrase
                  </h2>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  {/* New passphrase */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="new-passphrase"
                      className={labelClassName}
                    >
                      New Passphrase
                    </label>

                    <div className="relative flex items-center">
                      <Input
                        id="new-passphrase"
                        name="newPassphrase"
                        type={showNewPassphrase ? 'text' : 'password'}
                        value={newPassphrase}
                        onChange={(event) =>
                          setNewPassphrase(event.target.value)
                        }
                        placeholder="At least 12 characters"
                        autoComplete="new-password"
                        minLength={12}
                        required
                        className={inputClassName}
                      />

                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={
                          showNewPassphrase
                            ? 'Hide new passphrase'
                            : 'Show new passphrase'
                        }
                        aria-pressed={showNewPassphrase}
                        onClick={() =>
                          setShowNewPassphrase((visible) => !visible)
                        }
                        className="absolute right-1 size-9 text-[#716756] hover:bg-transparent hover:text-[#1C1813]"
                      >
                        {showNewPassphrase ? (
                          <EyeOff className="size-4" />
                        ) : (
                          <Eye className="size-4" />
                        )}
                      </Button>
                    </div>

                    {/* Strength indicator */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div
                        className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E5DCCB]"
                        role="progressbar"
                        aria-label="Passphrase strength"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={
                          strength === 'Strong'
                            ? 80
                            : strength === 'Good'
                              ? 50
                              : 25
                        }
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-200 ${strengthWidth} ${strengthColor}`}
                        />
                      </div>

                      <span
                        className={`font-mono text-[10.5px] ${strengthTextColor}`}
                      >
                        {strength} · {newPassphrase.length} chars
                      </span>
                    </div>
                  </div>

                  {/* Confirm passphrase */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="confirm-passphrase"
                      className={labelClassName}
                    >
                      Confirm New Passphrase
                    </label>

                    <div className="relative flex items-center">
                      <Input
                        id="confirm-passphrase"
                        name="confirmPassphrase"
                        type={
                          showConfirmPassphrase ? 'text' : 'password'
                        }
                        value={confirmPassphrase}
                        onChange={(event) =>
                          setConfirmPassphrase(event.target.value)
                        }
                        placeholder="Re-enter your passphrase"
                        autoComplete="new-password"
                        minLength={12}
                        required
                        className={inputClassName}
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={
                          showConfirmPassphrase
                            ? 'Hide confirmation passphrase'
                            : 'Show confirmation passphrase'
                        }
                        aria-pressed={showConfirmPassphrase}
                        onClick={() =>
                          setShowConfirmPassphrase((visible) => !visible)
                        }
                        className="absolute right-1 size-9 text-[#716756] hover:bg-transparent hover:text-[#1C1813]"
                      >
                        {showConfirmPassphrase ? (
                          <EyeOff className="size-4" />
                        ) : (
                          <Eye className="size-4" />
                        )}
                      </Button>
                    </div>

                    {confirmPassphrase.length > 0 && (
                      <span
                        className={`font-mono text-[10.5px] ${
                          passwordsMatch
                            ? 'text-[#3F6F5C]'
                            : 'text-[#AD4426]'
                        }`}
                        aria-live="polite"
                      >
                        {passwordsMatch
                          ? 'Passphrases match'
                          : 'Passphrases do not match'}
                      </span>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={
                      newPassphrase.length < 12 || !passwordsMatch
                    }
                    className="h-auto flex w-full items-center justify-center gap-2 rounded-sm border border-[#8E6A24] bg-[#8E6A24] px-5 py-2.5 font-sans text-xs font-medium text-[#F7F4ED] transition-colors hover:bg-[#6F5016] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span>Update Passphrase</span>
                  </Button>
                </form>
              </>
            ) : (
              /* Success state */
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-3 rounded-sm border border-[#3F6F5C]/40 bg-[#EBE4D6] p-4">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#3F6F5C]" />

                  <div className="flex flex-col gap-1">
                    <span className="font-sans text-xs font-medium text-[#1C1813]">
                      Passphrase updated
                    </span>

                    <p className="font-sans text-sm leading-relaxed text-[#463E33]">
                      Your archive key has been rotated and all previous
                      sessions have been signed out.
                    </p>
                  </div>
                </div>

                <Link
                  to="/overview"
                  className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#8E6A24] bg-[#8E6A24] px-5 py-2.5 font-sans text-xs font-medium text-[#F7F4ED] transition-colors hover:bg-[#6F5016]"
                >
                  <span>Enter Your Archive</span>
                  <ArrowRight className="size-4" />
                </Link>

                <Link
                  to="/login"
                  className="flex w-full items-center justify-center rounded-sm border border-[#E5DCCB] bg-[#EBE4D6] px-5 py-2.5 font-sans text-xs font-medium text-[#1C1813] transition-colors hover:border-[#8E6A24]"
                >
                  Return to Sign In
                </Link>
              </div>
            )}

            {/* Trust footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5DCCB] pt-4 font-mono text-[10.5px] text-[#463E33]">
              <span className="inline-flex items-center gap-1.5">
                <LockKeyhole className="size-3.5 text-[#3F6F5C]" />
                Private by default
              </span>

              <span>Other sessions signed out on reset</span>
            </div>
          </div>
        </section>
      </div>
  );
}
