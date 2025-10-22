// Accordion.jsx
import React, { useId, useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

export default function Accordion({
  title,
  children,
  defaultOpen = false,
  className = "",
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();

  return (
    <section className={[ className].join(" ")}>
      <button
        id={buttonId}
        type="button"
        className="w-full flex items-center justify-between gap-3 text-left"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <p className="text-[14px] font-[700] dark:text-white">{title}</p>
        <IoIosArrowDown
          className={`shrink-0 transition-transform duration-200 text-[#5CA9FF] ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
          size={20}
        />
      </button>

      {/* height animation via grid trick */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="dark:text-white">{children}</div>
        </div>
      </div>
    </section>
  );
}
