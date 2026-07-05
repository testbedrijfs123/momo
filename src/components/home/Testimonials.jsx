import React from "react";
import { Star } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import SectionLabel from "@/components/common/SectionLabel";

export default function Testimonials() {
  const { t } = useTranslation();
  const REVIEWS = [
    { name: "Ahmed el-Amrani", vehicle: "Mercedes C-Klasse", rating: 5, text: "Uitstekende service en transparante tarieven. De Halal Lease was precies wat ik zocht — geen verborgen kosten en alles volgens islamitische principes." },
    { name: "Fatima Z.", vehicle: "BMW X1", rating: 5, text: "Snelle afhandeling binnen 24 uur. Het team was professioneel en behulpzaam. Zeer aanbevolen voor iedereen die rentevrij wil leasen." },
    { name: "Youssef Bakri", vehicle: "Volkswagen Transporter", rating: 5, text: "Als ondernemer was ik op zoek naar een eerlijke lease voor mijn bedrijfswagen. Kalaji Automotive heeft het perfect geregeld." },
  ];

  return (
    <section className="py-24 lg:py-32 border-t border-steel">
      <div className="w-full px-6 lg:px-12">
        <SectionLabel index="05">{t("testimonials_eyebrow")}</SectionLabel>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-alabaster mb-12">
          {t("testimonials_title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <div key={i} className="p-8 bg-card border border-steel">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-ochre text-ochre" />
                ))}
              </div>
              <p className="text-alabaster/80 leading-relaxed">"{r.text}"</p>
              <div className="mt-6 pt-6 border-t border-steel">
                <p className="font-bold text-alabaster">{r.name}</p>
                <p className="font-mono-tech text-xs text-alabaster/50 mt-1">{r.vehicle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}