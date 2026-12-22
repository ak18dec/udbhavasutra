
import { Link } from "react-router";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

import { OnboardingLayout } from "@/layouts/OnboardingLayout";
import { OnboardingStepContainer } from "@/features/onboarding/components/OnboardingStepContainer";

const familyMembers = [
  {
    name: "Vikram Deshmukh",
    relation: "Father",
    initials: "VD",
  },
  {
    name: "Meera Deshmukh",
    relation: "Mother",
    initials: "MD",
  },
  {
    name: "Aarav Deshmukh",
    relation: "You",
    initials: "AD",
  },
  {
    name: "Ananya Deshmukh",
    relation: "Sibling",
    initials: "AN",
  },
];

export function CompletionPage() {
  return (
    <>
      <OnboardingStepContainer step={8}>
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
          {/* Success indicator */}
          <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <div className="flex size-11 items-center justify-center rounded-full bg-primary">
              <Check className="size-6 text-white" strokeWidth={2.5} />
            </div>
          </div>

          {/* <p className="mb-3 font-mono text-xs tracking-[0.2em] text-primary uppercase">
            Archive successfully created
          </p> */}

          <h1 className="max-w-2xl font-display text-4xl leading-tight text-foreground sm:text-5xl">
            Your Family Archive Is Ready.
          </h1>

          <p className="mt-4 max-w-xl text-xs leading-7 text-muted-foreground sm:text-base">
            Your family's story now has a home. A private space to preserve
            your roots, relationships, memories, and everything that makes
            your lineage unique.
          </p>

          {/* Archive identity */}
          <div className="mt-10 w-full rounded-2xl border border-border bg-card p-6 text-left sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                  Your family archive
                </p>
                <h2 className="mt-2 font-serif text-2xl text-foreground">
                  Deshmukh–Kulkarni Lineage
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Wai &amp; Satara · Maharashtra
                </p>
              </div>

              <div className="flex items-center gap-2 self-start rounded-full border border-primary/20 bg-primary/5 px-3 py-2 text-xs font-medium text-primary sm:self-center">
                <ShieldCheck className="size-4" />
                Private archive
              </div>
            </div>

            <div className="my-7 h-px bg-border" />

            {/* Family members */}
            <div>
              <p className="mb-4 text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Your family members
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {familyMembers.map((member) => (
                  <div
                    key={member.initials}
                    className="flex flex-col items-center rounded-xl bg-muted/50 px-3 py-5 text-center"
                  >
                    <div className="flex size-12 items-center justify-center rounded-full border border-primary/20 bg-primary/10 font-serif text-sm text-primary">
                      {member.initials}
                    </div>
                    <p className="mt-3 text-sm font-medium text-foreground">
                      {member.name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {member.relation}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="my-7 h-px bg-border" />

            {/* Archive summary */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <p className="font-serif text-2xl text-foreground">4</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Members added
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-foreground">3</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Connections
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-foreground">100%</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Private by default
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex w-full flex-col-reverse gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/onboarding/review"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Back to review
            </Link>

            <Link
              to="/app"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Enter my family archive
              {/* <ArrowRight className="size-4" /> */}
            </Link>
          </div>

          <p className="mt-6 max-w-md text-xs leading-6 text-muted-foreground">
            You remain in control of your family's information. You can
            manage privacy, permissions, and archive settings at any time.
          </p>
        </div>
      </OnboardingStepContainer>
    </>
  );
}
