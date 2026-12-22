import { useMemo, useState } from "react";
import { Info, Plus, Trash2, UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { OnboardingStepContainer } from "../components/OnboardingStepContainer";
import { OnboardingFooter } from "../components/OnboardingFooter";
import { useNavigate } from "react-router";

type Relationship = "Father" | "Mother" | "Spouse" | "Child" | "Sibling";

interface FamilyMember {
  id: string;
  name: string;
  relationship: Relationship;
  dateOfBirth: string;
}

const relationships: Relationship[] = [
  "Father",
  "Mother",
  "Spouse",
  "Child",
  "Sibling",
];

const initialMembers: FamilyMember[] = [
  {
    id: "father",
    name: "Vikram Raghavan Deshmukh",
    relationship: "Father",
    dateOfBirth: "1963-03-18",
  },
  {
    id: "mother",
    name: "Meera Deshmukh",
    relationship: "Mother",
    dateOfBirth: "1966-11-04",
  },
  {
    id: "sibling",
    name: "Ananya Deshmukh",
    relationship: "Sibling",
    dateOfBirth: "1997-05-22",
  },
];

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "?";

export default function ImmediateFamilyPage() {
  const [members, setMembers] = useState<FamilyMember[]>(initialMembers);
  const navigate = useNavigate();

  const duplicateMembers = useMemo(() => {
    const seen = new Set<string>();
    const duplicates = new Set<string>();

    members.forEach((member) => {
      if (!member.name.trim() || !member.dateOfBirth) return;

      const key = `${member.name.trim().toLowerCase()}|${member.dateOfBirth}`;

      if (seen.has(key)) {
        duplicates.add(member.id);
      }

      seen.add(key);
    });

    return duplicates;
  }, [members]);

  const updateMember = (
    id: string,
    field: keyof FamilyMember,
    value: string,
  ) => {
    setMembers((current) =>
      current.map((member) =>
        member.id === id ? { ...member, [field]: value } : member,
      ),
    );
  };

  const addMember = () => {
    setMembers((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: "",
        relationship: "Sibling",
        dateOfBirth: "",
      },
    ]);
  };

  const removeMember = (id: string) => {
    setMembers((current) => current.filter((member) => member.id !== id));
  };

  const handleContinue = () => {
    if (duplicateMembers.size > 0) return;

    console.log("Immediate family:", members);
    // Persist onboarding data and navigate to the next step.
    navigate("/onboarding/connections");
  };

  return (
    <>
      <OnboardingStepContainer
        step={4}
        title="Add Immediate Family"
        description="Add your parents, spouse, children, or siblings. Dates of birth and photos are optional. You can leave unknown details blank."
      >
        <div className="flex flex-col gap-6">
          {/* Section heading */}
          <div className="flex items-center justify-between gap-4">
            <Button variant="outline" onClick={addMember}>
              <UserPlus className="mr-2 size-4" />
              <span className="hidden sm:inline">Add family member</span>
              <Plus className="size-4 sm:hidden" />
            </Button>
          </div>

          {/* Family members */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex flex-col gap-4 rounded border border-[#E5DCCB] bg-[#EBE4D6] p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full border border-[#8E6A24] bg-[#F8F4EC] font-display text-sm text-[#6F5016]">
                      {getInitials(member.name)}
                    </div>

                    <span className="text-xs font-mono uppercase text-[#6F5016]">
                      {member.relationship}
                    </span>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeMember(member.id)}
                    aria-label="Remove family member"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>

                <Input
                  value={member.name}
                  onChange={(event) =>
                    updateMember(member.id, "name", event.target.value)
                  }
                  placeholder="Enter full name"
                  aria-label={`${member.relationship} name`}
                />

                <div className="grid grid-cols-2 gap-2">
                  <Select
                    value={member.relationship}
                    onValueChange={(value) =>
                      updateMember(member.id, "relationship", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      {relationships.map((relationship) => (
                        <SelectItem key={relationship} value={relationship}>
                          {relationship}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Input
                    type="date"
                    value={member.dateOfBirth}
                    onChange={(event) =>
                      updateMember(
                        member.id,
                        "dateOfBirth",
                        event.target.value,
                      )
                    }
                    aria-label="Date of birth"
                  />
                </div>

                {duplicateMembers.has(member.id) && (
                  <p className="text-xs text-[#AD4426]">
                    Possible duplicate. Review these details.
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Duplicate detection notice */}
          <div className="flex items-start gap-2 rounded border border-[#E5DCCB] bg-[#EBE4D6] px-4 py-3 text-xs text-[#716756]">
            <Info className="mt-0.5 size-4 shrink-0 text-[#6F5016]" />
            <span>
              Duplicate detection is active. Matching names and birthdates
              will be flagged before saving.
            </span>
          </div>
        </div>
      </OnboardingStepContainer>

      <OnboardingFooter
        backTo="/onboarding/identity"
        onContinue={handleContinue}
        isContinueDisabled={duplicateMembers.size > 0}
      />
      </>
  );
}