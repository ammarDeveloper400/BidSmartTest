/* GenericJsonViewerLuxe.jsx */
import React, { useMemo, useState, useEffect } from "react";

/* ===================== Utilities ===================== */
const isPrimitive = (v) =>
  v === null || ["string", "number", "boolean"].includes(typeof v);

const isDateLike = (v) =>
  typeof v === "string" &&
  /\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})?)?/.test(v);

const titleize = (s) =>
  String(s || "")
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());

const classNames = (...arr) => arr.filter(Boolean).join(" ");

const formatNumber = (n) => {
  if (typeof n !== "number" || !isFinite(n)) return String(n);
  return new Intl.NumberFormat().format(n);
};

const formatMaybeCurrency = (n, key = "") => {
  if (typeof n !== "number" || !isFinite(n)) return String(n);
  const moneyLike =
    /(^|_)(amount|price|cost|value|valuation|total|estimate|estimated|fee|budget|median|mean|max|min)($|_)/i.test(
      key
    );
  if (moneyLike) {
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(n);
    } catch {
      return `$${formatNumber(n)}`;
    }
  }
  return formatNumber(n);
};

const isEmptyValue = (v) => {
  if (v === null || v === undefined) return true;
  if (typeof v === "string") return v.trim() === "";
  if (Array.isArray(v)) return v.length === 0 || v.every(isEmptyValue);
  if (typeof v === "object") {
    const keys = Object.keys(v || {});
    if (!keys.length) return true;
    return keys.every((k) => isEmptyValue(v[k]));
  }
  return false;
};

const cleanData = (input) => {
  if (Array.isArray(input)) {
    const arr = input.map(cleanData).filter((v) => !isEmptyValue(v));
    return arr;
  }
  if (input && typeof input === "object") {
    const out = {};
    Object.entries(input).forEach(([k, v]) => {
      const cleaned = cleanData(v);
      if (!isEmptyValue(cleaned)) out[k] = cleaned;
    });
    return out;
  }
  return input;
};

const copy = async (payload) => {
  try {
    await navigator.clipboard.writeText(
      typeof payload === "string" ? payload : JSON.stringify(payload, null, 2)
    );
    return true;
  } catch {
    return false;
  }
};

/* ===================== Atoms (Shiny/Glass) ===================== */
const Card = ({ children, className = "" }) => (
  <div className={classNames("glass rounded-2xl p-4 shiny gradient-ring", className)}>
    {children}
  </div>
);

const ToolBtn = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="h-9 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-neutral-900/60 px-3 text-xs hover:bg-white/90 dark:hover:bg-neutral-900/80 transition"
  >
    {children}
  </button>
);

/* Professional badges */
const Badge = ({ tone = "slate", children, dotColor }) => {
  const toneClass =
    tone === "green"
      ? "badge badge-green"
      : tone === "red"
      ? "badge badge-red"
      : tone === "amber"
      ? "badge badge-amber"
      : "badge badge-slate";

  return (
    <span className={toneClass}>
      {dotColor && <span className="dot" style={{ backgroundColor: dotColor }} />}
      {children}
    </span>
  );
};

const BoolBadge = ({ value }) => (
  <Badge tone={value ? "green" : "red"} dotColor={value ? "#10b981" : "#f43f5e"}>
    {String(value)}
  </Badge>
);

const PillChips = ({ items }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((it, i) => (
      <Badge key={i} tone="slate">{String(it)}</Badge>
    ))}
  </div>
);

const CopyButton = ({ payload }) => {
  const [label, setLabel] = useState("Copy");
  return (
    <button
      onClick={async () => {
        const ok = await copy(payload);
        setLabel(ok ? "Copied!" : "Failed");
        setTimeout(() => setLabel("Copy"), 900);
      }}
      className="ml-2 text-[11px] rounded-md px-2 py-1 border border-black/10 dark:border-white/10 bg-white/60 dark:bg-neutral-900/60 hover:bg-white/80 dark:hover:bg-neutral-900/80"
      title="Copy"
    >
      {label}
    </button>
  );
};

/* ===================== Renderers ===================== */
const InlineKV = ({ k, v }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-start">
    <div className="text-[11px] tracking-wide uppercase text-slate-600 dark:text-slate-300 break-words">
      {titleize(k)}
    </div>
    <div className="sm:col-span-2 text-[14px] text-slate-900 dark:text-slate-100 break-words">
      <RenderValue value={v} k={k} />
    </div>
  </div>
);

const TableFromObjects = ({ rows }) => {
  const rawCols = useMemo(() => {
    const s = new Set();
    rows.forEach((r) => Object.keys(r || {}).forEach((k) => s.add(k)));
    return Array.from(s);
  }, [rows]);

  const columns = useMemo(
    () => rawCols.filter((c) => rows.some((r) => !isEmptyValue(r?.[c]))),
    [rawCols, rows]
  );

  if (!columns.length) return null;

  return (
    <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 shiny">
      <table className="min-w-full text-sm">
        <thead className="bg-white/70 dark:bg-neutral-900/60">
          <tr className="text-left border-b border-black/10 dark:border-white/10">
            {columns.map((c) => (
              <th key={c} className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                {titleize(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              className={classNames(
                "border-b border-black/5 dark:border-white/5",
                i % 2 === 1 ? "bg-black/[0.02] dark:bg-white/[0.02]" : ""
              )}
            >
              {columns.map((c) => (
                <td key={c} className="px-3 py-2 align-top">
                  <RenderValue value={r?.[c]} k={c} compact />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const KeyValueGrid = ({ obj }) => {
  const entries = Object.entries(obj).filter(([, v]) => !isEmptyValue(v));
  if (!entries.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {entries.map(([k, v]) => (
        <Card key={k} className="min-w-0">
          <div className="text-[11px] tracking-wide uppercase text-slate-600 dark:text-slate-300 mb-2">
            {titleize(k)}
          </div>
          <div className="text-[14px] text-slate-900 dark:text-slate-100">
            <RenderValue value={v} k={k} />
          </div>
        </Card>
      ))}
    </div>
  );
};

const RenderArray = ({ arr, parentKey }) => {
  if (arr.length === 0) return null;
  const allPrim = arr.every(isPrimitive);
  if (allPrim) return <PillChips items={arr} />;
  const allObj = arr.every((v) => v && typeof v === "object" && !Array.isArray(v));
  if (allObj) return <TableFromObjects rows={arr} />;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {arr.map((v, idx) => (
        <Card key={idx}>
          <RenderValue value={v} k={`${parentKey}_${idx}`} />
        </Card>
      ))}
    </div>
  );
};

const RenderValue = ({ value, k = "", compact = false }) => {
  if (value === null || value === undefined) return null;
  const t = typeof value;

  if (t === "boolean") return <BoolBadge value={value} />;

  if (t === "number") {
    return <span className="tabular-nums">{formatMaybeCurrency(value, k)}</span>;
  }

  if (t === "string") {
    if (value.trim() === "") return null;
    if (isDateLike(value)) {
      const d = new Date(value);
      const nice = isNaN(d.getTime())
        ? value
        : d.toLocaleString(undefined, { hour12: false });
      return (
        <span>
          {nice}
          {!compact && <CopyButton payload={value} />}
        </span>
      );
    }
    return (
      <span>
        {value}
        {!compact && <CopyButton payload={value} />}
      </span>
    );
  }

  if (Array.isArray(value)) {
    const cleaned = value.filter((v) => !isEmptyValue(v));
    if (!cleaned.length) return null;
    return <RenderArray arr={cleaned} parentKey={k} />;
  }

  if (t === "object") {
    const entries = Object.entries(value || {}).filter(([, v]) => !isEmptyValue(v));
    if (!entries.length) return null;
    return <KeyValueGrid obj={Object.fromEntries(entries)} />;
  }

  return <span>{String(value)}</span>;
};

/* ===================== Section ===================== */
const Section = ({ title, children, openAll }) => {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    if (openAll === true || openAll === false) setOpen(openAll);
  }, [openAll]);

  return (
    <div className="rounded-2xl gradient-ring">
      <div className="glass rounded-2xl shiny">
        <button
          onClick={() => setOpen((o) => !o)}
          className="w-full flex items-center justify-between px-4 py-3 text-left"
        >
          <span className="font-semibold text-slate-900 dark:text-white">{title}</span>
          <svg
            className={classNames("h-5 w-5 transition-transform", open ? "rotate-180" : "rotate-0")}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.177l3.71-3.946a.75.75 0 111.1 1.02l-4.24 4.51a.75.75 0 01-1.1 0l-4.24-4.51a.75.75 0 01.02-1.06z" />
          </svg>
        </button>
        {open && <div className="px-4 pb-4">{children}</div>}
      </div>
    </div>
  );
};

/* ===================== Main ===================== */
export default function GenericEstimate({ data, title = "Response" }) {
  const [query, setQuery] = useState("");
  const [openAll, setOpenAll] = useState(true);

  const cleaned = useMemo(() => cleanData(data || {}), [data]);

  const [simpleEntries, complexEntries] = useMemo(() => {
    const entries = Object.entries(cleaned || {});
    const simples = [];
    const complex = [];
    for (const [k, v] of entries) {
      if (isPrimitive(v) && !isEmptyValue(v)) simples.push([k, v]);
      else if (!isEmptyValue(v)) complex.push([k, v]);
    }
    return [simples, complex];
  }, [cleaned]);

  const passesQuery = (k, v) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Recursively search for a value in an object or array.
 * @param {any} val - The value to search.
 * @param {string} q - The query to search for.
 * @returns {boolean} True if the query is found in the value, false otherwise.
/*******  14fbeb23-7682-4589-99fb-8a9dfc757aa4  *******/
    const scan = (val) => {
      if (val === null || val === undefined) return false;
      if (["string", "number", "boolean"].includes(typeof val))
        return String(val).toLowerCase().includes(q);
      if (Array.isArray(val)) return val.some(scan);
      if (typeof val === "object")
        return Object.entries(val).some(([ik, iv]) => scan(ik) || scan(iv));
      return false;
    };
    return String(k).toLowerCase().includes(q) || scan(v);
  };

  const filteredSimples = simpleEntries.filter(([k, v]) => passesQuery(k, v));
  const filteredComplex = complexEntries.filter(([k, v]) => passesQuery(k, v));

  // Nice top-line badges if present
  const topBadges = [
    ["Project Id", cleaned?.project_id, "slate"],
    ["City", cleaned?.city, "slate"],
    ["Permit", cleaned?.permit_type, "amber"],
    ["Subtype", cleaned?.project_subtype, "slate"],
    ["Confidence", cleaned?.confidence_score_overall, "green"],
    ["Agent", cleaned?.agent_name, "slate"],
  ].filter(([, v]) => !isEmptyValue(v));

  return (
    <div className="w-full mx-auto max-w-6xl space-y-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
        <div className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search keys & values…"
            className="h-9 w-full md:w-64 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-neutral-900/60 px-3 text-sm outline-none focus:ring-2 ring-black/10 dark:ring-white/10"
          />
          <ToolBtn onClick={() => setOpenAll(true)}>Expand all</ToolBtn>
          <ToolBtn onClick={() => setOpenAll(false)}>Collapse all</ToolBtn>
          <ToolBtn onClick={() => copy(cleaned)}>Copy JSON</ToolBtn>
        </div>
      </div>

      {/* Luxe summary badges */}
      {topBadges.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {topBadges.map(([label, val, tone]) => (
            <Badge key={label} tone={tone} dotColor={tone === "green" ? "#10b981" : tone === "amber" ? "#f59e0b" : "#64748b"}>
              <span className="font-medium">{label}:</span>
              <span className="ml-1">
                {typeof val === "string" && isDateLike(val)
                  ? new Date(val).toLocaleString(undefined, { hour12: false })
                  : String(val)}
              </span>
            </Badge>
          ))}
        </div>
      )}

      <div className="grid gap-4">
        {/* Overview */}
        {filteredSimples.length > 0 && (
          <Section title="Overview" openAll={openAll}>
            <div className="grid gap-3">
              {filteredSimples.map(([k, v]) => (
                <InlineKV key={k} k={k} v={v} />
              ))}
            </div>
          </Section>
        )}

        {/* Other sections in original order */}
        {filteredComplex.map(([k, v]) => (
          <Section key={k} title={titleize(k)} openAll={openAll}>
            {isPrimitive(v) ? (
              <InlineKV k={k} v={v} />
            ) : Array.isArray(v) ? (
              <RenderArray arr={v} parentKey={k} />
            ) : typeof v === "object" && v ? (
              <KeyValueGrid obj={v} />
            ) : null}
          </Section>
        ))}
      </div>
    </div>
  );
}
