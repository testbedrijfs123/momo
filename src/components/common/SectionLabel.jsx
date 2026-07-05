import React from "react";

export default function SectionLabel({ index, children }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      {index && (
        <span className="font-mono-tech text-xs text-ochre">{index}</span>
      )}
      <span className="w-8 h-px bg-ochre" />
      <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-alabaster/60">
        {children}
      </span>
    </div>
  );
}