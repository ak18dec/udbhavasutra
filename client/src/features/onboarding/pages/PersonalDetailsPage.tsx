import { useNavigate } from "react-router";

import { OnboardingFooter } from "@/features/onboarding/components/OnboardingFooter";
import { OnboardingStepContainer } from "@/features/onboarding/components/OnboardingStepContainer";
import {
  PersonalDetailsForm,
  type PersonalDetails,
} from "../components/PersonalDetailsForm";

export function PersonalDetailsPage() {
  const navigate = useNavigate();

  const handleSubmit = (details: PersonalDetails) => {
    // TODO: Persist through onboarding service.
    console.log("Personal details:", details);

    navigate("/onboarding/identity");
  };

  return (
    <OnboardingStepContainer
        step={2}
        title="About You"
        description="Your profile anchors the center of your family archive. Start with the details you know."
        footer={
          <OnboardingFooter
            backTo="/onboarding"
            formId="personal-details-form"
            backLabel="Back"
            continueLabel="Continue"
          />
        }
      >
        <PersonalDetailsForm formId="personal-details-form" onSubmit={handleSubmit} />
      </OnboardingStepContainer>
  );
}