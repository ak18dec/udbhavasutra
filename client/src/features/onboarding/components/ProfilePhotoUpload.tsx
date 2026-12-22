import { useEffect, useRef, useState } from "react";
import { Camera, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ProfilePhotoUploadProps {
  name: string;
  onChange: (file: File | null) => void;
}

export function ProfilePhotoUpload({
  name,
  onChange,
}: ProfilePhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    if (file.size > 5 * 1024 * 1024) {
      event.target.value = "";
      return;
    }

    setPreview(URL.createObjectURL(file));
    onChange(file);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded border border-[#E5DCCB] bg-[#EBE4D6] p-4">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#8E6A24] bg-[#EFE8DB]">
          {preview ? (
            <img
              src={preview}
              alt="Profile preview"
              className="size-full object-cover"
            />
          ) : initials ? (
            <span className="font-display text-2xl text-[#6F5016]">
              {initials}
            </span>
          ) : (
            <UserRound className="size-6 text-[#6F5016]" />
          )}
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="font-body text-xs font-medium text-[#1C1813]">
            Profile Photograph{" "}
            <span className="font-mono text-[10.5px] text-[#463E33]">
              (Optional)
            </span>
          </span>

          <span className="font-body text-xs text-[#463E33]">
            Helps relatives recognize you in the lineage graph.
          </span>

          <span className="font-body text-[10px] text-[#716756]">
            JPG, PNG or WebP · Maximum 5 MB
          </span>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={handleFileChange}
      />

      <Button
        type="button"
        variant="outline"
        onClick={() => inputRef.current?.click()}
        className="h-auto gap-2 rounded-sm border-[#E5DCCB] bg-[#F8F4EC] px-3.5 py-2 font-body text-xs text-[#1C1813] shadow-none hover:border-[#8E6A24] hover:bg-[#EFE8DB]"
      >
        <Camera className="size-4 text-[#6F5016]" />
        {preview ? "Change Photo" : "Upload Photo"}
      </Button>
    </div>
  );
}