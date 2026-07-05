import React from "react";
import { useTranslation } from "@/lib/i18n";

export default function StatsBar() {
  const { t } = useTranslation();
  const STATS = [
    { value: "200+", label: t("stat_vehicles") },
    { value: "3", label: t("stat_categories") },
    { value: "24h", label: t("stat_hours") },
    { value: "6", label: t("stat_support") },
  ];

  return (
    <section className="border-y border-steel bg-obsidian">
      <div className="w-full px-6 lg:px-12 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <div key={i} className="text-center">
              <p className="font-mono-tech text-3xl lg:text-4xl font-bold text-ochre">{s.value}</p>
              <p className="mt-2 font-mono-tech text-[10px] uppercase tracking-widest text-alabaster/50">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}