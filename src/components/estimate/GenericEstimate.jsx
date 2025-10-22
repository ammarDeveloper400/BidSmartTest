/* eslint-disable no-unused-vars */
/* GenericJsonViewerPro.jsx */
import React, { useMemo, useState } from "react";

/* ===================== Utilities ===================== */
const isPrimitive = (v) =>
  v === null || ["string", "number", "boolean"].includes(typeof v);

const isDateLike = (v) =>
  typeof v === "string" &&
  /\d{4}-\d{2}-\d{2}([ T]\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})?)?/.test(
    v
  );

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

// const copyToClipboard = async (text) => {
//   try {
//     await navigator.clipboard.writeText(text);
//     return true;
//   } catch {
//     return false;
//   }
// };

/* Empty detection */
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

/* Clean object recursively (remove empty fields) */
const cleanData = (input) => {
  if (Array.isArray(input)) {
    const arr = input.map((v) => cleanData(v)).filter((v) => !isEmptyValue(v));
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

/* ===================== UI Atoms ===================== */
const Card = ({ children, className = "" }) => (
  <div
    className={classNames(
      "rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur py-2 px-3  shadow-sm",
      className
    )}
  >
    {children}
  </div>
);

const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-md border border-gray-300 dark:border-white/10 py-2 px-3 text-xs text-gray-700 dark:text-neutral-200 bg-gray-50 dark:bg-white/5">
    {children}
  </span>
);

const BoolBadge = ({ value }) => (
  <span
    className={classNames(
      "text-xs px-2 py-0.5 rounded-full border",
      value
        ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
        : "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800"
    )}
  >
    {String(value)}
  </span>
);

/* ===================== Renderers ===================== */
// const CopyButton = ({ payload, compact }) => {
//   const [label, setLabel] = useState("Copy");
//   return (
//     <button
//       onClick={async () => {
//         const ok = await copyToClipboard(
//           typeof payload === "string" ? payload : JSON.stringify(payload, null, 2)
//         );
//         setLabel(ok ? "Copied!" : "Failed");
//         setTimeout(() => setLabel("Copy"), 900);
//       }}
//       className={classNames(
//         "text-xs ml-2 px-2 py-1 rounded-md border border-gray-300 dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800",
//         compact && "ml-1"
//       )}
//       title="Copy value"
//     >
//       {label}
//     </button>
//   );
// };

const InlineKV = ({ k, v }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-start border-b border-gray-300 dark:border-white/10 pb-2 last:border-0 last:pb-0">
    <div className="text-[11px] tracking-wide uppercase text-gray-500 dark:text-neutral-400 break-words">
      {titleize(k)}
    </div>
    <div className="sm:col-span-2 text-[14px] text-gray-900 dark:text-neutral-100 break-words">
      <RenderValue value={v} k={k} />
    </div>
  </div>
);

const ArrayOfPrimitives = ({ arr }) => (
  <div className="flex flex-wrap gap-2">
    {arr.map((item, idx) => (
      <Chip key={idx}>{String(item)}</Chip>
    ))}
  </div>
);

const TableFromObjects = ({ rows }) => {
  const rawCols = useMemo(() => {
    const s = new Set();
    rows.forEach((r) => Object.keys(r || {}).forEach((k) => s.add(k)));
    return Array.from(s);
  }, [rows]);

  const columns = useMemo(() => {
    return rawCols.filter((c) => rows.some((r) => !isEmptyValue(r?.[c])));
  }, [rawCols, rows]);

  if (!columns.length) return null;

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10 dark:border-white/10">
      <table className="sm:min-w-full w-[600px] text-sm">
        <thead className="bg-gray-50/70 dark:bg-white/5">
          <tr className="text-left border-b border-gray-200 dark:border-white/10">
            {columns.map((c) => (
              <th
                key={c}
                className="px-3 py-2 font-semibold text-gray-700 dark:text-neutral-200"
              >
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
                "border-b border-gray-100 dark:border-white/10 whitespace-nowrap ",
                i % 2 === 1 ? "bg-gray-50/40 dark:bg-white/5" : ""
              )}
            >
              {columns.map((c) => (
                <td key={c} className="px-3 align-top py-4">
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

const RenderArray = ({ arr, parentKey }) => {
  if (arr.length === 0) return null;
  const allPrim = arr.every(isPrimitive);
  if (allPrim) return <ArrayOfPrimitives arr={arr} />;

  const allObj = arr.every(
    (v) => v && typeof v === "object" && !Array.isArray(v)
  );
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
    return (
      <span className="tabular-nums">{formatMaybeCurrency(value, k)}</span>
    );
  }

  if (t === "string") {
    if (value.trim() === "") return null;
    if (isDateLike(value)) {
      const d = new Date(value);
      const nice = isNaN(d.getTime())
        ? value
        : d.toLocaleString(undefined, { hour12: false });
      return <span>{nice}</span>;
    }
    return <span>{value}</span>;
  }

  if (Array.isArray(value)) {
    const cleaned = value.filter((v) => !isEmptyValue(v));
    if (!cleaned.length) return null;
    return <RenderArray arr={cleaned} parentKey={k} />;
  }

  if (t === "object") {
    const entries = Object.entries(value || {}).filter(
      ([, v]) => !isEmptyValue(v)
    );
    if (!entries.length) return null;
    return <KeyValueGrid obj={Object.fromEntries(entries)} />;
  }

  return <span>{String(value)}</span>;
};

const KeyValueGrid = ({ obj }) => {
  if (!obj || typeof obj !== "object") return null;
  const entries = Object.entries(obj).filter(([, v]) => !isEmptyValue(v));
  if (!entries.length) return null;

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {entries.map(([k, v]) => (
        <Card key={k} className="min-w-0">
          <div className="text-[11px] tracking-wide uppercase text-gray-500 dark:text-neutral-400 mb-2">
            {titleize(k)}
          </div>
          <div className="text-[14px] text-gray-900 dark:text-neutral-100">
            <RenderValue value={v} k={k} />
          </div>
        </Card>
      ))}
    </div>
  );
};

/* Collapsible Section */
const Section = ({ title, children, openAll }) => {
  const [open, setOpen] = useState(true);
  React.useEffect(() => {
    if (openAll !== null && openAll !== undefined) setOpen(openAll);
  }, [openAll]);

  return (
    <div className="border border-gray-200 dark:border-white/10 rounded-2xl bg-white/70 dark:bg-white/5 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <span className="font-semibold text-gray-900 dark:text-white">
          {title}
        </span>
        <svg
          className={classNames(
            "h-5 w-5 transition-transform",
            open ? "rotate-180" : "rotate-0"
          )}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.177l3.71-3.946a.75.75 0 111.1 1.02l-4.24 4.51a.75.75 0 01-1.1 0l-4.24-4.51a.75.75 0 01.02-1.06z" />
        </svg>
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
};

/* ===================== Main Component ===================== */
export default function GenericEstimate({ data, title = "Estimate" }) {
  const [openAll, setOpenAll] = useState(true);

  const cleaned = useMemo(() => cleanData(data || {}), [data]);

  const [simpleEntries, complexEntries] = useMemo(() => {
    const entries = Object.entries(cleaned || {});
    const simples = [];
    const complex = [];
    for (const [k, v] of entries) {
      if (isPrimitive(v) && !isEmptyValue(v)) {
        simples.push([k, v]);
      } else if (!isEmptyValue(v)) {
        complex.push([k, v]);
      }
    }
    return [simples, complex];
  }, [cleaned]);

  const summaryChips = useMemo(() => {
    const pick = (key) => cleaned?.[key];
    const candidates = [
      ["project_id", pick("project_id")],
      ["city", pick("city")],
      ["permit_type", pick("permit_type")],
      ["project_subtype", pick("project_subtype")],
      ["confidence", pick("confidence_score_overall")],
      // ["agent", pick("agent_name")],
      ["timestamp", pick("data_timestamp")],
    ].filter(([, v]) => !isEmptyValue(v));
    return candidates.slice(0, 6);
  }, [cleaned]);

  return (
    <div className="w-full mx-auto max-w-6xl">
      {/* Header */}
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          {title}
        </h2>
      </div>

      {/* Summary chips */}
      {summaryChips.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {summaryChips.map(([k, v]) => (
            <Chip key={k}>
              <span className="font-medium mr-1">{titleize(k)}:</span>
              <span>
                {typeof v === "string" && isDateLike(v)
                  ? new Date(v).toLocaleString(undefined, { hour12: false })
                  : String(v)}
              </span>
            </Chip>
          ))}
        </div>
      )}

      <div className="grid gap-2">
        {/* Overview */}
        {simpleEntries.length > 0 && (
          <Section title="Overview" openAll={openAll}>
            <div className="grid gap-3">
              {simpleEntries.map(([k, v]) => (
                <InlineKV key={k} k={k} v={v} />
              ))}
            </div>
          </Section>
        )}

        {/* Complex sections */}
        {complexEntries.map(([k, v]) => (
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
