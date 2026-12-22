import { useState } from "react";
import { useNavigate } from "react-router";

import { Checkbox } from "@/components/ui/checkbox";

import { OnboardingStepContainer } from "../components/OnboardingStepContainer";
import { OnboardingFooter } from "../components/OnboardingFooter";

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

  const handleContinue = () => {
    console.log("Archive preferences:", selectedPreferences);
    navigate("/onboarding/review");
  };

  return (
    <OnboardingStepContainer
      step={6}
      title="Archive Preferences"
      description="Choose what you want to focus on preserving first. This tailors your starting dashboard without restricting any features later."
      footer={
        <OnboardingFooter
          backTo="/onboarding/connections"
          onContinue={handleContinue}
        />
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-medium text-light-on-surface">
            Choose archive areas
          </h3>

          <span className="shrink-0 font-sans text-[10px] text-light-text-2">
            {selectedPreferences.length} of {preferences.length} selected
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {preferences.map((preference) => {
            const isSelected = selectedPreferences.includes(preference.id);
            const checkboxId = `preference-${preference.id}`;

            return (
              <label
                key={preference.id}
                htmlFor={checkboxId}
                className={`
                  flex cursor-pointer items-center gap-3 rounded-sm border p-4
                  transition-colors duration-150
                  ${
                    isSelected
                      ? "border-primary bg-background"
                      : "border-light-surface-3 bg-light-bg-2 hover:border-light-primary/60"
                  }
                `}
              >
                <Checkbox
                  id={checkboxId}
                  checked={isSelected}
                  onCheckedChange={() => togglePreference(preference.id)}
                  className="shrink-0"
                  aria-label={`Select ${preference.title}`}
                />

                <div className="flex min-w-0 flex-col gap-1">
                  <span className="cursor-pointer font-nav text-nav-link font-medium text-light-on-surface">
                    {preference.title}
                  </span>

                  <span className="font-body text-nav-link leading-normal text-light-text-2">
                    {preference.description}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </div>
    </OnboardingStepContainer>
  );
}