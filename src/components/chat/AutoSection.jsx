import React, { useMemo } from "react";

/* ---- tiny utils ---- */
const isPrimitive = (v) => v === null || ["string", "number", "boolean"].includes(typeof v);
const isArrayOfObjects = (arr) => Array.isArray(arr) && arr.length && arr.every((v) => v && typeof v === "object" && !Array.isArray(v));
const isNumericArray = (arr) => Array.isArray(arr) && arr.length && arr.every((v) => typeof v === "number" && Number.isFinite(v));
const toColumns = (rows, maxCols = 12) => {
  const set = new Set();
  rows.forEach((r) => Object.keys(r || {}).forEach((k) => set.add(k)));
  return Array.from(set).slice(0, maxCols);
};

const SectionShell = ({ title, children, aside }) => (
  <section className="space-y-2">
    <div className="flex items-center justify-between gap-2">
      <h3 className="text-white/90 font-semibold">{title}</h3>
      {aside}
    </div>
    <div className="py-3 overflow-hidden">{children}</div>
  </section>
);

/* ---- Child Root ---- */
const AutoSection = ({ title, data }) => {
  const content = useMemo(() => <RenderValue value={data} />, [data]);
  return <SectionShell title={title}>{content}</SectionShell>;
};

export default AutoSection;

/* ---- Renderers (responsive, auto-fit) ---- */
const RenderValue = ({ value }) => {
  if (value === null || value === undefined) return <span className="text-white/50">—</span>;

  // numeric array => sparkline + stats
  if (isNumericArray(value)) return <Sparkcard nums={value} />;

  // arrays
  if (Array.isArray(value)) {
    if (!value.length) return <span className="text-white/50">[]</span>;
    if (isArrayOfObjects(value)) return <CardsTable rows={value} />;
    return (
      <div className="flex flex-wrap gap-1.5">
        {value.map((v, i) => <Chip key={i}>{String(v)}</Chip>)}
      </div>
    );
  }

  // primitives
  if (isPrimitive(value)) return <span className="text-white break-words">{String(value)}</span>;

  // object → key-value grid (auto-fit)
  return <KeyValueGrid obj={value} />;
};

/* ---- Primitives & Small UI ---- */
const Chip = ({ children }) => (
  <span className="px-2 py-1 rounded-lg bg-[#0e1622] text-[#c9d6ea] text-[12px] border border-[#273348]">{children}</span>
);

/* ---- Key-Value Grid (auto-fit, orphan-fix) ---- */
const KeyValueGrid = ({ obj }) => {
  if (!obj || typeof obj !== "object") return null;
  const entries = Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== "");
  if (!entries.length) return null;

  return (
    <div className="[column-gap:0.5rem] grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
      {entries.map(([k, v]) => (
        <div key={k} className="rounded-xl border border-white/10 bg-white/5 p-3 min-w-0">
          <div className="text-[10px] tracking-[0.14em] text-white/60 uppercase mb-2 break-words">{k.replace(/[ _-]+/g, " ")}</div>
          <div className="text-[13px] text-white leading-snug break-words whitespace-normal">
            <RenderValue value={v} />
          </div>
        </div>
      ))}
    </div>
  );
};

/* ---- Cards Table for Array of Objects (no horizontal scroll) ---- */
const CardsTable = ({ rows }) => {
  const cols = toColumns(rows);
  if (!cols.length) return null;

  return (
    <div className="grid gap-2 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
      {rows.map((r, i) => (
        <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-3 min-w-0">
          {cols.map((c) => (
            <div key={c} className="mb-1 last:mb-0">
              <div className="text-[10px] tracking-[0.14em] mb-1 text-white/60 uppercase">{c.replaceAll("_", " ")}</div>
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

/* ---- Sparkline Card ---- */
const Sparkcard = ({ nums }) => {
  const limited = nums.slice(0, 32);
  const min = Math.min(...limited);
  const max = Math.max(...limited);
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
      <Sparkline data={limited} />
      <div className="text-[11px] text-white/60 mt-1">min {min} • max {max}</div>
    </div>
  );
};

const Sparkline = ({ data = [], width = 220, height = 56, strokeWidth = 2 }) => {
  if (!isNumericArray(data)) return null;
  const n = data.length;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / Math.max(1, n - 1);

  const points = data.map((v, i) => {
    const x = i * step;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  }).join(" ");

  const area = `M0,${height} L${points} L${width},${height} Z`;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="overflow-visible">
      <path d={area} fill="rgba(56,189,248,0.15)" />
      <polyline points={points} fill="none" stroke="rgba(56,189,248,0.9)" strokeWidth={strokeWidth} />
    </svg>
  );
};
