
import { useNavigate } from "react-router";

import { OnboardingFooter } from "../components/OnboardingFooter";
import { OnboardingStepContainer } from "../components/OnboardingStepContainer";
import { FamilyIdentityForm } from "../components/FamilyIdentityForm";

const FORM_ID = "family-identity-form";

export function FamilyIdentityPage() {
  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate("/onboarding/family");
  };

  return (
      <OnboardingStepContainer
        step={3}
        title="Family Identity"
        description="Describe the heritage of your archive. Families often span multiple surnames, languages, and regions—leave anything blank or flexible if it varies across branches."
        footer={
          <OnboardingFooter
            backTo="/onboarding/personal"
            backLabel="Back"
            continueLabel="Continue"
            formId={FORM_ID}
          />
        }
      >
        <FamilyIdentityForm
          formId={FORM_ID}
          onSubmit={handleSubmit}
        />
      </OnboardingStepContainer>
  );
}