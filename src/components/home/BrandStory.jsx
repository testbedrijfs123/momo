import React from "react";
import { ShieldCheck, Award, Wrench } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import SectionLabel from "@/components/common/SectionLabel";

export default function BrandStory() {
  const { t } = useTranslation();
  const PILLARS = [
    { icon: ShieldCheck, title: t("pillar_inspection_title"), text: t("pillar_inspection_text") },
    { icon: Award, title: t("pillar_curated_title"), text: t("pillar_curated_text") },
    { icon: Wrench, title: t("pillar_concierge_title"), text: t("pillar_concierge_text") },
  ];

  return (
    <section className="py-24 lg:py-40 border-t border-steel bg-card">
      <div className="w-full px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <SectionLabel index="02">{t("story_eyebrow")}</SectionLabel>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-alabaster leading-tight">
            {t("story_title")}
          </h2>
          <p className="mt-8 text-lg text-alabaster/60 leading-relaxed">
            {t("story_text")}
          </p>
        </div>
        <div className="space-y-6">
          {PILLARS.map((p) => (
            <div key={p.title} className="flex gap-5 p-6 border border-steel bg-obsidian">
              <div className="shrink-0 w-12 h-12 flex items-center justify-center border border-ochre/40">
                <p.icon className="w-5 h-5 text-ochre" />
              </div>
              <div>
                <h3 className="font-bold text-alabaster">{p.title}</h3>
                <p className="mt-1.5 text-sm text-alabaster/60 leading-relaxed">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}