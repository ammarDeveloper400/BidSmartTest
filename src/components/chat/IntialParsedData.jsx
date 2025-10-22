import React, { useMemo, useState, useEffect } from "react";
import { CiFileOn } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";

/* ===================== Pure structure utils (no key names) ===================== */
const isPrimitive = (v) =>
  v === null || ["string", "number", "boolean"].includes(typeof v);
const isArrayOfPrimitives = (arr) =>
  Array.isArray(arr) && arr.every(isPrimitive);
const isNumericArray = (arr) =>
  Array.isArray(arr) &&
  arr.length &&
  arr.every((v) => typeof v === "number" && Number.isFinite(v));
const isArrayOfObjects = (arr) =>
  Array.isArray(arr) &&
  arr.length &&
  arr.every((v) => v && typeof v === "object" && !Array.isArray(v));

const toColumns = (rows, maxCols = 12) => {
  const set = new Set();
  rows.forEach((r) => Object.keys(r || {}).forEach((k) => set.add(k)));
  return Array.from(set).slice(0, maxCols);
};

// Walk entire JSON and return nodes with their JSONPath-ish path
const walk = (node, path = "", out = []) => {
  const type = Array.isArray(node) ? "array" : typeof node;
  out.push({ path, node, type });
  if (Array.isArray(node)) {
    node.forEach((child, i) => walk(child, `${path}[${i}]`, out));
  } else if (node && typeof node === "object") {
    Object.entries(node).forEach(([k, v]) =>
      walk(v, path ? `${path}.${k}` : k, out)
    );
  }
  return out;
};


// Hidden Keys

const HIDDEN_KEYS = ["model_used", "token_usage", "raw_response", "streamable", "total_tokens", "prompt_tokens", "completion_tokens"];


const isEmptyValue = (v) => {
  if (v === null || v === undefined) return true;
  if (typeof v === "string") return v.trim() === "";
  if (typeof v === "number" || typeof v === "boolean") return false;
  if (Array.isArray(v)) return v.every(isEmptyValue);
  if (typeof v === "object") {
    const entries = Object.entries(v).filter(([k]) => !HIDDEN_KEYS.includes(k));
    if (!entries.length) return true;
    return entries.every(([, child]) => isEmptyValue(child));
  }
  return false;
};

// Title from path (purely cosmetic), no semantic assumptions
const titleFromPath = (path) => {
  if (!path) return "Details";
  const clean = path.replace(/\[\d+\]/g, "");
  const parts = clean.split(".").filter(Boolean);
  const raw = parts[parts.length - 1] || parts[0] || "Details";
  return raw.replace(/[_-]+/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
};

// === ORDER-PRESERVING sections (no scoring, no re-sorting) ===
const chooseSections = (data, max = 12) => {
  if (!data || typeof data !== "object")
    return [{ key: "root", title: "Details", data }];

  const nodes = walk(data);

  const isInteresting = (n) => {
    if (!n || typeof n !== "object") return false;
    if (Array.isArray(n)) return n.length > 0;
    const keys = Object.keys(n);
    if (!keys.length) return false;
    const primitiveCount = keys.reduce(
      (acc, k) => (isPrimitive(n[k]) ? acc + 1 : acc),
      0
    );
    const nested = keys.some((k) => n[k] && typeof n[k] === "object");
    return primitiveCount >= 2 || nested;
  };

  // Keep encounter order from walk() (pre-order DFS)
  const candidates = nodes.filter(
    ({ path, node }) => path && isInteresting(node)
  );

  // Deduplicate by excluding descendants if a parent was already chosen,
  // but do NOT re-sort; preserve first-encounter order.
  const chosen = [];
  const taken = new Set();
  for (const sc of candidates) {
    const hasAncestorChosen = [...taken].some(
      (p) => sc.path.startsWith(p + ".") || sc.path.startsWith(p + "[")
    );
    if (hasAncestorChosen) continue;
    taken.add(sc.path);
    chosen.push(sc);
    if (chosen.length >= max) break;
  }

  if (!chosen.length) chosen.push({ path: "", node: data });

  return chosen.map(({ path, node }) => ({
    key: path || "root",
    title: titleFromPath(path || "Details"),
    data: node,
  }));
};

/* ===================== Lightweight UI bits ===================== */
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
      className="border-[#D1D5DB] bg-white border dark:border-[#5CA9FF] dark:bg-[#1B2430] outline-none rounded-[6px] px-2 py-2 pr-8 text-[#111827] dark:text-white text-[12px] w-full"
    />
    {suffix && (
      <div className="absolute right-2 top-1/2 -translate-y-1/2 text-white text-[12px] select-none">
        {suffix}
      </div>
    )}
  </div>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl border dark:border-white/10 dark:bg-white/5 p-3 border-[#E5E7EB] bg-white shadow-sm ${className}`}
  >
    {children}
  </div>
);

const Section = ({ title, children, aside }) => (
  <section className="space-y-2">
    <div className="flex items-center justify-between gap-2">
      <h3 className="text-[#111827] dark:text-white/90 font-semibold">{title}</h3>
      {aside}
    </div>
    <div className="py-3 overflow-hidden">{children}</div>
  </section>
);

/* ===================== Renderers (structure-only) ===================== */
const Sparkline = ({
  data = [],
  width = 220,
  height = 56,
  strokeWidth = 2,
}) => {
  if (!isNumericArray(data)) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / Math.max(1, data.length - 1);
  const points = data
    .map((v, i) => `${i * step},${height - ((v - min) / range) * height}`)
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

const DataTable = ({ rows }) => {
  if (!isArrayOfObjects(rows)) return null;
  const columns = toColumns(rows);
  if (!columns.length) return null;
  return (
    <div
      className="grid gap-2"
      style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}
    >
      {rows.map((r, i) => (
        <Card key={i} className="min-w-0">
          {columns.map((c) => (
            <div key={c} className="mb-1 last:mb-0 ">
              <div className="text-[10px] tracking-[0.14em] mb-2 text-[#6B7280] dark:text-white/60 uppercase">
                {c.replaceAll("_", " ")}
              </div>
              <div className="text-[13px] dark:text-white break-words whitespace-normal">
                <RenderValue value={r?.[c]} />
              </div>
            </div>
          ))}
        </Card>
      ))}
    </div>
  );
};

const KeyValueTable = ({ obj }) => {
  if (!obj || typeof obj !== "object") return null;
  const entries = Object.entries(obj); // preserves insertion order
  if (!entries.length) return null;

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {entries.map(([k, v], i) => {
        const isLastSingle =
          entries.length % 2 === 1 && i === entries.length - 1;
        return (
          <Card
            key={k}
            className={`min-w-0 ${isLastSingle ? "sm:col-span-2" : ""}`}
          >
            <div className="text-[11px] tracking-[0.14em] text-[#6B7280] dark:text-white/60 uppercase mb-3 break-words">
              {k.replace(/[ _-]+/g, " ")}
            </div>
            <div className="text-[13px] text-[#111827] dark:text-white whitespace-normal">
              <RenderValue value={v} />
            </div>
          </Card>
        );
      })}
    </div>
  );
};

const RenderValue = ({ value }) => {
  if (value === null || value === undefined)
    return <span className="text-white/50">—</span>;

  if (isNumericArray(value)) {
    const limited = value.slice(0, 32);
    return (
      <div className="flex flex-col gap-1">
        <Sparkline data={limited} />
        <div className="text-[11px] text-white/60">
          min {Math.min(...limited)} • max {Math.max(...limited)}
        </div>
      </div>
    );
  }

  if (Array.isArray(value)) {
    if (!value.length) return <span className="text-white/50">[]</span>;
    if (isArrayOfObjects(value)) return <DataTable rows={value} />;
    if (isArrayOfPrimitives(value)) {
      return (
        <div className="flex flex-wrap gap-1.5">
          {value.map((v, i) => (
            <Chip key={i}>{String(v)}</Chip>
          ))}
        </div>
      );
    }
    // mixed array: render items in order
    return (
      <div className="space-y-2">
        {value.map((item, i) => (
          <Card key={i}>
            <RenderValue value={item} />
          </Card>
        ))}
      </div>
    );
  }

  if (isPrimitive(value))
    return (
      <span className="dark:text-white break-words whitespace-normal">
        {String(value)}
      </span>
    );

  // object: render keys in insertion order, no sorting
  
  const entries = Object.entries(value)
  .filter(([k]) => !HIDDEN_KEYS.includes(k));

  const primitivePairs = entries.filter(([, v]) => isPrimitive(v)).length;
  const shouldTable =
    entries.length >= 4 || primitivePairs / Math.max(1, entries.length) > 0.6;

  return shouldTable ? (
    <KeyValueTable obj={value} />
  ) : (
    <div className="grid grid-cols-1 gap-2">
      {entries.map(([k, v]) => (
        <Card key={k}>
          <div className="text-[10px] tracking-[0.14em] text-[#6B7280] dark:text-white/60 uppercase mb-1 break-words">
            {k.replaceAll("_", " ")}
          </div>
          <div className="text-[13px] dark:text-white whitespace-normal">
            <RenderValue value={v} />
          </div>
        </Card>
      ))}
    </div>
  );
};

const Chip = ({ children }) => (
  <span className="px-2 py-1 rounded-lg dark:bg-[#0e1622] dark:text-[#c9d6ea] bg-[#F3F4F6] text-[#374151] text-[12px] border border-[#273348]">
    {children}
  </span>
);



/* ===================== Component ===================== */
const InitialParseData = ({
  responseData: data,
  isLoading = false,
  fileName,
  initialFilename = "document",
}) => {
  console.log(fileName)
  const sections = useMemo(() => chooseSections(data), [data]);
  // purely UI-level filename/tags (not inferred from data)
  // const [rename, setRename] = useState(false);
  // const [reTag, setReTag] = useState(false);
  const [fileBase, setFileBase] = useState();
  const [fileExt, setFileExt] = useState("");

  useEffect(() => {
    const name = String(initialFilename || "document");
    const dot = name.lastIndexOf(".");
    if (dot !== -1) {
      setFileBase(name.slice(0, dot));
      setFileExt(name.slice(dot));
    } else {
      setFileBase(name);
      setFileExt("");
    }
  }, [initialFilename]);

const topLevelPrimitives = useMemo(() => {
  if (!data || typeof data !== "object" || Array.isArray(data)) return [];
  return Object.entries(data)
    .filter(([k]) => !HIDDEN_KEYS.includes(k))
    .filter(([, v]) => isPrimitive(v) && !isEmptyValue(v)); // ← skip empty
}, [data]);

  return (
    <div className="flex flex-col gap-4">
      {/* Header (filename/tags fully decoupled from data shape) */}
      <header className="flex items-center justify-between flex-col md:flex-row gap-3">
        <div className="flex  gap-3 items-center w-full md:w-auto">
          <div className="mt-0.5">
            <CiFileOn size={32} className="text-[#4a8ea3]" />
          </div>

          {/* <div className="flex flex-col gap-1"> */}
          <p
            className="dark:text-white text-[14px] md:text-[18px] font-semibold truncate"
            title={fileBase + fileExt}
          >
            {fileName || 'PDF File'}
          </p>
          {/* {rename ? (
              <div className="flex items-center gap-2 w-full ">
                <TextInput
                  value={fileBase}
                  onChange={(e) => setFileBase(e.target.value)}
                  className="w-full"
                  suffix={fileExt}
                />
                <div
                  onClick={() => setRename(false)}
                  className="cursor-pointer text-white/70 hover:text-white"
                >
                  <RxCross2 />
                </div>
              </div>
            ) : (
              <p
                className="dark:text-white text-[15px] font-semibold max-w-[70vw] sm:max-w-[420px] truncate"
                title={fileBase + fileExt}
              >
                {truncate(fileBase + fileExt, 30)}
              </p>
            )} */}

          {/* {reTag ? (
              <div className="flex items-center gap-2 w-full ">
                <TextInput
                  value={tagsStr}
                  onChange={(e) => setTagsStr(e.target.value)}
                  className="w-full"
                />
                <div
                  onClick={() => setReTag(false)}
                  className="cursor-pointer text-white/70 hover:text-white"
                >
                  <RxCross2 />
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5 items-center">
                {tagsStr
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean)
                  .map((t) => (
                    <span key={t} className="text-[11px] pt-1">
                      {t}
                    </span>
                  ))}
                {!tagsStr.trim() && (
                  <span className="text-[#8a93a5] text-[12px]">No tags</span>
                )}
              </div>
            )} */}
          {/* </div> */}
        </div>

        {/* <div className="flex gap-2 items-center text-xs font-medium text-[#5CA9FF]">
          {onReupload && (
            <>
              <Button onClick={onReupload} title="Reupload the file">
                Reupload
              </Button>
              <span className="border-l border-[#666a70] h-4" />
            </>
          )}
          <Button
            onClick={() =>
              rename || reTag ? handleSaveMeta() : setRename(true)
            }
            title="Rename file"
            disabled={saving}
          >
            {rename || reTag ? (saving ? "Saving…" : "Done") : "Rename"}
          </Button>
          <span className="border-l border-[#666a70] h-4" />
          <Button
            onClick={() =>
              rename || reTag ? handleSaveMeta() : setReTag(true)
            }
            title="Edit tags"
            disabled={saving}
          >
            {rename || reTag ? (saving ? "Saving…" : "Done") : "Edit Tag"}
          </Button>
        </div> */}
      </header>

      {/* Top-level primitives (dynamic) */}
      {!!topLevelPrimitives.length && (
        <Section title="Top Fields">
          <KeyValueTable obj={Object.fromEntries(topLevelPrimitives)} />
        </Section>
      )}

      {/* Auto sections (purely structural) */}
      <div className="space-y-4">
  {sections.map((sec) =>
    isEmptyValue(sec.data) ? null : (
      <Section key={sec.key} title={sec.title}>
        <RenderValue value={sec.data} />
      </Section>
    )
  )}
</div>


      {/* Loading */}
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

      {/* Empty */}
      {!isLoading && !data && (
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
