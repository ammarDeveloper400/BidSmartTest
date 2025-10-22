/* eslint-disable no-unused-vars */
import React, { useRef, useState, useCallback } from "react";
import { toast } from "react-toastify";

const ACCEPT = ["image/png", "image/jpeg"];
const MAX_SIZE_BYTES = 2 * 1024 * 1024; // 2MB

export default function LogoUploadCard({
  onUpload,     // (file: File, dataUrl: string) => void
  onSkip,       // () => void
  className = "",
}) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const validate = (f) => {
    if (!f) return false;
    if (!ACCEPT.includes(f.type)) {
      toast.error("Only JPG or PNG files are allowed.");
      return false;
    }
    if (f.size > MAX_SIZE_BYTES) {
      toast.error("Max size is 2MB.");
      return false;
    }
    return true;
  };

  const readAsDataUrl = (f) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(f);
    });

  const handleFiles = useCallback(
    async (filesList) => {
      const f = filesList?.[0];
      if (!validate(f)) return;

      setLoading(true);
      try {
        const dataUrl = await readAsDataUrl(f);
        setFile(f);
        setPreview(dataUrl);
        toast.success("Logo uploaded successfully!");
        onUpload?.(f, dataUrl);
      } catch (e) {
        console.error(e);
        toast.error("Failed to process the file.");
      } finally {
        setLoading(false);
        setDragOver(false);
      }
    },
    [onUpload]
  );

  return (
    <div className={`w-full max-w-2xl mx-auto ${className}`} aria-live="polite">
      <h3 className="text-slate-200/90 text-sm font-medium mb-3">
        Customize your PDF with your own logo{" "}
        <span className="text-slate-400">(optional)</span>:
      </h3>

      {/* Drop Zone */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          handleFiles(e.dataTransfer.files);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        className={[
          "relative flex items-center justify-center rounded-xl",
          "border border-dashed",
          dragOver ? "border-sky-400 bg-sky-400/10" : "border-slate-600/60",
          "h-36 transition-colors cursor-pointer select-none",
          "bg-slate-800/40",
        ].join(" ")}
      >
        <svg
          aria-hidden
          className="w-6 h-6 mr-2 opacity-80"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <span className="text-slate-300">
          {preview ? "Logo selected" : "Drag and drop your logo…"}
        </span>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT.join(",")}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Helper text */}
      <p className="text-center text-xs text-slate-400 mt-4 leading-relaxed">
        Drag and drop your logo image above or use the upload button below.
        Supported format: JPG, PNG (max 2MB). You’ll see a success message when
        the upload is complete. Your file is used only for estimate purposes.
      </p>

      {/* Primary action */}
      <button
        type="button"
        disabled={loading}
        onClick={() => inputRef.current?.click()}
        className={[
          "mt-5 w-full inline-flex items-center justify-center rounded-xl",
          "border border-slate-600/50 bg-slate-700/60 hover:bg-slate-700",
          "px-5 py-3 text-slate-100 font-semibold",
          "disabled:opacity-60 disabled:cursor-not-allowed",
          "transition-colors",
        ].join(" ")}
      >
        <svg aria-hidden className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3v12m0 0l4-4m-4 4l-4-4M4 21h16"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {loading ? "Uploading…" : "Upload your custom logo"}
      </button>

      {/* Secondary link */}
      <button
        type="button"
        disabled={loading}
        onClick={() => onSkip?.()}
        className="mx-auto block mt-4 text-sm font-semibold text-sky-400 hover:text-sky-300 disabled:opacity-60"
      >
        Skip Logo
      </button>
    </div>
  );
}
