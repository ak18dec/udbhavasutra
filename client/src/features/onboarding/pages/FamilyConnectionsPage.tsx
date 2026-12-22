
import { useState } from "react";
import { Info } from "lucide-react";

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

type RelationshipType =
  | "Biological"
  | "Adoptive"
  | "Marital / Step"
  | "Unconfirmed";

interface FamilyConnection {
  id: string;
  name: string;
  description: string;
  relationshipType: RelationshipType;
}

const relationshipTypes: RelationshipType[] = [
  "Biological",
  "Adoptive",
  "Marital / Step",
  "Unconfirmed",
];

const initialConnections: FamilyConnection[] = [
  {
    id: "father",
    name: "Vikram Raghavan Deshmukh",
    description: "Father of Aarav",
    relationshipType: "Biological",
  },
  {
    id: "mother",
    name: "Meera Deshmukh",
    description: "Mother of Aarav · Spouse of Vikram",
    relationshipType: "Biological",
  },
  {
    id: "sibling",
    name: "Ananya Deshmukh",
    description: "Sibling of Aarav",
    relationshipType: "Biological",
  },
];

const FamilyConnectionsPage = () => {
  const [connections, setConnections] = useState<FamilyConnection[]>(initialConnections);
  const navigate = useNavigate();

  const updateRelationship = (
    id: string,
    relationshipType: RelationshipType,
  ) => {
    setConnections((current) =>
      current.map((connection) =>
        connection.id === id
          ? { ...connection, relationshipType }
          : connection,
      ),
    );
  };

  const handleContinue = () => {
    console.log("Family connections:", connections);

    // Persist onboarding data and navigate to the next step.
    navigate("/onboarding/preferences");
  };

  const allVerified = connections.every(
    (connection) => connection.relationshipType !== "Unconfirmed",
  );

  return (
    <>
      <OnboardingStepContainer
        step={5}
        title="Family Connections"
        description="Review how your immediate family connects to you. Distinguish biological, marital, adoptive, or unconfirmed ties—no need to guess anything you aren't sure of."
      >
        <div className="flex flex-col gap-6">

          {/* Family Structure Preview */}
          <div className="rounded border border-[#E5DCCB] bg-[#F1EBDF] p-4 md:p-5 flex flex-col gap-4">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[10px] font-mono uppercase text-[#6F5016]">
                Initial constellation preview
              </span>

              <div className="flex flex-wrap gap-3 text-[10px] font-mono text-[#463E33]">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#8E6A24]" />
                  Biological
                </span>

                <span className="flex items-center gap-1.5">
                  <span className="w-3 border-t border-dashed border-[#3F6F5C]" />
                  Marital
                </span>

                <span className="flex items-center gap-1.5">
                  <span className="w-3 border-t border-dotted border-[#6B7780]" />
                  Unconfirmed
                </span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 640 190"
                className="w-full min-w-120 h-auto"
                role="img"
                aria-label="Family structure showing parents, Aarav and sibling"
              >
                {/* Parent relationship */}
                <line
                  x1="210"
                  y1="45"
                  x2="430"
                  y2="45"
                  stroke="#3F6F5C"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Parent to child relationships */}
                <line
                  x1="210"
                  y1="62"
                  x2="320"
                  y2="122"
                  stroke="#8E6A24"
                  strokeWidth="1.5"
                />

                <line
                  x1="430"
                  y1="62"
                  x2="320"
                  y2="122"
                  stroke="#8E6A24"
                  strokeWidth="1.5"
                />

                {/* Sibling relationship */}
                <line
                  x1="320"
                  y1="142"
                  x2="440"
                  y2="142"
                  stroke="#8E6A24"
                  strokeWidth="1.5"
                />

                {/* Father */}
                <rect
                  x="130"
                  y="24"
                  width="160"
                  height="38"
                  rx="2"
                  fill="#F8F4EC"
                  stroke="#8E6A24"
                />

                <text
                  x="210"
                  y="40"
                  textAnchor="middle"
                  fill="#8E6A24"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  FATHER · BIOLOGICAL
                </text>

                <text
                  x="210"
                  y="54"
                  textAnchor="middle"
                  fill="#1C1813"
                  fontSize="11"
                >
                  Vikram Deshmukh
                </text>

                {/* Mother */}
                <rect
                  x="350"
                  y="24"
                  width="160"
                  height="38"
                  rx="2"
                  fill="#F8F4EC"
                  stroke="#8E6A24"
                />

                <text
                  x="430"
                  y="40"
                  textAnchor="middle"
                  fill="#8E6A24"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  MOTHER · BIOLOGICAL
                </text>

                <text
                  x="430"
                  y="54"
                  textAnchor="middle"
                  fill="#1C1813"
                  fontSize="11"
                >
                  Meera Deshmukh
                </text>

                {/* You */}
                <rect
                  x="230"
                  y="122"
                  width="180"
                  height="42"
                  rx="2"
                  fill="#EFE8DB"
                  stroke="#8E6A24"
                  strokeWidth="1.5"
                />

                <text
                  x="320"
                  y="138"
                  textAnchor="middle"
                  fill="#6F5016"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  YOU · CENTER
                </text>

                <text
                  x="320"
                  y="154"
                  textAnchor="middle"
                  fill="#1C1813"
                  fontSize="12"
                  fontWeight="600"
                >
                  Aarav Deshmukh
                </text>

                {/* Sibling */}
                <rect
                  x="440"
                  y="122"
                  width="160"
                  height="42"
                  rx="2"
                  fill="#F8F4EC"
                  stroke="#3F6F5C"
                />

                <text
                  x="520"
                  y="138"
                  textAnchor="middle"
                  fill="#3F6F5C"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  SIBLING · BIOLOGICAL
                </text>

                <text
                  x="520"
                  y="154"
                  textAnchor="middle"
                  fill="#1C1813"
                  fontSize="11"
                >
                  Ananya Deshmukh
                </text>
              </svg>
            </div>
          </div>

          {/* Relationship Selection */}
          <div className="flex flex-col gap-3">

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-[#1C1813]">
                Verify family relationships
              </h3>

              <span className="text-[10px] font-mono text-[#716756]">
                {connections.length} connections
              </span>
            </div>

            {connections.map((connection) => (
              <div
                key={connection.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded border border-[#E5DCCB] bg-[#EBE4D6] p-4"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="text-xs font-medium text-[#1C1813]">
                    {connection.name}
                  </span>

                  <span className="text-[10px] font-mono text-[#716756]">
                    {connection.description}
                  </span>
                </div>

                <Select
                  value={connection.relationshipType}
                  onValueChange={(value) =>
                    updateRelationship(
                      connection.id,
                      value as RelationshipType,
                    )
                  }
                >
                  <SelectTrigger className="w-full sm:w-44 bg-[#F8F4EC]">
                    <SelectValue placeholder="Relationship type" />
                  </SelectTrigger>

                  <SelectContent>
                    {relationshipTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>

          {/* Information */}
          <div className="flex items-start gap-2.5 rounded border border-[#E5DCCB] bg-[#EBE4D6] px-4 py-3 text-xs text-[#716756]">
            <Info className="size-4 shrink-0 text-[#6F5016]" />

            <span>
              You can mark relationships as unconfirmed if you are
              uncertain. You can verify or update them later.
            </span>
          </div>
        </div>
      </OnboardingStepContainer>

      <OnboardingFooter
        backTo="/onboarding/family"
        onContinue={handleContinue}
      />
    </>
  );
};

export default FamilyConnectionsPage;
