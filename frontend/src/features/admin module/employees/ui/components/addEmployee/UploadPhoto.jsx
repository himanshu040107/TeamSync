import { useRef, useState } from "react";
import { Camera, Pencil, X } from "lucide-react";

const MAX_PHOTO_SIZE = 800 * 1024;

const UploadPhoto = ({ setValue, watch }) => {
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const photo = watch("avatar");

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_PHOTO_SIZE) {
      setError("Photo must be 800 KB or smaller.");
      return;
    }

    setError("");
    const reader = new FileReader();
    reader.onload = () =>
      setValue("avatar", reader.result, {
        shouldDirty: true,
        shouldValidate: true,
      });
    reader.onerror = () => setError("Could not read this photo. Try another file.");
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setValue("avatar", "", { shouldDirty: true, shouldValidate: true });
    setError("");
  };

  return (
    <div className="flex flex-col items-center sm:items-start">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handlePhotoChange}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        aria-label={photo ? "Change employee photo" : "Upload employee photo"}
        className="group relative flex size-36 items-center justify-center overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-main)] text-[var(--text-muted)] shadow-inner transition hover:border-[var(--primary)]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
      >
        {photo ? (
          <img src={photo} alt="Employee preview" className="size-full object-cover" />
        ) : (
          <span className="flex flex-col items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <Camera size={24} />
            </span>
            <span className="text-sm font-semibold text-[var(--text-secondary)]">
              Add a photo
            </span>
          </span>
        )}
        <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-black/65 py-2 text-xs font-semibold text-white transition group-hover:translate-y-0 group-focus-visible:translate-y-0">
          <Pencil size={13} /> Change photo
        </span>
      </button>

      {photo && (
        <button
          type="button"
          onClick={removePhoto}
          className="mt-2 flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--danger)]"
        >
          <X size={13} /> Remove photo
        </button>
      )}

      <p className="mt-3 max-w-36 text-center text-xs leading-5 text-[var(--text-muted)] sm:text-left">
        JPG, PNG, or WebP · up to 800 KB
      </p>
      {error && (
        <p role="alert" className="mt-2 max-w-40 text-center text-xs text-[var(--danger)] sm:text-left">
          {error}
        </p>
      )}
    </div>
  );
};

export default UploadPhoto;
