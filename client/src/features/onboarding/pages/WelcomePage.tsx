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
import { OnboardingFooter } from "../components/OnboardingFooter";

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
      description="Every origin has a story. Over the next few steps, you will create a private, enduring home for your family's lineage, profiles, memories, and generational insights."
      footerBorder={false}
      footer={
        <OnboardingFooter
          showBack={false}
          continueLabel="Create My Family Archive"
          onContinue={handleContinue}
          statusText="Signed in · Your archive is private"
        />
      }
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
    </OnboardingStepContainer>
  );
}