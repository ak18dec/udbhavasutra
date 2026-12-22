
import { useEffect, useState, type FormEvent } from "react";

interface FamilyIdentityFormProps {
  formId: string;
  onSubmit: () => void;
}

interface FamilyIdentityData {
  familySurname: string;
  lineageName: string;
  nativePlace: string;
  originSpansMultiplePlaces: boolean;
  languages: string;
  background: string;
}

const STORAGE_KEY = "udbhavasutra_onb_proto";

const initialValues: FamilyIdentityData = {
  familySurname: "",
  lineageName: "",
  nativePlace: "",
  originSpansMultiplePlaces: false,
  languages: "",
  background: "",
};

function getSavedValues(): FamilyIdentityData {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );

    return {
      ...initialValues,
      ...saved,
    };
  } catch {
    return initialValues;
  }
}

const fieldClassName =
  "w-full rounded-sm border border-[#E5DCCB] bg-[#EBE4D6] px-3.5 py-2.5 font-body text-sm text-[#1C1813] outline-none transition-colors placeholder:text-[#A39883] focus:border-[#8E6A24] focus:ring-0";

const labelClassName =
  "font-body text-[10.5px] font-medium uppercase tracking-[2.1px] text-[#463E33]";

const optionalClassName =
  "font-mono text-[10.5px] normal-case tracking-normal text-[#716756]";

export function FamilyIdentityForm({
  formId,
  onSubmit,
}: FamilyIdentityFormProps) {
  const [values, setValues] =
    useState<FamilyIdentityData>(getSavedValues);

  useEffect(() => {
    try {
      const existing = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
      );

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...existing,
          ...values,
        })
      );
    } catch {
      // Persistence can be connected to the backend later.
    }
  }, [values]);

  const updateField = <K extends keyof FamilyIdentityData>(
    field: K,
    value: FamilyIdentityData[K]
  ) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!event.currentTarget.reportValidity()) {
      return;
    }

    onSubmit();
  };

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
    >
      {/* Primary Surnames */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="family-surname" className={labelClassName}>
          Primary Surname(s){" "}
          <span className={optionalClassName}>(Optional)</span>
        </label>

        <input
          id="family-surname"
          name="familySurname"
          type="text"
          value={values.familySurname}
          onChange={(event) =>
            updateField("familySurname", event.target.value)
          }
          placeholder="e.g. Deshmukh, Kulkarni"
          className={fieldClassName}
        />

        <span className="font-mono text-[10.5px] text-[#716756]">
          Separate multiple surnames with commas
        </span>
      </div>

      {/* Archive / Lineage Name */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="lineage-name" className={labelClassName}>
          Archive / Lineage Name <span className="text-[#8E6A24]">*</span>
        </label>

        <input
          id="lineage-name"
          name="lineageName"
          type="text"
          required
          value={values.lineageName}
          onChange={(event) =>
            updateField("lineageName", event.target.value)
          }
          placeholder="e.g. Deshmukh–Kulkarni Lineage"
          className={fieldClassName}
        />
      </div>

      {/* Native Place */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="native-place" className={labelClassName}>
          Native Place / Ancestral Origin{" "}
          <span className={optionalClassName}>(Optional)</span>
        </label>

        <input
          id="native-place"
          name="nativePlace"
          type="text"
          value={values.nativePlace}
          onChange={(event) =>
            updateField("nativePlace", event.target.value)
          }
          placeholder="e.g. Wai, Maharashtra"
          className={fieldClassName}
        />

        <label className="flex cursor-pointer items-start gap-2 pt-1 font-body text-xs text-[#463E33]">
          <input
            type="checkbox"
            name="originSpansMultiplePlaces"
            checked={values.originSpansMultiplePlaces}
            onChange={(event) =>
              updateField(
                "originSpansMultiplePlaces",
                event.target.checked
              )
            }
            className="mt-0.5 size-3.5 rounded-sm border-[#E5DCCB] accent-[#8E6A24] focus:ring-0"
          />

          <span>
            Origin spans multiple places or is currently unknown
          </span>
        </label>
      </div>

      {/* Family Languages */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="languages" className={labelClassName}>
          Family Language(s){" "}
          <span className={optionalClassName}>(Optional)</span>
        </label>

        <input
          id="languages"
          name="languages"
          type="text"
          value={values.languages}
          onChange={(event) =>
            updateField("languages", event.target.value)
          }
          placeholder="e.g. Marathi, Hindi, English"
          className={fieldClassName}
        />
      </div>

      {/* Family Background */}
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="background" className={labelClassName}>
          Family Background &amp; Oral Context{" "}
          <span className={optionalClassName}>(Optional)</span>
        </label>

        <textarea
          id="background"
          name="background"
          rows={4}
          value={values.background}
          onChange={(event) =>
            updateField("background", event.target.value)
          }
          placeholder="Share family stories, ancestral roots, migration between generations, or any context passed down through your family..."
          className={`${fieldClassName} resize-y`}
        />
      </div>
    </form>
  );
}