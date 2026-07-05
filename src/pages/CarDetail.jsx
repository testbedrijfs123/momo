import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { ArrowLeft, Calendar, Phone, Gauge, Zap, Fuel, Settings2, Cog, Milestone } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import LiveQuote from "@/components/cars/LiveQuote";
import { fmtPrice, fmtMiles, carLabel } from "@/lib/format";

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const c = await base44.entities.Car.get(id);
      setCar(c);
      setActiveImg(0);
      setLoading(false);
    })();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-40 pb-40 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-steel border-t-ochre rounded-full animate-spin" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="pt-40 pb-40 text-center px-6">
        <h1 className="text-3xl font-bold text-alabaster">{t("inventory_empty")}</h1>
        <Link to="/inventory" className="mt-6 inline-block text-ochre font-semibold">
          ← {t("detail_back")}
        </Link>
      </div>
    );
  }

  const images = [car.image, ...(car.gallery || [])].filter(Boolean);
  const specs = [
    { icon: Zap, label: t("detail_horsepower"), value: car.horsepower ? `${car.horsepower} HP` : "—" },
    { icon: Gauge, label: t("detail_top_speed"), value: car.top_speed ? `${car.top_speed} km/h` : "—" },
    { icon: Milestone, label: t("detail_acceleration"), value: car.acceleration || "—" },
    { icon: Cog, label: t("detail_engine"), value: car.engine || "—" },
    { icon: Fuel, label: t("car_fuel"), value: car.fuel_type || "—" },
    { icon: Settings2, label: t("car_transmission"), value: car.transmission || "—" },
    { icon: Cog, label: t("detail_drivetrain"), value: car.drivetrain || "—" },
    { icon: Milestone, label: t("car_mileage"), value: fmtMiles(car.mileage) },
  ];

  return (
    <div className="pt-28 pb-28">
      <div className="w-full px-6 lg:px-12">
        <button
          onClick={() => navigate("/inventory")}
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-alabaster/60 hover:text-ochre mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> {t("detail_back")}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="aspect-[16/10] bg-card border border-steel overflow-hidden">
              <img src={images[activeImg]} alt={`${carLabel(car)}`} className="w-full h-full object-cover" />
            </div>
            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto no-scrollbar">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className={`shrink-0 w-28 aspect-[4/3] overflow-hidden border ${
                      i === activeImg ? "border-ochre" : "border-steel opacity-60 hover:opacity-100"
                    }`}>
                    <img src={img} alt={`${carLabel(car)} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-10">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-ochre">
                {car.year} · {car.make} · {car.body_type}
              </p>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-alabaster mt-2">{car.model}</h1>
              <p className="mt-6 text-lg text-alabaster/70 leading-relaxed max-w-2xl">
                {car.description || `${carLabel(car)}`}
              </p>
            </div>

            <div className="mt-12">
              <h2 className="font-mono-tech text-xs uppercase tracking-widest text-alabaster/50 mb-6">
                {t("detail_telemetry")}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-steel">
                {specs.map((s) => (
                  <div key={s.label} className="p-5 border-b border-r border-steel">
                    <s.icon className="w-4 h-4 text-ochre mb-3" />
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-alabaster/50">{s.label}</p>
                    <p className="font-mono-tech text-sm text-alabaster mt-1">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-28 space-y-4">
              <div className="bg-card border border-steel p-6">
                <p className="font-mono-tech text-xs uppercase tracking-widest text-alabaster/50">{t("detail_price")}</p>
                <p className="font-mono-tech text-4xl font-semibold text-alabaster mt-1">{fmtPrice(car.price)}</p>
                {car.monthly_lease_price && (
                  <p className="mt-2 font-mono-tech text-sm text-ochre">
                    {fmtPrice(car.monthly_lease_price)} {t("car_monthly_lease")}
                  </p>
                )}
                <Link to={`/book?car=${car.id}`} className="mt-6 flex items-center justify-center gap-2 w-full py-4 bg-ochre text-obsidian font-semibold hover:bg-ochre/90 transition-colors">
                  <Calendar className="w-4 h-4" /> {t("detail_book_test")}
                </Link>
                <Link to="/contact" className="mt-3 flex items-center justify-center gap-2 w-full py-4 border border-steel text-alabaster font-semibold hover:border-ochre transition-colors">
                  <Phone className="w-4 h-4" /> {t("detail_contact")}
                </Link>
              </div>
              <LiveQuote price={car.price} />
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-obsidian/95 backdrop-blur border-t border-steel p-4 flex items-center gap-4">
        <span className="font-mono-tech text-lg font-semibold text-alabaster">{fmtPrice(car.price)}</span>
        <Link to={`/book?car=${car.id}`} className="ml-auto px-6 py-3 bg-ochre text-obsidian font-semibold">
          {t("detail_book_test")}
        </Link>
      </div>
    </div>
  );
}