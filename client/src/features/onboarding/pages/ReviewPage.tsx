import { Info } from "lucide-react";
import { Link, useNavigate } from "react-router";

import { OnboardingStepContainer } from "../components/OnboardingStepContainer";
import { OnboardingFooter } from "../components/OnboardingFooter";

const reviewSections = [
  {
    title: "About You",
    editTo: "/onboarding/personal",
    details: ["Aarav Vikram Deshmukh", "Born 1994 · Pune → Bengaluru"],
    note: "Missing optional: Profile photograph",
  },
  {
    title: "Family Identity",
    editTo: "/onboarding/identity",
    details: [
      "Deshmukh–Kulkarni Lineage",
      "Wai & Satara · Marathi, Hindi, English",
    ],
  },
  {
    title: "Family & Connections",
    editTo: "/onboarding/connections",
    details: [
      "3 Immediate Members · 3 Biological Ties",
      "Vikram (Father), Meera (Mother), Ananya (Sibling)",
    ],
  },
  {
    title: "Archive Preferences",
    editTo: "/onboarding/preferences",
    details: [
      "4 Focus Areas Selected",
      "Lineage, Photos, Milestones, Places & Migration",
    ],
  },
];

export function ReviewArchivePage() {
  const navigate = useNavigate();

  const handleContinue = () => {
    // Create the family archive using the collected onboarding data.
    // After successful creation, navigate to the completion page.
    navigate("/onboarding/complete");
  };

  return (
    <OnboardingStepContainer
      step={7}
      title="Review Your Archive"
      description="Verify your details before creating your archive. Any section can be edited now or updated anytime later."
      footer={
        <OnboardingFooter
          backTo="/onboarding/preferences"
          continueLabel="Create My Family Archive"
          onContinue={handleContinue}
          statusText="This will take a few moments to create your archive."
        />
      }
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {reviewSections.map((section) => (
            <div
              key={section.title}
              className="flex min-w-0 flex-col gap-1.5 rounded-sm border border-light-surface-3 bg-background p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="min-w-0 font-sans text-eyebrow uppercase text-light-gilt-2 text-primary">
                  {section.title}
                </span>

                <Link
                  to={section.editTo}
                  className="shrink-0 font-sans text-xs text-primary text-mono-kbd text-light-gilt-2 hover:underline"
                >
                  Edit
                </Link>
              </div>

              <p className="wrap-break-word font-nav text-nav-link text-light-on-surface">
                {section.details[0]}
              </p>

              <p className="wrap-break-word font-body text-nav-link text-light-text-2">
                {section.details[1]}
              </p>

              {section.note && (
                <span className="pt-0.5 font-sans text-xs text-mono-kbd text-light-text-2">
                  {section.note}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2.5 rounded-sm border border-chart-2 bg-background 2 p-2">
          <Info
            size={16}
            className="mt-0.5 shrink-0 text-light-semantic"
            aria-hidden="true"
            stroke="var(--chart-2)"
          />

          <p className="font-body text-nav-link leading-normal text-light-text-2">
            <strong className="text-light-on-surface">
              Unconfirmed records stay clearly marked.
            </strong>{" "}
            Any relationship or date marked unconfirmed will remain labeled
            as unconfirmed until you verify it later.
          </p>
        </div>
      </div>
    </OnboardingStepContainer>
  );
}