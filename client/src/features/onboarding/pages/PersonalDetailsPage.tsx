import { useNavigate } from "react-router";

import { OnboardingFooter } from "@/features/onboarding/components/OnboardingFooter";
import { OnboardingStepContainer } from "@/features/onboarding/components/OnboardingStepContainer";
import { PersonalDetailsForm, type PersonalDetails } from "../components/PersonalDetailsForm";


export function PersonalDetailsPage() {
  const navigate = useNavigate();

  const handleSubmit = (details: PersonalDetails) => {
    // TODO: Persist details through the onboarding service.
    console.log("Personal details:", details);

    navigate("/onboarding/identity");
  };

  return (
    <>
      <OnboardingStepContainer
        step={2}
        title="About You"
        description={
          <>
            Your profile anchors the center of your family archive.
            Required fields are marked with{" "}
            <span className="font-mono text-[#8E6A24]">*</span>
            &nbsp; everything else is optional.
          </>
        }
      >
        <PersonalDetailsForm onSubmit={handleSubmit} />
      </OnboardingStepContainer>

      <OnboardingFooter
        backTo="/onboarding"
        formId="personal-details-form"
        backLabel="Back to welcome"
        continueLabel="Continue to identity"
      />
    </>
  );
}