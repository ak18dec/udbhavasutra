import { useState } from "react";
import { OnboardingStepContainer } from "../components/OnboardingStepContainer";
import { OnboardingFooter } from "../components/OnboardingFooter";
import { useNavigate } from "react-router";

const preferences = [
  {
    id: "lineage",
    title: "Family Lineage",
    description: "Interactive generational trees and kinship paths.",
  },
  {
    id: "memories",
    title: "Photographs & Memories",
    description: "Family portraits, stories, and oral recordings.",
  },
  {
    id: "documents",
    title: "Important Documents",
    description: "Certificates, deeds, letters, and archival scans.",
  },
  {
    id: "milestones",
    title: "Family Milestones",
    description: "Births, weddings, anniversaries, and life events.",
  },
  {
    id: "places",
    title: "Places & Migration History",
    description: "Ancestral towns, residences, and movement across cities.",
  },
  {
    id: "health",
    title: "Family Health History",
    description: "Private hereditary conditions and longevity patterns.",
  },
] as const;

type PreferenceId = (typeof preferences)[number]["id"];

export function ArchivePreferencesPage() {
  const [selectedPreferences, setSelectedPreferences] = useState<
    PreferenceId[]
  >(["lineage", "memories", "milestones", "places"]);

  const navigate = useNavigate();

  const togglePreference = (id: PreferenceId) => {
    setSelectedPreferences((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <>
      <OnboardingStepContainer>
        <section className="flex flex-col gap-6 rounded border border-light-surface-3 bg-light-surface p-6 sm:p-8">
          <div className="flex flex-col gap-2">
            <span className="font-eyebrow text-eyebrow uppercase text-light-gilt-2">
              Step 06 of 08 · Initial Focus
            </span>

            <h1 className="font-display text-display-2-mobile text-light-on-surface md:text-display-2">
              Archive Preferences
            </h1>

            <p className="max-w-prose font-body text-body-md text-light-text-2">
              Choose what you want to focus on preserving first. This tailors
              your starting dashboard without restricting any features later.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {preferences.map((preference) => {
              const isSelected = selectedPreferences.includes(preference.id);

              return (
                <label
                  key={preference.id}
                  className={`flex cursor-pointer items-start gap-3 rounded border p-4 transition-colors ${
                    isSelected
                      ? "border-light-primary bg-light-surface-2"
                      : "border-light-surface-3 bg-light-bg-2 hover:border-light-primary/60"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => togglePreference(preference.id)}
                    className="mt-1 rounded border-light-surface-3 text-light-primary focus:ring-0 focus:ring-offset-0"
                  />

                  <span className="flex flex-col gap-1">
                    <span className="font-nav text-nav-link text-light-on-surface">
                      {preference.title}
                    </span>

                    <span className="font-body text-nav-link text-light-text-2">
                      {preference.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </section>
      </OnboardingStepContainer>

      <OnboardingFooter
        backTo="/onboarding/connections"
        onContinue={() => {
          // Persist selectedPreferences when onboarding state is connected.
          navigate("/onboarding/review");
        }}
      >
        <span className="hidden font-mono text-mono-kbd text-light-text-2 sm:inline">
          {selectedPreferences.length} areas selected
        </span>
      </OnboardingFooter>
    </>
  );
}