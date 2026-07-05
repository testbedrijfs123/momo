import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useTranslation } from "@/lib/i18n";
import SectionLabel from "@/components/common/SectionLabel";
import CarCard from "@/components/cars/CarCard";

export default function FeaturedCars() {
  const { t } = useTranslation();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const featured = await base44.entities.Car.filter({ featured: true, status: "available" }, "-created_date", 6);
        if (featured.length > 0) {
          setCars(featured);
        } else {
          const recent = await base44.entities.Car.list("-created_date", 6);
          setCars(recent.filter((c) => c.status !== "sold"));
        }
      } catch {
        const recent = await base44.entities.Car.list("-created_date", 6);
        setCars(recent.filter((c) => c.status !== "sold"));
      }
      setLoading(false);
    })();
  }, []);

  return (
    <section className="py-24 lg:py-32 border-t border-steel">
      <div className="w-full px-6 lg:px-12">
        <div className="flex items-end justify-between mb-12">
          <div>
            <SectionLabel index="04">{t("featured_eyebrow")}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-alabaster">{t("featured_title")}</h2>
          </div>
          <Link to="/inventory" className="hidden md:inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-ochre hover:text-ochre/80">
            {t("featured_view_all")} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="aspect-[4/5] bg-card border border-steel animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

        <div className="mt-10 md:hidden">
          <Link to="/inventory" className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-ochre">
            {t("featured_view_all")} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}