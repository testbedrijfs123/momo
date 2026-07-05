import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/common/PageHeader";
import { useTranslation } from "@/lib/i18n";
import { Check, Droplets, Gauge, Sparkles } from "lucide-react";

export default function Service() {
  const { t } = useTranslation();

  const PACKAGES = [
    { icon: Droplets, name: t("service_maintenance"), price: "€399 / jaar",
      features: ["Oil & filter", "Multi-point inspection", "Fluid top-ups", "Tire rotation"] },
    { icon: Gauge, name: t("service_performance"), price: "€899 / jaar", featured: true,
      features: ["Everything in Maintenance", "Brake service", "Alignment check", "Dyno report", "Priority booking"] },
    { icon: Sparkles, name: t("service_detailing"), price: "€649 / jaar",
      features: ["Quarterly full detail", "Ceramic refresh", "Paint touch-ups", "Interior deep clean"] },
  ];

  return (
    <div>
      <PageHeader eyebrow={t("service_eyebrow")} title={t("service_title")} subtitle={t("service_subtitle")} />
      <div className="w-full px-6 lg:px-12 py-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {PACKAGES.map((p) => (
          <div key={p.name} className={`p-8 border ${p.featured ? "border-ochre" : "border-steel"} bg-card`}>
            <p.icon className="w-8 h-8 text-ochre" />
            <h3 className="text-2xl font-bold text-alabaster mt-5">{p.name}</h3>
            <p className="font-mono-tech text-3xl font-semibold text-ochre mt-2">{p.price}</p>
            <ul className="mt-6 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-alabaster/80">
                  <Check className="w-4 h-4 text-ochre shrink-0 mt-0.5" /> {f}
                </li>
              ))}
            </ul>
            <Link to="/contact" className={`mt-8 block text-center py-3 font-semibold transition-colors ${
              p.featured ? "bg-ochre text-obsidian hover:bg-ochre/90" : "border border-steel text-alabaster hover:border-ochre"
            }`}>{t("service_book")}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}