import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/common/PageHeader";
import { useTranslation } from "@/lib/i18n";
import { ShieldCheck, Clock, Wrench, Globe, Check } from "lucide-react";

export default function Warranty() {
  const { t } = useTranslation();

  const PERKS = [
    { icon: ShieldCheck, title: t("warranty_perk_inspection_title"), text: t("warranty_perk_inspection_text") },
    { icon: Clock, title: t("warranty_perk_claims_title"), text: t("warranty_perk_claims_text") },
    { icon: Wrench, title: t("warranty_perk_trained_title"), text: t("warranty_perk_trained_text") },
    { icon: Globe, title: t("warranty_perk_nationwide_title"), text: t("warranty_perk_nationwide_text") },
  ];

  const TIERS = [
    { name: t("warranty_tier_essential"), price: t("warranty_included"), term: t("warranty_term_essential"),
      features: ["Powertrain", "24/7 roadside", "Nationwide", "Transferable"] },
    { name: t("warranty_tier_shield"), price: "€2.400", term: t("warranty_term_shield"), featured: true,
      features: ["Bumper-to-bumper", "Electronics", "Trip interruption", "Loaner vehicle", "Zero deductible"] },
    { name: t("warranty_tier_signature"), price: "€4.900", term: t("warranty_term_signature"),
      features: ["Everything in Shield", "Cosmetic & wheels", "Concierge pickup", "Global coverage", "Priority lane"] },
  ];

  return (
    <div>
      <PageHeader eyebrow={t("warranty_eyebrow")} title={t("warranty_title")} subtitle={t("warranty_subtitle")} />
      <div className="w-full px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
          {PERKS.map((p) => (
            <div key={p.title} className="p-6 bg-card border border-steel">
              <p.icon className="w-6 h-6 text-ochre mb-4" />
              <h3 className="font-bold text-alabaster">{p.title}</h3>
              <p className="mt-2 text-sm text-alabaster/60">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TIERS.map((tier) => (
            <div key={tier.name} className={`p-8 border ${tier.featured ? "border-ochre bg-card" : "border-steel bg-card"}`}>
              {tier.featured && (
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-obsidian bg-ochre px-2 py-1">
                  {t("warranty_popular")}
                </span>
              )}
              <h3 className="text-2xl font-bold text-alabaster mt-4">{tier.name}</h3>
              <p className="font-mono-tech text-3xl font-semibold text-ochre mt-3">{tier.price}</p>
              <p className="font-mono-tech text-xs text-alabaster/50 mt-1">{tier.term}</p>
              <ul className="mt-6 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-alabaster/80">
                    <Check className="w-4 h-4 text-ochre shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className={`mt-8 block text-center py-3 font-semibold transition-colors ${
                tier.featured ? "bg-ochre text-obsidian hover:bg-ochre/90" : "border border-steel text-alabaster hover:border-ochre"
              }`}>{t("warranty_enquire")}</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}