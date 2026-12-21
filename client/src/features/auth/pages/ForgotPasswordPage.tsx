import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  MailCheck,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  function handleDifferentEmail() {
    setIsSubmitted(false);
  }

  const labelClassName =
    "font-sans text-[10.5px] font-medium uppercase tracking-[2.1px] text-[#463E33]";

  const inputClassName =
    "h-auto w-full rounded-sm border border-[#E5DCCB] bg-[#EBE4D6] px-3.5 py-2.5 font-[var(--f-sans)] text-sm text-[#1C1813] shadow-none outline-none placeholder:text-[#A39883] focus-visible:border-[#8E6A24] focus-visible:ring-0";

  const primaryButtonClassName =
    "h-auto w-full rounded-sm border border-[#8E6A24] bg-[#8E6A24] px-5 py-2.5 font-sans text-xs font-medium text-[#F7F4ED] shadow-none transition-colors hover:border-[#6F5016] hover:bg-[#6F5016] focus-visible:ring-2 focus-visible:ring-[#8E6A24] focus-visible:ring-offset-2";

  const secondaryButtonClassName =
    "h-auto w-full rounded-sm border border-[#E5DCCB] bg-[#EBE4D6] px-5 py-3 font-sans text-xs font-medium text-[#1C1813] shadow-none transition-colors hover:border-[#8E6A24] hover:bg-[#EBE4D6]";

  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
      {/* Editorial introduction */}
      <section className="flex flex-col gap-6 lg:col-span-6">
        <span className="text-[10.5px] font-medium uppercase tracking-[2.1px] text-[#8E6A24]">
          Passphrase Recovery · Zero-Knowledge Verification
        </span>

        <h1 className="m-0 font-medium leading-[1.05] tracking-normal text-[#1C1813] font-['Cormorant_Garamond',serif] text-[30px] sm:text-[36px] lg:text-[44px]">
          Misplaced Your Key?
          <br />
          <em className="font-medium italic text-[#6F5016]">
            Recover Access Safely.
          </em>
        </h1>

        <p className="m-0 max-w-prose text-sm leading-[1.6] text-[#463E33]">
          We will send a time-limited verification link to your archive
          email. Your family records remain sealed until you verify
          ownership and set a new passphrase.
        </p>

        {/* Recovery protocol */}
        <div className="flex max-w-md flex-col gap-3.5 rounded-sm border border-[#E5DCCB] bg-[#F8F4EC] p-5">
          <div className="flex items-center justify-between gap-3 font-mono text-[10.5px] text-[#463E33]">
            <span className="font-medium text-[#6F5016]">
              RECOVERY PROTOCOL
            </span>
            <span>15-Minute Expiry</span>
          </div>

          <div className="flex flex-col gap-3 font-(--f-sans) text-sm leading-relaxed text-[#463E33]">
            <div className="flex items-start gap-2.5">
              <MailCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-[#3F6F5C]"
              />
              <span>
                Single-use link sent only to your verified archive email.
              </span>
            </div>

            <div className="flex items-start gap-2.5">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-[#8E6A24]"
              />
              <span>
                Active sessions across other devices are revoked on reset.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Forgot passphrase card */}
      <section className="lg:col-span-6">
        <div className="flex flex-col gap-6 rounded-sm border border-[#E5DCCB] bg-[#F8F4EC] p-6 shadow-[0_12px_40px_rgba(65,48,25,0.07)] sm:p-8">
          {/* Card heading */}
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-2xl leading-tight text-[#1C1813]">
              {isSubmitted ? "Check Your Inbox" : "Request a Reset Link"}
            </h2>
          </div>

          {/* Request form */}
          {!isSubmitted ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="forgot-email" className={labelClassName}>
                  Archive Email Address
                </label>

                <Input
                  id="forgot-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@family.archive"
                  required
                  className={inputClassName}
                />
              </div>

              <Button
                type="submit"
                className={`${primaryButtonClassName} flex items-center justify-center gap-2`}
              >
                <span>Send Reset Link</span>
              </Button>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Link
                  to="/login"
                  className="font-sans text-xs text-[#6F5016] transition-colors hover:text-[#8E6A24]"
                >
                  Remembered passphrase? Sign In
                </Link>
              </div>
            </form>
          ) : (
            /* Confirmation state */
            <div
              className="flex flex-col gap-5"
              aria-live="polite"
              role="status"
            >
              <div className="flex items-start gap-3 rounded-sm border border-[#3F6F5C]/40 bg-[#EBE4D6] p-4">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-[#3F6F5C]"
                />

                <div className="flex flex-col gap-1">
                  <span className="font-sans text-xs font-semibold text-[#1C1813]">
                    Verification link requested
                  </span>

                  <p className="font-sans text-sm leading-relaxed text-[#463E33]">
                    If an archive exists for this address, a single-use
                    reset link will be sent to{" "}
                    <span className="break-all font-mono text-xs text-[#1C1813]">
                      {email}
                    </span>
                    . It expires in 15 minutes.
                  </p>
                </div>
              </div>

              <Link
                to="/reset-password"
                className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#8E6A24] bg-[#8E6A24] px-5 py-3 font-sans text-xs font-medium text-[#F7F4ED] transition-colors hover:border-[#6F5016] hover:bg-[#6F5016] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E6A24]"
              >
                <span>Open Reset Passphrase</span>
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>

              <Button
                type="button"
                variant="outline"
                onClick={handleDifferentEmail}
                className={`${secondaryButtonClassName} flex items-center justify-center gap-2`}
              >
                <RefreshCw
                  aria-hidden="true"
                  className="size-4 text-[#6F5016]"
                />
                <span>Use a Different Email</span>
              </Button>
            </div>
          )}

          {/* Trust footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5DCCB] pt-4 font-mono text-[10.5px] text-[#716756]">
            <span className="inline-flex items-center gap-1.5">
              <LockKeyhole
                aria-hidden="true"
                className="size-3.5 text-[#3F6F5C]"
              />
              <span>Private by default</span>
            </span>

            <span>Links expire in 15 minutes</span>
          </div>
        </div>
      </section>
    </div>
  );
}