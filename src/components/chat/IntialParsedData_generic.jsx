import React, { useEffect, useMemo, useState, useCallback } from "react";
import { CiFileOn } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import { UPDATE_FILE } from "../../constant";
import httpRequest from "../../axios";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { renameFile } from "../../store/fileUploadSlice";

/*
  ==============================================
  InitialParseData (refactor)
  - Cleaner layout & stronger UX
  - Better empty/loading states
  - Accessible controls
  - Safer rendering of unknown JSON shapes
  - Subtle visuals (no extra deps)
  ==============================================
*/

/* ===================== Helpers ===================== */
const getDeep = (obj, path, fallback) =>
  path
    .split(".")
    .reduce(
      (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
      obj
    ) ?? fallback;

const firstOf = (obj, paths, fallback) => {
  for (const p of paths) {
    const v = getDeep(obj, p, undefined);
    if (v !== undefined && v !== null && v !== "") return v;
  }
  return fallback;
};

const isPrimitive = (v) =>
  v === null || ["string", "number", "boolean"].includes(typeof v);
const isNumericArray = (arr) =>
  Array.isArray(arr) &&
  arr.length &&
  arr.every((v) => typeof v === "number" && Number.isFinite(v));
const isArrayOfPrimitives = (arr) =>
  Array.isArray(arr) && arr.every(isPrimitive);
const isArrayOfObjects = (arr) =>
  Array.isArray(arr) &&
  arr.length &&
  arr.every((v) => v && typeof v === "object" && !Array.isArray(v));

const toColumns = (rows, maxCols = 12) => {
  const set = new Set();
  rows.forEach((r) => Object.keys(r || {}).forEach((k) => set.add(k)));
  return Array.from(set).slice(0, maxCols);
};

const tryFormatCurrency = (val) => {
  if (val == null) return null;
  if (typeof val === "number")
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: "USD",
    }).format(val);
  if (typeof val === "string") {
    const num = Number(val.replace(/[^0-9.-]/g, ""));
    if (Number.isFinite(num))
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: "USD",
      }).format(num);
  }
  return null;
};

const tryFormatDate = (val) => {
  if (!val) return null;
  const d = new Date(val);
  return isNaN(d.getTime()) ? null : d.toLocaleDateString();
};

const normalize = (responseData) => {
  if (!responseData) return { meta: {}, sections: [], topHighlights: {} };

  const meta = {
    filename: firstOf(responseData, [
      "file_metadata.tracevault_filename",
      "file_name",
      "name",
    ]),
    file_tags:
      firstOf(responseData, ["file_metadata.file_tags", "file_tags"], []) || [],
  };

  const sections = [
    {
      title: "Project Overview",
      data: firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.project_overview",
      ]),
    },
    {
      title: "Document Specifics",
      data: firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.document_specifics",
      ]),
    },
    {
      title: "Measurements & Specifications",
      data: firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.measurements_and_specifications",
      ]),
    },
    {
      title: "Compliance & Codes",
      data: firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.compliance_and_codes",
      ]),
    },
    {
      title: "Risks & Flags",
      data: firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.risks_and_flags",
      ]),
    },
    {
      title: "Recommendations",
      data: firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.recommendations",
      ]),
    },
    {
      title: "Billing Information",
      data: firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.billing_information",
        "billing",
      ]),
    },
    {
      title: "Payment Details",
      data: firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.payment_details",
        "payment",
      ]),
    },
  ].filter((s) => s.data && typeof s.data === "object");

  const topHighlightsRaw = {
    DocumentType: firstOf(responseData, [
      "parsed_content.pdf_analysis.analysis.document_specifics.document_type",
      "document_type",
    ]),
    ProjectSite:
      firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.project_overview.project_name",
        "project",
      ]) ||
      firstOf(responseData, [
        "parsed_content.pdf_analysis.analysis.project_overview.site",
        "site",
      ]),
    Date: firstOf(responseData, [
      "parsed_content.pdf_analysis.analysis.document_specifics.invoice_date",
      "parsed_content.pdf_analysis.analysis.document_specifics.date",
      "date",
    ]),
    DueDate: firstOf(responseData, [
      "parsed_content.pdf_analysis.analysis.document_specifics.due_date",
      "due_date",
    ]),
    RefNumber: firstOf(responseData, [
      "parsed_content.pdf_analysis.analysis.document_specifics.invoice_number",
      "parsed_content.pdf_analysis.analysis.document_specifics.reference_number",
      "number",
      "id",
    ]),
    AmountTotal: firstOf(responseData, [
      "parsed_content.pdf_analysis.analysis.payment_details.total",
      "amount.total",
      "totals.total",
    ]),
    AmountDue: firstOf(responseData, [
      "parsed_content.pdf_analysis.analysis.payment_details.amount_due",
      "amount.due",
      "totals.due",
    ]),
    Status: firstOf(responseData, [
      "parsed_content.pdf_analysis.analysis.document_specifics.status",
      "status",
      "state",
    ]),
    Priority: firstOf(responseData, [
      "parsed_content.pdf_analysis.analysis.risks_and_flags.priority",
      "priority",
    ]),
  };

  const topHighlights = {
    DocumentType: topHighlightsRaw.DocumentType,
    ProjectSite: topHighlightsRaw.ProjectSite,
    Date: tryFormatDate(topHighlightsRaw.Date) || topHighlightsRaw.Date,
    DueDate:
      tryFormatDate(topHighlightsRaw.DueDate) || topHighlightsRaw.DueDate,
    RefNumber: topHighlightsRaw.RefNumber,
    AmountTotal:
      tryFormatCurrency(topHighlightsRaw.AmountTotal) ||
      topHighlightsRaw.AmountTotal,
    AmountDue:
      tryFormatCurrency(topHighlightsRaw.AmountDue) ||
      topHighlightsRaw.AmountDue,
    Status: topHighlightsRaw.Status,
    Priority: topHighlightsRaw.Priority,
  };

  return { meta, sections, topHighlights };
};

/* ===================== Status / Badge ===================== */
const statusStyle = (val) => {
  const s = String(val || "")
    .toLowerCase()
    .replace(/\s+/g, "_");
  const map = {
    approved: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    completed: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    paid: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",

    in_progress: "bg-sky-500/15 text-sky-300 border-sky-400/30",
    processing: "bg-sky-500/15 text-sky-300 border-sky-400/30",

    pending: "bg-amber-500/15 text-amber-300 border-amber-400/30",
    due: "bg-amber-500/15 text-amber-300 border-amber-400/30",

    overdue: "bg-rose-500/15 text-rose-300 border-rose-400/30",
    failed: "bg-rose-500/15 text-rose-300 border-rose-400/30",
    rejected: "bg-rose-500/15 text-rose-300 border-rose-400/30",

    draft: "bg-slate-500/15 text-slate-300 border-slate-400/30",
    open: "bg-slate-500/15 text-slate-300 border-slate-400/30",
  };
  return map[s] || "bg-slate-500/15 text-slate-300 border-slate-400/30";
};

const Badge = ({ children }) => (
  <span
    className={`px-2 py-1 rounded-lg text-[11px] border ${statusStyle(
      children
    )}`}
  >
    {String(children)}
  </span>
);

/* ===================== Graphs (SVG, no deps) ===================== */
const Sparkline = ({
  data = [],
  width = 220,
  height = 56,
  strokeWidth = 2,
}) => {
  if (!isNumericArray(data)) return null;
  const n = data.length;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / Math.max(1, n - 1);

  const points = data
    .map((v, i) => {
      const x = i * step;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  const area = `M0,${height} L${points} L${width},${height} Z`;

  return (
    <svg width={width} height={height} className="overflow-visible">
      <path d={area} fill="rgba(56,189,248,0.15)" />
      <polyline
        points={points}
        fill="none"
        stroke="rgba(56,189,248,0.9)"
        strokeWidth={strokeWidth}
      />
    </svg>
  );
};

const MiniBars = ({ values = [], width = 220, height = 16, gap = 2 }) => {
  if (!isNumericArray(values)) return null;
  const n = values.length;
  const max = Math.max(...values) || 1;
  const barW = Math.max(2, (width - gap * (n - 1)) / n);

  return (
    <svg width={width} height={height}>
      {values.map((v, i) => {
        const h = (v / max) * (height - 4);
        const x = i * (barW + gap);
        const y = height - h;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={barW}
            height={h}
            rx="3"
            className="fill-cyan-300/70"
          />
        );
      })}
    </svg>
  );
};

/* ===================== UI building blocks ===================== */
const Pill = ({ children }) => (
  <span className="text-[11px] pt-1 ">
    {children}
  </span>
);

const IconTile = ({ children }) => (
  <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-sky-300">
    {children ?? "ℹ️"}
  </div>
);

const InfoBox = ({ label, value, icon }) => {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="flex items-start gap-3 p-3 rounded-2xl border border-white/10 bg-white/5">
      <IconTile>{icon}</IconTile>
      <div className="flex-1 min-w-0">
        <div className=" leading-3 mb-3 text-[10px] tracking-[0.14em] text-white/60 uppercase">
          {label}
        </div>
        <div className="text-[14px] text-white font-medium break-words whitespace-normal">
          {String(value)}
        </div>
      </div>
      {/* <Copy value={value} /> */}
    </div>
  );
};

const Copy = ({ value }) => {
  const onCopy = useCallback(() => {
    if (value == null) return;
    navigator.clipboard?.writeText(String(value)).catch(() => {});
  }, [value]);
  if (value == null || value === "") return null;
  return (
    <button
      onClick={onCopy}
      className="text-[11px] px-2 py-1 rounded-md border border-white/10 bg-white/5 dark:text-white/70 hover:text-white/100 hover:bg-white/10"
      title="Copy"
    >
      Copy
    </button>
  );
};

const KeyValueTable = ({ obj }) => {
  if (!obj || typeof obj !== "object") return null;
  const entries = Object.entries(obj).filter(
    ([, v]) => v !== undefined && v !== null && v !== ""
  );
  if (!entries.length) return null;

  return (
    <div className="grid gap-2 grid-cols-1">
      {entries.map(([k, v], i) => {
        // If it's the last item AND the count is odd, span full width
        const isLastSingle =
          entries.length % 2 === 1 && i === entries.length - 1;
        return (
          <div
            key={k}
            className={`rounded-xl border border-white/10 bg-white/5 p-3 min-w-0 ${
              isLastSingle ? "sm:col-span-2" : ""
            }`}
          >
            <div className="text-[11px] tracking-[0.14em] text-white/60 uppercase mb-3 break-words">
              {k.replace(/[ _-]+/g, " ")}
            </div>
            <div className="text-[13px] text-white leading-snug break-words whitespace-normal">
              <RenderValue value={v} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

const DataTable = ({ rows }) => {
  if (!isArrayOfObjects(rows)) return null;
  const columns = toColumns(rows);
  if (!columns.length) return null;

  // Card grid that wraps at a minimum width — avoids horizontal scroll in tight spaces
  return (
    <div
      className="grid gap-2"
      style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}
    >
      {rows.map((r, i) => (
        <div
          key={i}
          className="rounded-xl border border-white/10 bg-white/5 p-3 min-w-0"
        >
          {columns.map((c) => (
            <div key={c} className="mb-1 last:mb-0 ">
              <div className="text-[10px] tracking-[0.14em] mb-2 text-white/60 uppercase">
                {c.replaceAll("_", " ")}
              </div>
              <div className="text-[13px] text-white break-words whitespace-normal">
                <RenderValue value={r?.[c]} />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

/* ===================== Recursive renderers ===================== */
const Chip = ({ children }) => (
  <span className="px-2 py-1 rounded-lg bg-[#0e1622] text-[#c9d6ea] text-[12px] border border-[#273348]">
    {children}
  </span>
);

const RenderValue = ({ value }) => {
  if (value === null || value === undefined)
    return <span className="text-white/50">—</span>;

  // Graphs for numeric arrays
  if (isNumericArray(value)) {
    const limited = value.slice(0, 24); // compact
    return (
      <div className="flex flex-col gap-1">
        <Sparkline data={limited} />
        <div className="text-[11px] text-white/60">
          min {Math.min(...limited)} • max {Math.max(...limited)}
        </div>
      </div>
    );
  }

  // Arrays
  if (Array.isArray(value)) {
    if (!value.length) return <span className="text-white/50">[]</span>;

    // Table for array of objects
    if (isArrayOfObjects(value)) {
      const cols = toColumns(value);
      const firstNumericCol = cols.find((c) =>
        value.every((r) => typeof r?.[c] === "number")
      );
      return (
        <div className="space-y-3">
          {firstNumericCol && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-2">
              <div className="text-[11px] uppercase tracking-wider text-white/60 mb-1">
                {firstNumericCol} (bars)
              </div>
              <MiniBars values={value.map((r) => Number(r[firstNumericCol]))} />
            </div>
          )}
          <DataTable rows={value} />
        </div>
      );
    }

    // Chips for array of primitives
    if (isArrayOfPrimitives(value)) {
      return (
        <div className="flex flex-wrap gap-1.5">
          {value.map((v, i) => (
            <Chip key={i}>{String(v)}</Chip>
          ))}
        </div>
      );
    }

    // Mixed array -> render each item
    return (
      <div className="space-y-2">
        {value.map((item, i) => (
          <div
            key={i}
            className="p-2 rounded-lg bg-white/5 border border-white/10"
          >
            <RenderValue value={item} />
          </div>
        ))}
      </div>
    );
  }

  // Primitive
  if (isPrimitive(value))
    return (
      <span className="text-white break-words whitespace-normal">
        {String(value)}
      </span>
    );

  // Object
  const entries = Object.entries(value);
  const primitivePairs = entries.filter(([, v]) => isPrimitive(v)).length;
  const shouldTable =
    entries.length >= 4 || primitivePairs / Math.max(1, entries.length) > 0.6;

  return shouldTable ? (
    <KeyValueTable obj={value} />
  ) : (
    <div className="grid grid-cols-1  lg:grid-cols-1 gap-2">
      {entries.map(([k, v]) => (
        <div
          key={k}
          className="rounded-xl border border-white/10 bg-white/5 p-3"
        >
          <div className="text-[10px] tracking-[0.14em] text-white/60 uppercase mb-1 break-words">
            {k.replaceAll("_", " ")}
          </div>
          <div className="text-[13px] text-white leading-snug break-words whitespace-normal">
            <RenderValue value={v} />
          </div>
        </div>
      ))}
    </div>
  );
};

const Section = ({ title, children, aside }) => (
  <section className="space-y-2">
    <div className="flex items-center justify-between gap-2">
      <h3 className="text-white/90 font-semibold">{title}</h3>
      {aside}
    </div>
    <div className=" py-3 overflow-hidden">{children}</div>
  </section>
);

/* ===================== Buttons / Inputs ===================== */
const Button = ({ children, onClick, variant = "ghost", disabled, title }) => {
  const base =
    "px-3 py-1.5 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-sky-500/40 disabled:opacity-50";
  const styles = {
    ghost: "text-[#5CA9FF] hover:bg-white/5 border border-transparent",
    outline: "text-white border border-white/15 hover:bg-white/5",
    primary: "text-slate-900 bg-[#5CA9FF] hover:brightness-110",
  };
  return (
    <button
      title={title}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </button>
  );
};

const TextInput = ({ value, onChange, placeholder, className, suffix }) => (
  <div className={`relative ${className || ""}`}>
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="border border-[#5CA9FF] bg-[#1B2430] outline-none rounded-[6px] px-2 py-2 pr-8 text-white text-[12px] w-full"
    />
    {suffix && (
      <div className="absolute right-2 top-1/2 -translate-y-1/2 text-white text-[12px] select-none">
        {suffix}
      </div>
    )}
  </div>
);

/* ===================== Main Component ===================== */
const InitialParseData = ({ responseData, isLoading = false, onReupload }) => {
  const [rename, setRename] = useState(false);
  const [reTag, setReTag] = useState(false);
  const [fileNameWithoutExtension, setFileNameWithoutExtension] =
    useState("blueprint");
  const [tags, setTags] = useState("Project, Draft");
  const [fileExtension, setFileExtension] = useState("");
  const [updatingTags, setUpdatingTags] = useState(false);
  const dispatch = useDispatch();
  const { id } = useParams();

  const { meta, sections, topHighlights } = useMemo(
    () => normalize(responseData),
    [responseData]
  );

  useEffect(() => {
    const originalFileName = meta?.filename || "blueprint.json";
    const lastDotIndex = originalFileName.lastIndexOf(".");
    if (lastDotIndex !== -1) {
      setFileNameWithoutExtension(originalFileName.substring(0, lastDotIndex));
      setFileExtension(originalFileName.substring(lastDotIndex));
    } else {
      setFileNameWithoutExtension(originalFileName);
      setFileExtension("");
    }

    const incomingTags =
      Array.isArray(meta?.file_tags) && meta.file_tags.length > 0
        ? meta.file_tags.join(", ")
        : "Project, Draft";
    setTags(incomingTags);
  }, [meta]);

  const updateTags = useCallback(async () => {
    try {
      setUpdatingTags(true);
      const tagArray = tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const updatedFileName = fileNameWithoutExtension + fileExtension;
      const response = await httpRequest.patch(UPDATE_FILE(id ?? ""), {
        file_tags: tagArray,
        filename: updatedFileName,
      });
      if (response.status === 200) {
        dispatch(
          renameFile({
            file_id: response.data.file_id,
            filename: response?.data?.update_data?.filename || "",
            file_tags: response?.data?.update_data?.file_tags || [],
          })
        );
        setReTag(false);
        setRename(false);
      }
    } catch (error) {
      console.error("Error updating tags and filename:", error);
    } finally {
      setUpdatingTags(false);
    }
  }, [dispatch, fileExtension, fileNameWithoutExtension, id, tags]);

  const tagList = tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const truncateFileName = (name, maxLength = 20) => {
    if (!name) return "";

    const dotIndex = name.lastIndexOf(".");
    const extension = dotIndex !== -1 ? name.slice(dotIndex) : "";
    const fileNameWithoutExtension =
      dotIndex !== -1 ? name.slice(0, dotIndex) : name;

    // If filename is short, no need to truncate
    if (fileNameWithoutExtension.length <= maxLength) {
      return fileNameWithoutExtension + extension;
    }

    // Take half, add ellipsis, keep extension
    const halfLength = Math.floor(maxLength / 2);
    return fileNameWithoutExtension.slice(0, halfLength) + "..." + extension;
  };

  /* ===================== Render ===================== */
  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <header className="flex items-center justify-between flex-col md:flex-row gap-3">
        <div className="flex items-start gap-3 w-full md:w-auto">
          <div className="mt-0.5">
            <CiFileOn size={32} className="text-[#4a8ea3]" />
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            {rename ? (
              <div className="flex items-center gap-2 w-full ">
                <TextInput
                  value={fileNameWithoutExtension}
                  onChange={(e) => setFileNameWithoutExtension(e.target.value)}
                  className="w-full"
                  suffix={fileExtension}
                />
                {/* <Button
                  onClick={updateTags}
                  disabled={updatingTags}
                  variant="primary"
                  title="Save name"
                >
                  {updatingTags ? "Saving…" : "Save"}
                </Button> */}
                <div
                  onClick={() => setRename(false)}
                 
                >
                  <RxCross2 />
                </div>
              </div>
            ) : (
              <p
                className="dark:text-white text-[15px] font-semibold max-w-[70vw] sm:max-w-[420px] truncate"
                title={fileNameWithoutExtension + fileExtension}
              >
                {truncateFileName(fileNameWithoutExtension + fileExtension, 30)}
              </p>
            )}

            {reTag ? (
              <div className="flex items-center gap-2 w-full ">
                <TextInput
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full"
                />
                {/* <Button
                  onClick={updateTags}
                  disabled={updatingTags}
                  variant="primary"
                  title="Save tags"
                >
                  {updatingTags ? "Saving…" : "Save"}
                </Button> */}
                <div
                  onClick={() => setReTag(false)}
                  // variant="outline"
                  // title="Cancel tag edit"
                >
                  <RxCross2 />
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5 items-center">
                {topHighlights.Status && <Badge>{topHighlights.Status}</Badge>}
                {topHighlights.Priority && (
                  <Badge>{topHighlights.Priority}</Badge>
                )}
                {tagList.length ? (
                  tagList.map((t) => <Pill key={t}>{t}</Pill>)
                ) : (
                  <span className="text-[#8a93a5] text-[12px]">No tags</span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 items-center text-xs font-medium text-[#5CA9FF]">
          <Button onClick={onReupload} title="Reupload the file">
            Reupload
          </Button>
          <span className="border-l border-[#666a70] h-4" />
          <Button
            onClick={() => (rename ? updateTags() : setRename(true))}
            disabled={updatingTags}
            title="Rename file"
          >
            {rename ? (updatingTags ? "Updating…" : "Done") : "Rename"}
          </Button>
          <span className="border-l border-[#666a70] h-4" />
          <Button
            onClick={() => (reTag ? updateTags() : setReTag(true))}
            disabled={updatingTags}
            title="Edit tags"
          >
            {reTag ? (updatingTags ? "Updating…" : "Done") : "Edit Tag"}
          </Button>
        </div>
      </header>

      {/* Highlight cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3">
        <InfoBox label="Document Type" value={topHighlights.DocumentType} />
        <InfoBox label="Project / Site" value={topHighlights.ProjectSite} />
        <InfoBox label="Reference / Number" value={topHighlights.RefNumber} />
      </div>

      {(topHighlights.AmountTotal || topHighlights.AmountDue) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="text-[10px] tracking-[0.14em] text-white/60 uppercase mb-1">
              Amount (Total)
            </div>
            <div className="text-white text-lg font-semibold">
              {topHighlights.AmountTotal ?? "—"}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="text-[10px] tracking-[0.14em] text-white/60 uppercase mb-1">
              Amount (Due)
            </div>
            <div className="text-white text-lg font-semibold">
              {topHighlights.AmountDue ?? "—"}
            </div>
          </div>
        </div>
      )}

      {(topHighlights.Date || topHighlights.DueDate) && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {topHighlights.Date && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="text-[10px] tracking-[0.14em] text-white/60 uppercase mb-1">
                Date
              </div>
              <div className="text-white text-sm">{topHighlights.Date}</div>
            </div>
          )}
          {topHighlights.DueDate && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="text-[10px] tracking-[0.14em] text-white/60 uppercase mb-1">
                Due Date
              </div>
              <div className="text-white text-sm">{topHighlights.DueDate}</div>
            </div>
          )}
        </div>
      )}

      {/* Auto sections */}
      <div className="space-y-4">
        {sections.map((sec) => (
          <Section key={sec.title} title={sec.title}>
            <RenderValue value={sec.data} />
          </Section>
        ))}
      </div>

      {/* Fallback */}
      {!sections.length && responseData && (
        <Section title="Details">
          <RenderValue value={responseData} />
        </Section>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-2xl bg-white/5 border border-white/10"
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !responseData && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-white/70">
          <div className="mb-1 text-white font-medium">No data to show</div>
          <div className="text-sm">
            Upload a document to see the parsed overview here.
          </div>
        </div>
      )}
    </div>
  );
};

export default InitialParseData;
