import { useNavigate } from "react-router";

import {
  ArrowRight,
  Brain,
  FolderOpen,
  GitBranch,
  Images,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { OnboardingFeatureCard } from "@/features/onboarding/components/OnboardingFeatureCard";
import { OnboardingNotice } from "@/features/onboarding/components/OnboardingNotice";
import { OnboardingStepContainer } from "@/features/onboarding/components/OnboardingStepContainer";

const features = [
  {
    icon: GitBranch,
    title: "Family Lineage",
    description:
      "Map parents, siblings, and extended branches with clear biological, marital, and adoptive ties.",
  },
  {
    icon: FolderOpen,
    title: "Personal Archive",
    description:
      "Anchor your own profile, ancestral places, migration paths, and life milestones.",
  },
  {
    icon: Images,
    title: "Memories & Records",
    description:
      "Preserve photographs, handwritten letters, and oral histories in one organized chronicle.",
  },
  {
    icon: Brain,
    title: "Family Intelligence",
    description:
      "Discover kinship paths, shared origins, and hereditary health patterns across generations.",
    accent: true,
  },
];

export function WelcomePage() {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate("/onboarding/personal");
  };

  return (
    <OnboardingStepContainer
      step={1}
      title={
        <>
          Welcome to Your
          <br />
          <em className="font-medium italic text-[#6F5016]">
            Family Archive.
          </em>
        </>
      }
      description="Every origin has a story. Over the next few steps, you will establish a private, enduring home for your family's lineage, personal profiles, memories, and generational intelligence."
    >
      {/* Four pillars */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <OnboardingFeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            accent={feature.accent}
          />
        ))}
      </div>

      {/* Reassuring notice */}
      <OnboardingNotice>
        <strong className="font-semibold text-[#1C1813]">
          Start with what you know today.
        </strong>{" "}
        You can skip optional details, mark uncertain ties as unconfirmed,
        and add or update anything later.
      </OnboardingNotice>

      {/* Bottom actions */}
      <div className="flex flex-col-reverse items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        <span className="font-mono text-[10.5px] text-[#716756]">
          Signed in · Your archive is private
        </span>

        <Button
          type="button"
          onClick={handleContinue}
          className="h-auto w-full gap-3 rounded-sm border border-[#8E6A24] bg-[#8E6A24] px-6 py-3 font-body text-xs font-medium text-[#F7F4ED] shadow-none hover:bg-[#6F5016] sm:w-auto"
        >
          Create My Family Archive
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </OnboardingStepContainer>
  );
}