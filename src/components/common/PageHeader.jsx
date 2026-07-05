import React from "react";

export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="w-full px-6 lg:px-12 pt-36 pb-12 border-b border-steel">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-10 h-px bg-ochre" />
        <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-ochre">
          {eyebrow}
        </span>
      </div>
      <h1 className="text-5xl lg:text-7xl font-extrabold text-alabaster">{title}</h1>
      {subtitle && (
        <p className="mt-6 text-lg text-alabaster/60 max-w-2xl leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}