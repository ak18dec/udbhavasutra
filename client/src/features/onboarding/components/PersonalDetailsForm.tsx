import { useState } from "react";

import { Input } from "@/components/ui/input";
import { ProfilePhotoUpload } from "./ProfilePhotoUpload";


export interface PersonalDetails {
  fullName: string;
  preferredName: string;
  dateOfBirth: string;
  gender: string;
  birthplace: string;
  currentLocation: string;
  profilePhoto: File | null;
}

interface PersonalDetailsFormProps {
  formId?: string;
  onSubmit: (details: PersonalDetails) => void;
}

const initialDetails: PersonalDetails = {
  fullName: "",
  preferredName: "",
  dateOfBirth: "",
  gender: "",
  birthplace: "",
  currentLocation: "",
  profilePhoto: null,
};

const inputClassName =
  "h-auto w-full rounded-sm border-[#E5DCCB] bg-[#EBE4D6] px-3.5 py-2.5 font-body text-sm text-[#1C1813] shadow-none placeholder:text-[#A39883] focus-visible:border-[#8E6A24] focus-visible:ring-2 focus-visible:ring-[#8E6A24]/15";

const labelClassName =
  "font-body text-[10.5px] font-medium uppercase tracking-[2.1px] text-[#463E33]";

const optionalClassName =
  "font-mono text-[10.5px] font-normal normal-case tracking-normal text-[#716756]";

export function PersonalDetailsForm({
  formId,
  onSubmit,
}: PersonalDetailsFormProps) {
  const [details, setDetails] =
    useState<PersonalDetails>(initialDetails);

  const updateField = (
    field: keyof PersonalDetails,
    value: string | File | null,
  ) => {
    setDetails((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(details);
  };

  return (
    <form id={formId} onSubmit={handleSubmit}>
      <div className="flex flex-col gap-6">
        {/* Profile Photograph */}
        <ProfilePhotoUpload
          name={details.fullName}
          onChange={(file) => updateField("profilePhoto", file)}
        />

        {/* Personal Information */}
        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="full-name" className={labelClassName}>
              Full Name <span className="text-[#8E6A24]">*</span>
            </label>

            <Input
              id="full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              value={details.fullName}
              onChange={(event) =>
                updateField("fullName", event.target.value)
              }
              className={inputClassName}
              required
            />
          </div>

          {/* Preferred Name */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="preferred-name" className={labelClassName}>
              Preferred Name{" "}
              <span className={optionalClassName}>(Optional)</span>
            </label>

            <Input
              id="preferred-name"
              name="preferredName"
              type="text"
              autoComplete="nickname"
              placeholder="What should we call you?"
              value={details.preferredName}
              onChange={(event) =>
                updateField("preferredName", event.target.value)
              }
              className={inputClassName}
            />
          </div>

          {/* Date of Birth */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="dob" className={labelClassName}>
              Date of Birth <span className="text-[#8E6A24]">*</span>
            </label>

            <Input
              id="dob"
              name="dateOfBirth"
              type="date"
              autoComplete="bday"
              value={details.dateOfBirth}
              onChange={(event) =>
                updateField("dateOfBirth", event.target.value)
              }
              max={new Date().toISOString().split("T")[0]}
              className={`${inputClassName} font-mono`}
              required
            />
          </div>

          {/* Gender */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="gender" className={labelClassName}>
              Gender{" "}
              <span className={optionalClassName}>(Optional)</span>
            </label>

            <select
              id="gender"
              name="gender"
              value={details.gender}
              onChange={(event) =>
                updateField("gender", event.target.value)
              }
              className={`${inputClassName} min-h-10`}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="non-binary">Non-binary</option>
              <option value="prefer-not-to-say">
                Prefer not to say
              </option>
              <option value="self-describe">Self-describe</option>
            </select>
          </div>

          {/* Birthplace */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="birthplace" className={labelClassName}>
              Birthplace <span className="text-[#8E6A24]">*</span>
            </label>

            <Input
              id="birthplace"
              name="birthplace"
              type="text"
              autoComplete="off"
              placeholder="City, State, Country"
              value={details.birthplace}
              onChange={(event) =>
                updateField("birthplace", event.target.value)
              }
              className={inputClassName}
              required
            />
          </div>

          {/* Current Location */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="current-location" className={labelClassName}>
              Current Location{" "}
              <span className={optionalClassName}>(Optional)</span>
            </label>

            <Input
              id="current-location"
              name="currentLocation"
              type="text"
              autoComplete="off"
              placeholder="City, State, Country"
              value={details.currentLocation}
              onChange={(event) =>
                updateField("currentLocation", event.target.value)
              }
              className={inputClassName}
            />
          </div>
        </div>
      </div>
    </form>
  );
}