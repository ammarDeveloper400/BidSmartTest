import { useCallback, useEffect, useRef, useState } from "react";

export default function UploadModal({
  open,
  onClose,
  onUpload,
  maxSizeMB = 80,
  accept = ["application/pdf", ".doc", ".docx", ".png", ".jpg", ".jpeg"],
}) {
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState([]);
  const [busy, setBusy] = useState(false);
  const dropRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    function onEsc(e) {
      if (e.key === "Escape") onClose?.();
    }
    if (open) window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  // lock background scroll
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const acceptStr = accept.join(",");

  const validateAndAdd = useCallback(
    (fileList) => {
      const next = [];
      const errs = [];
      const maxBytes = maxSizeMB * 1024 * 1024;

      Array.from(fileList || []).forEach((f) => {
        const okType =
          accept.length === 0 ||
          accept.some((a) => {
            if (a === "image/*") return f.type.startsWith("image/");
            if (a.includes("/")) return f.type === a;
            return f.name.toLowerCase().endsWith(a.toLowerCase());
          });

        if (!okType) {
          errs.push(`Unsupported type for "${f.name}".`);
          return;
        }
        if (f.size > maxBytes) {
          errs.push(`"${f.name}" exceeds ${maxSizeMB}MB.`);
          return;
        }

        next.push({ file: f, progress: 0, status: "queued" });
      });

      if (errs.length) setErrors((p) => [...p, ...errs]);
      if (next.length) setFiles((p) => [...p, ...next]);
    },
    [accept, maxSizeMB]
  );

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropRef.current?.classList.remove("ring-2", "ring-cyan-500/50");
    if (busy) return;
    validateAndAdd(e.dataTransfer.files);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropRef.current?.classList.add("ring-2", "ring-cyan-500/50");
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropRef.current?.classList.remove("ring-2", "ring-cyan-500/50");
  };

  const handleBrowse = () => {
    if (!busy) inputRef.current?.click();
  };

  const removeOne = (name) => {
    setFiles((p) => p.filter((x) => x.file.name !== name));
  };

  const clearAll = () => {
    setFiles([]);
    setErrors([]);
  };

  const doUpload = async () => {
    if (!files.length || busy) return;
    setBusy(true);
    try {
      const cloned = files.map((x) => ({ ...x }));
      setFiles(cloned.map((x) => ({ ...x, progress: 84, status: "queued" })));

      // Pass ONLY the File objects to parent
      await onUpload?.(cloned.map((x) => x.file));

      setFiles(cloned.map((x) => ({ ...x, progress: 100, status: "done" })));
    } catch (e) {
      setErrors((p) => [...p, e?.message || "Upload failed."]);
    } finally {
      setBusy(false);
    }
  };

  if (!open) return null;

  return (
    <div
      aria-modal="true"
      role="dialog"
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Card */}
      <div className="relative w-[95%] max-w-[560px] mx-auto">
        <div className="group relative w-full">
          <div className="relative overflow-hidden rounded-2xl bg-[#0b0e13] border border-[#1E2A38] shadow-2xl transition-all duration-300">
            {/* glow blobs */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-32 w-32 rounded-full bg-gradient-to-br from-cyan-500/20 to-sky-500/0 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-70" />
            <div className="pointer-events-none absolute -right-16 -bottom-16 h-32 w-32 rounded-full bg-gradient-to-br from-sky-500/20 to-cyan-500/0 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-70" />

            <div className="relative p-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Upload Files
                  </h3>
                  <p className="text-sm text-slate-400">
                    Drag &amp; drop your files here
                  </p>
                </div>
              </div>

              {/* Dropzone */}
              <div className="group/dropzone mt-6">
                <div
                  ref={dropRef}
                  onDrop={onDrop}
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  className="relative rounded-xl border-2 border-dashed border-slate-700 bg-slate-900/50 p-4 transition-colors"
                >
                  <input
                    ref={inputRef}
                    type="file"
                    accept={acceptStr}
                    className="absolute inset-0 z-50 h-full w-full cursor-pointer opacity-0"
                    multiple
                    onChange={(e) => validateAndAdd(e.target.files)}
                  />
                  <div className="pointer-events-none select-none space-y-6 text-center">
                    <div className="space-y-2">
                      <p className="text-base font-medium text-white">
                        Drop your files here or{" "}
                        <button
                          type="button"
                          className="text-cyan-400 underline decoration-dotted hover:text-cyan-300"
                          onClick={handleBrowse}
                        >
                          browse
                        </button>
                      </p>
                      <p className="text-sm text-slate-400">
                        Supported: PDF, DOC, DOCX, JPG, PNG
                      </p>
                      <p className="text-xs text-slate-400">
                        Max file size: {maxSizeMB}MB
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Errors */}
              {errors.length > 0 && (
                <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
                  {errors.map((e, i) => (
                    <div key={i}>• {e}</div>
                  ))}
                </div>
              )}

              {/* Selected list */}
              <div className="mt-6 space-y-4 overflow-y-auto max-h-90">
                {files.map((item) => (
                  <div
                    key={item.file.name + item.file.size}
                    className="rounded-xl bg-slate-900/50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-cyan-500/10 p-2">
                          <svg
                            className="h-6 w-6 text-cyan-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="max-w-[200px] truncate font-medium text-white">
                            {item.file.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {(item.file.size / (1024 * 1024)).toFixed(2)} MB •{" "}
                            {item.file.type ||
                              item.file.name.split(".").pop()?.toUpperCase()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {item.status === "done" ? (
                          <>
                            <svg
                              className="h-5 w-5 text-emerald-500"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            <span className="text-sm font-medium text-emerald-500">
                              Complete
                            </span>
                          </>
                        ) : (
                          <span className="text-sm font-medium text-cyan-500">
                            {item.progress}%
                          </span>
                        )}
                        <button
                          className="text-slate-400 transition-colors hover:text-white"
                          onClick={() => removeOne(item.file.name)}
                          disabled={busy}
                          title="Remove"
                        >
                          <svg
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 transition-all"
                        style={{ width: `${item.progress}%` }}
                      >
                        <div className="h-full w-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                      </div>
                    </div>
                  </div>
                ))}

                {files.length === 0 && (
                  <p className="text-center text-sm text-slate-500">
                    No files selected yet.
                  </p>
                )}
              </div>

              {/* Footer */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <button
                  onClick={handleBrowse}
                  disabled={busy}
                  className="col-span-1 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 font-medium text-white transition-colors hover:bg-slate-800"
                >
                  Browse
                </button>
                <button
                  onClick={clearAll}
                  disabled={busy || files.length === 0}
                  className="col-span-1 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 font-medium text-white transition-colors hover:bg-slate-800 disabled:opacity-50"
                >
                  Clear All
                </button>
                <button
                  onClick={doUpload}
                  disabled={busy || files.length === 0}
                  className="col-span-1 group/btn relative overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 p-px font-medium text-white shadow-[0_1000px_0_0_hsl(0_0%_100%_/_0%)_inset] transition-colors hover:shadow-[0_1000px_0_0_hsl(0_0%_100%_/_2%)_inset] disabled:opacity-50"
                >
                  <span className="relative flex items-center justify-center gap-2 rounded-xl bg-slate-950/50 px-4 py-2 transition-colors group-hover/btn:bg-transparent">
                    {busy ? "Uploading..." : "Upload"}
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                  </span>
                </button>
              </div>

              {/* Close (X) */}
              <button
                type="button"
                onClick={onClose}
                className="absolute right-3 top-3 rounded-full p-2 text-slate-400 hover:text-white"
                aria-label="Close"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
