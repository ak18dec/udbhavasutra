import { Info } from "lucide-react";
import { OnboardingStepContainer } from "../components/OnboardingStepContainer";
import { OnboardingFooter } from "../components/OnboardingFooter";
import { useNavigate } from "react-router";



const reviewSections = [
  {
    title: "About You",
    editTo: "/onboarding/about",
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
  return (
    <>
      <OnboardingStepContainer>
        <section className="flex flex-col gap-6 rounded border border-light-surface-3 bg-light-surface p-6 sm:p-8">
          <div className="flex flex-col gap-2">
            <span className="font-eyebrow text-eyebrow uppercase text-light-gilt-2">
              Step 07 of 08 · Final Check
            </span>

            <h1 className="font-display text-display-2-mobile text-light-on-surface md:text-display-2">
              Review Your Archive
            </h1>

            <p className="max-w-prose font-body text-body-md text-light-text-2">
              Verify your details before creating your archive. Any section can
              be edited now or updated anytime later.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {reviewSections.map((section) => (
              <div
                key={section.title}
                className="flex flex-col gap-2 rounded border border-light-surface-3 bg-light-bg-2 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-eyebrow text-eyebrow uppercase text-light-gilt-2">
                    {section.title}
                  </span>

                  <a
                    href={section.editTo}
                    className="font-mono text-mono-kbd text-light-gilt-2 hover:underline"
                  >
                    Edit
                  </a>
                </div>

                <p className="font-nav text-nav-link text-light-on-surface">
                  {section.details[0]}
                </p>

                <p className="font-body text-nav-link text-light-text-2">
                  {section.details[1]}
                </p>

                {section.note && (
                  <span className="font-mono text-mono-kbd text-light-text-2">
                    {section.note}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 rounded border border-light-semantic/40 bg-light-bg-2 p-4">
            <Info
              size={18}
              className="mt-0.5 shrink-0 text-light-semantic"
              aria-hidden="true"
            />

            <p className="font-body text-nav-link text-light-text-2">
              <strong className="text-light-on-surface">
                Unconfirmed records stay clearly marked.
              </strong>{" "}
              Any relationship or date marked unconfirmed will remain labeled
              as unconfirmed until you verify it later.
            </p>
          </div>
        </section>
      </OnboardingStepContainer>

      <OnboardingFooter
        backTo="/onboarding/preferences"
        onContinue={() => {
          // Create the family archive using the collected onboarding data.
          // After successful creation, navigate to the completion page.
          navigate("/onboarding/complete");
        }}
      >
        <span className="hidden font-mono text-mono-kbd text-light-text-2 sm:inline">
          Ready to create archive
        </span>
      </OnboardingFooter>
    </>
  );
}