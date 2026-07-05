import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/common/PageHeader";
import { useTranslation } from "@/lib/i18n";

const ITEMS = [
  { name: "Wheels", price: "€3.200", cat: "Exterior", desc: "Lightweight forged alloy set." },
  { name: "Carbon Spoiler", price: "€1.450", cat: "Aero", desc: "OEM-fit dry carbon rear wing." },
  { name: "Floor Mats", price: "€390", cat: "Interior", desc: "Stitched nappa leather." },
  { name: "Ceramic Coating", price: "€890", cat: "Care", desc: "9H paint protection." },
  { name: "Exhaust", price: "€4.100", cat: "Performance", desc: "Titanium valved system." },
  { name: "Car Cover", price: "€320", cat: "Care", desc: "Custom-fit indoor/outdoor." },
  { name: "Sport Pedals", price: "€240", cat: "Interior", desc: "Machined aluminum." },
  { name: "Roof Cargo", price: "€780", cat: "Utility", desc: "Aerodynamic carrier 400L." },
];

export default function Accessories() {
  const { t } = useTranslation();

  return (
    <div>
      <PageHeader eyebrow={t("accessories_eyebrow")} title={t("accessories_title")} subtitle={t("accessories_subtitle")} />
      <div className="w-full px-6 lg:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ITEMS.map((i) => (
          <div key={i.name} className="p-6 bg-card border border-steel flex flex-col">
            <span className="font-mono-tech text-[10px] uppercase tracking-widest text-ochre">{i.cat}</span>
            <h3 className="text-lg font-bold text-alabaster mt-3">{i.name}</h3>
            <p className="mt-2 text-sm text-alabaster/60 flex-1">{i.desc}</p>
            <div className="mt-5 pt-4 border-t border-steel flex items-center justify-between">
              <span className="font-mono-tech text-lg font-semibold text-alabaster">{i.price}</span>
              <Link to="/contact" className="font-mono-tech text-xs uppercase tracking-widest text-ochre hover:text-ochre/80">
                {t("accessories_enquire")} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}